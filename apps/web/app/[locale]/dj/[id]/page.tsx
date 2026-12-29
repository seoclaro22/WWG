import { Link, localizedPath } from '@/lib/navigation'
import { SafeImage } from '@/components/SafeImage'
import { fetchDj, fetchDjEvents, fetchDjVenues, fetchSimilarDjs } from '@/lib/db'
import { clubPath, djPath, eventPath } from '@/lib/hrefs'
import { notFound, permanentRedirect } from 'next/navigation'
import { QuickEdit } from '@/components/admin/QuickEdit'
import { FavoriteButton } from '@/components/FavoriteButton'
import { LDate } from '@/components/LDate'
import { LocalText } from '@/components/LocalText'
import { T } from '@/components/T'
import { ShareSheet } from '@/components/ShareSheet'
import { ClubDescriptionExpand } from '@/components/ClubDescriptionExpand'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { buildAlternates, listMeta } from '@/lib/seo'
import { djIsIndexable, djRevisado, esDj, homeCrumb, djMetaDescription, formatShortDate, secciones, resumenDj, tituloDj, noEncontrado, alts } from '@/lib/seo-pages'
import { AnswerBlock } from '@/components/AnswerBlock'
import { limpiarFicha, limpiarI18n, resumenFicha } from '@/lib/limpiar-ficha'
import { VerifiedBadge } from '@/components/VerifiedBadge'
import { ClaimProfileButton } from '@/components/ClaimProfileButton'

function getSpotifyEmbed(input?: string | null) {
  const raw = (input || '').trim()
  if (!raw) return null
  const iframeMatch = raw.match(/src=["']([^"']+)["']/i)
  const heightMatch = raw.match(/height=["']?(\d{2,4})["']?/i)
  // No se acepta un ID de 22 caracteres suelto (sin src/host) aunque
  // Spotify use ese formato: cientos de fichas tienen guardado ahi un ID
  // que nunca se verifico contra Spotify (import antiguo), y renderizarlo
  // a ciegas mostraria el reproductor de otro artista o un embed roto. El
  // campo solo pinta reproductor con el iframe completo, que es el que se
  // valida a mano antes de guardarlo.
  const url = iframeMatch ? iframeMatch[1] : raw
  try {
    const u = new URL(url)
    if (!u.hostname.endsWith('spotify.com')) return null
    let src = u.toString()
    if (!u.pathname.startsWith('/embed/')) {
      const parts = u.pathname.split('/').filter(Boolean)
      if (parts.length >= 2) {
        src = `https://open.spotify.com/embed/${parts[0]}/${parts[1]}`
      }
    }
    const path = new URL(src).pathname
    const isCompact = /\/embed\/(track|episode)\//.test(path)
    const height = heightMatch ? Number(heightMatch[1]) : (isCompact ? 152 : 352)
    return { src, height }
  } catch {}
  return null
}

export async function generateMetadata({ params }: { params: { locale: string; id: string } }) {
  // En serie: params.id puede ser el slug y fetchDjEvents filtra por dj_id.
  const dj = await fetchDj(params.id)
  // Ver la nota de la ficha de club: el titulo del 404 iba en castellano fijo.
  if (!dj) return { title: noEncontrado(params.locale).title }
  const upcoming = await fetchDjEvents(dj.id, 30)
  const ruta = djPath(dj)
  const images: string[] = Array.isArray(dj.images) ? dj.images : []
  const genres = Array.isArray(dj.genres) && dj.genres.length ? dj.genres.slice(0, 3).join(', ') : ''
  // Ciudad de la proxima sesion. Solo va en la descripcion, nunca en el
  // titulo ni suelta bajo el nombre: ahi queda como si el DJ fuera de esa
  // ciudad, que es falso, y encima cambiaria cada vez que se publica o
  // caduca una fecha. En la descripcion va pegada a "N sesiones anunciadas",
  // que es lo que le da el sentido correcto.
  const nextZone = (upcoming[0] as any)?.zone as string | undefined
  // Igual que en la ficha de club: sin el _i18n, /en/dj/x y /de/dj/x servian
  // el short_bio/bio en castellano fijo.
  const bioLocal = resumenFicha((dj as any).short_bio_i18n?.[params.locale] || (dj as any).bio_i18n?.[params.locale] || dj.short_bio || dj.bio)
  // Igual que en los locales: las fechas primero, la biografia de respaldo.
  const description = djMetaDescription(
    {
      nombre: dj.name,
      lugar: nextZone || null,
      eventos: upcoming.length,
      proxima: upcoming[0] ? formatShortDate((upcoming[0] as any).start_at, params.locale) : null,
    },
    params.locale,
    bioLocal || `${dj.name}${genres ? ` (${genres})` : ''}: proximas sesiones, musica y perfil en Where We Go.`,
  )
  return {
    title: tituloDj(dj.name, Array.isArray(dj.genres) ? dj.genres : [], params.locale, (dj as any).slug),
    description,
    // Sin sesiones anunciadas ni biografia la ficha es solo el nombre: se
    // sirve a quien llega desde el sitio, pero no se ofrece a Google.
    ...(djIsIndexable(dj, upcoming.length) ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: dj.name,
      description,
      type: 'profile',
      url: ruta,
      images: images.length ? [{ url: images[0] }] : undefined,
    },
    twitter: { card: 'summary_large_image' },
    alternates: buildAlternates(ruta, params.locale),
  }
}

export default async function DjProfile({ params }: { params: { locale: string; id: string } }) {
  const dj = await fetchDj(params.id)
  if (!dj) return notFound()

  // Mismo criterio que en las fichas de club: /dj/<uuid> sigue funcionando
  // para siempre, pero responde 308 al slug.
  if ((dj as any).slug && params.id !== (dj as any).slug) {
    permanentRedirect(localizedPath(djPath(dj as any), params.locale))
  }

  // Por dj.id: fetchDjEvents y fetchSimilarDjs consultan por id, no por slug.
  // 30 y no 10: el bloque de respuesta dice cuantas sesiones hay anunciadas,
  // y con el tope en 10 esa cifra seria falsa para los DJs mas programados.
  const proximas = await fetchDjEvents((dj as any).id, 30)
  const events = proximas.slice(0, 10)
  const venues = await fetchDjVenues((dj as any).id)
  const similar = await fetchSimilarDjs((dj as any).id, (dj as any).genres || [], 6)
  const sec = secciones(params.locale)
  const images: string[] = Array.isArray((dj as any).images) ? (dj as any).images : []
  const heroImg = images[0] || null
  const spotifyEmbed = getSpotifyEmbed((dj as any).spotify_embed)
  const alt = alts(params.locale)
  const bio: string = (dj as any).bio || ''
  const bioI18n = (dj as any).bio_i18n || null
  // Solo enlaces reales: filtra huecos vacios que a veces quedan en el json
  // tras editar el perfil (una red borrada deja la clave con valor '').
  const socials = djRevisado((dj as any).slug) ? (dj as any).socials || {} : {}
  const redes = [['Instagram', socials.instagram], ['SoundCloud', socials.soundcloud]].filter(
    ([, url]) => typeof url === 'string' && url.startsWith('https://')
  ) as [string, string][]
  const socialLinks = redes.map(([, url]) => url)

  const resumen = resumenDj({
    nombre: (dj as any).name,
    generos: Array.isArray((dj as any).genres) ? (dj as any).genres : [],
    eventos: proximas.length,
    proxima: proximas[0] ? formatShortDate((proximas[0] as any).start_at, params.locale) : null,
    club: (proximas[0] as any)?.club_name || null,
  }, params.locale)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    // Mismo @id con el que las fichas de evento lo listan en performer.
    '@id': `https://wherewego.site${djPath(dj as any)}#dj`,
    name: (dj as any).name,
    ...(bio ? { description: limpiarFicha(bio).slice(0, 500) } : {}),
    ...(heroImg ? { image: [heroImg] } : {}),
    jobTitle: esDj((dj as any).slug) ? 'DJ' : 'Musical artist',
    url: `https://wherewego.site${djPath(dj as any)}`,
    ...(socialLinks.length ? { sameAs: socialLinks } : {}),
  }

  return (
    <div className="relative -mx-4 md:-mx-6 lg:-mx-10 min-h-[100vh] rounded-[28px] overflow-hidden bg-[#07060a]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <QuickEdit kind="dj" id={dj.id} />

      {/* ── Fondo difuminado con la foto del DJ ─────────────────── */}
      {heroImg && (
        <div className="absolute inset-0 pointer-events-none">
          <SafeImage
            src={heroImg}
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            quality={20}
            className="object-cover object-top scale-110"
            style={{ filter: 'blur(60px) brightness(0.25) saturate(1.4)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07060a]/30 via-[#07060a]/60 to-[#07060a]" />
        </div>
      )}

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <div className="relative w-full aspect-[3/4] sm:aspect-[4/5] max-h-[80vh]">
        {heroImg ? (
          <SafeImage src={heroImg} alt={alt.portadaDj((dj as any).name)} fill priority sizes="100vw" className="object-cover object-top" />
        ) : (
          <div className="w-full h-full bg-white/5" />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07060a] via-[#07060a]/30 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#07060a]/50 to-transparent" />

        {/* Favorite */}
        <div className="absolute top-4 right-4 z-20">
          <FavoriteButton eventId={(dj as any).id} targetType="dj" useLocalCache />
        </div>

        {/* Nombre sobre el hero */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 z-10">
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">
            <LocalText value={(dj as any).name} i18n={(dj as any).name_i18n || undefined} />
            {(dj as any).verified && <> <VerifiedBadge /></>}
          </h1>
        </div>
      </div>

      {/* ── Content ──────────────────────────────────────────────── */}
      <div className="relative z-10 px-4 md:px-6 lg:px-10 pb-10 space-y-5">

        <Breadcrumbs locale={params.locale} items={[
          { name: homeCrumb(params.locale), href: '/' },
          { name: listMeta('djs', params.locale).title, href: '/djs' },
          { name: (dj as any).name },
        ]} />

        {/* Genres */}
        {Array.isArray((dj as any).genres) && (dj as any).genres.length > 0 && (
          <div className="flex gap-2 flex-wrap pt-1">
            {(dj as any).genres.map((g: string) => (
              <span
                key={g}
                className="text-xs px-3 py-1 rounded-full border border-[#d8af3a]/40 text-[#d8af3a]/90 bg-[#d8af3a]/8 font-medium"
              >
                {g}
              </span>
            ))}
          </div>
        )}

        {/* Redes oficiales */}
        {redes.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {redes.map(([red, url]) => (
              <a
                key={red}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-white/8 border border-white/10 text-white/80 text-sm font-medium hover:bg-white/12 hover:text-white transition-colors"
              >
                {red}
              </a>
            ))}
          </div>
        )}

        {/* Bio */}
        {bio && (
          <ClubDescriptionExpand text={limpiarFicha(bio)} i18n={limpiarI18n(bioI18n)} />
        )}

        {/* Respuesta corta: debajo de la bio, no antes. Ver la nota de la
            ficha de club. Aqui pesa mas todavia, porque 302 de 403 fichas no
            tienen biografia y sin esto la pagina no tiene ni una frase
            completa. */}
        <AnswerBlock resumen={resumen} />

        {/* Divider */}
        <div className="border-t border-white/8" />

        {/* Spotify */}
        {spotifyEmbed && (
          <div>
            <h2 className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-2">{sec.djEscuchar((dj as any).name)}</h2>
            <div className="rounded-2xl border border-white/10 overflow-hidden">
              <iframe
                src={spotifyEmbed.src}
                title="Spotify player"
                width="100%"
                height={spotifyEmbed.height}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="block w-full"
              />
            </div>
          </div>
        )}

        {/* Divider */}
        {spotifyEmbed && <div className="border-t border-white/8" />}

        {/* Upcoming events */}
        <div>
          <h2 className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-3">{sec.djAgenda((dj as any).name)}</h2>
          {events.length === 0 ? (
            <p className="text-sm text-white/40"><T k="dj.no_upcoming" /></p>
          ) : (
            <div className="space-y-2">
              {events.map((e: any) => {
                const evImgs: string[] = Array.isArray(e.images) ? e.images : []
                const evImg = evImgs[0] || null
                return (
                  <Link
                    key={e.id}
                    href={eventPath(e as any)}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/8 hover:bg-white/8 hover:border-[#d8af3a]/30 transition-all group"
                  >
                    {evImg ? (
                      <SafeImage src={evImg} alt={alt.miniEvento(e.name)} width={56} height={56} sizes="56px" className="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0" />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-white/8 border border-white/10 shrink-0 flex items-center justify-center text-white/20 text-xl">♪</div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white leading-tight truncate group-hover:text-[#d8af3a] transition-colors">{e.name}</p>
                      <p className="text-xs text-white/50 mt-0.5">
                        <LDate value={e.start_at} timeZone="UTC" options={{ weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }} />
                        {e.club_name && ` · ${e.club_name}`}
                      </p>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white/30 group-hover:text-[#d8af3a] shrink-0 transition-colors">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        {/* Donde ha actuado */}
        {venues.length > 0 && (
          <div>
            <h2 className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-3">{sec.djVenues((dj as any).name)}</h2>
            <ul className="space-y-2">
              {venues.map((v) => (
                <li key={v.id}>
                  <Link
                    href={clubPath(v)}
                    className="block p-3 rounded-2xl bg-white/5 border border-white/8 hover:bg-white/8 hover:border-[#d8af3a]/30 transition-all group"
                  >
                    <p className="text-sm font-medium text-white leading-tight group-hover:text-[#d8af3a] transition-colors">
                      {v.name}{v.zone && ` · ${v.zone}`}
                    </p>
                    <p className="text-xs text-white/50 mt-0.5">
                      {sec.djSesiones(v.sessions, `${v.lastEvent}, `)}
                      <LDate value={v.lastAt} timeZone="UTC" options={{ day: 'numeric', month: 'short', year: 'numeric' }} />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Similar DJs */}
        {similar && similar.length > 0 && (
          <>
            <div className="border-t border-white/8" />
            <div>
              <h2 className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-3">{sec.djSimilares((dj as any).name)}</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {similar.map((s) => (
                  <Link
                    key={(s as any).id}
                    href={djPath(s as any)}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/8 hover:bg-white/8 hover:border-[#d8af3a]/30 transition-all group"
                  >
                    {(Array.isArray((s as any).images) && (s as any).images[0]) ? (
                      <SafeImage src={(s as any).images[0]} alt={alt.miniDj((s as any).name)} width={56} height={56} sizes="56px" className="w-14 h-14 rounded-full object-cover object-top border border-white/10 shrink-0" />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-white/8 border border-white/10 shrink-0" />
                    )}
                    <p className="flex-1 font-medium text-white group-hover:text-[#d8af3a] transition-colors">{(s as any).name}</p>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white/30 group-hover:text-[#d8af3a] shrink-0 transition-colors">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Share */}
        <ShareSheet
          title={(dj as any).name}
          i18n={(dj as any).name_i18n || undefined}
          buttonClassName="w-full py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-medium text-sm hover:bg-white/10 hover:border-[#d8af3a]/40 hover:text-[#d8af3a] transition-all"
        />

        {/* Reclamacion: solo mientras la ficha no tenga dueño. Al final de la
            pagina porque quien viene buscando fiesta no es el destinatario. */}
        {!(dj as any).verified && (
          <ClaimProfileButton targetType="dj" targetId={(dj as any).id} targetName={(dj as any).name} />
        )}
      </div>
    </div>
  )
}

export const revalidate = 3600

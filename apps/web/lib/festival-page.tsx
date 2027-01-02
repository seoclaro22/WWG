// Pagina de un festival (/mallorca/elrow). La sirve la ruta /[zone]/[when],
// que ya resuelve el segundo segmento de la URL de zona.
import { Link } from '@/lib/navigation'
import { fetchDjsPublic } from '@/lib/db'
import { djPath, zoneGenrePath } from '@/lib/hrefs'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { routing } from '@/i18n/routing'
import { buildAlternatesFor, localizedUrl, ogImage } from '@/lib/seo'
import { dictionaries } from '@/lib/dictionaries'
import { indexableGenres, zoneFaqHeading, zoneGenreMeta } from '@/lib/seo-pages'
import { H2, parrafo, tarjetas } from '@/lib/zone-genre-page'
import { Festival, festivalCopy, festivalesDe, proximasFechas } from '@/lib/festivales'

type Params = { locale: string; zone: string }

const TEXTOS: Record<string, { fechas: string; djs: string; web: string }> = {
  es: { fechas: 'Próximas fechas', djs: 'DJs con ficha en Where We Go', web: 'Web oficial y entradas' },
  en: { fechas: 'Upcoming dates', djs: 'DJs with a profile on Where We Go', web: 'Official website and tickets' },
  de: { fechas: 'Nächste Termine', djs: 'DJs mit Profil bei Where We Go', web: 'Offizielle Website und Tickets' },
}

const CHIP = 'text-xs px-3 py-1.5 rounded-full border border-white/15 text-white/60 hover:text-white transition-colors'

export function festivalMetadata(f: Festival, zoneName: string, params: Params) {
  const { titulo: title, descripcion: description } = festivalCopy(f, params.locale)
  const path = `/${params.zone}/${f.slug}`
  const images = ogImage({ eyebrow: zoneName, title: f.nombre, subtitle: description })
  return {
    title,
    description,
    alternates: buildAlternatesFor(() => path, params.locale),
    openGraph: { title, description, type: 'website', url: path, images },
    twitter: { card: 'summary_large_image', images },
  }
}

export async function renderFestivalPage(f: Festival, zoneName: string, params: Params) {
  const { locale } = params
  const copy = festivalCopy(f, locale)
  const t = TEXTOS[locale] || TEXTOS[routing.defaultLocale]
  const dict = dictionaries[locale] || dictionaries[routing.defaultLocale]
  const fechas = proximasFechas(f)
  const dia = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' })
  const djs = (await fetchDjsPublic()).filter((d: any) => f.djs.includes(d.slug))

  const jsonLd = fechas.map((d) => ({
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: d.nombre,
    startDate: d.inicio,
    ...(d.horas ? { endDate: d.fin } : {}),
    description: copy.descripcion,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    url: localizedUrl(`/${params.zone}/${f.slug}`, locale),
    organizer: { '@type': 'Organization', name: f.nombre, url: f.web },
    location: {
      '@type': 'Place',
      name: 'Son Fusteret',
      address: { '@type': 'PostalAddress', streetAddress: 'Camí Vell de Bunyola, s/n', postalCode: '07009', addressLocality: 'Palma', addressCountry: 'ES' },
    },
    ...(d.artistas ? { performer: d.artistas.map((name) => ({ '@type': 'Person', name })) } : {}),
  }))

  return (
    <div className="relative -mx-4 md:-mx-6 lg:-mx-10 px-4 md:px-6 lg:px-10 py-8 md:py-10 min-h-[100vh] rounded-[28px] border border-[#d8af3a]/10 bg-[#07060a]">
      <div className="absolute inset-0 pointer-events-none rounded-[28px] landing-gold-base opacity-50" />
      <div className="absolute inset-0 pointer-events-none rounded-[28px] landing-gold-aurora opacity-40" />
      <div className="absolute inset-0 pointer-events-none rounded-[28px] landing-gold-vignette" />

      <div className="relative z-10 space-y-5">
        {jsonLd.length > 0 && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        )}
        <Breadcrumbs locale={locale} items={[
          { name: dict['nav.home'] || 'Inicio', href: '/' },
          { name: zoneName, href: `/${params.zone}` },
          { name: f.nombre },
        ]} />

        <div>
          <h1 className="text-3xl font-bold text-white">{copy.titulo}</h1>
          <p className="text-sm text-white/70 leading-relaxed max-w-2xl mt-2">{copy.intro}</p>
        </div>

        {fechas.length > 0 && (
          <div className="space-y-3">
            <h2 className={H2}>{t.fechas}</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {fechas.map((d) => (
                <div key={d.inicio} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-sm font-medium text-white">{dia.format(new Date(d.inicio))}</h3>
                  <p className="text-sm text-white/60 mt-1.5 leading-relaxed">
                    {[d.nombre, 'Son Fusteret, Palma', d.horas, d.artistas?.join(', ')].filter(Boolean).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <a href={f.web} target="_blank" rel="noopener noreferrer" className="inline-block text-xs px-3 py-1.5 rounded-full border border-[#d8af3a]/30 text-[#d8af3a] hover:bg-[#d8af3a]/10 transition-colors">
          {t.web}
        </a>

        {copy.secciones.map((s) => <div key={s.titulo}>{parrafo(s.titulo, s.texto)}</div>)}

        {djs.length > 0 && (
          <div className="space-y-3">
            <h2 className={H2}>{t.djs}</h2>
            <div className="flex flex-wrap gap-2">
              {djs.map((d: any) => <Link key={d.id} href={djPath(d)} className={CHIP} prefetch={false}>{d.name}</Link>)}
            </div>
          </div>
        )}

        <div className="space-y-3">
          <h2 className={H2}>{zoneFaqHeading(locale)}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {copy.faqs.map((q) => (
              <div key={q.q} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h3 className="text-sm font-medium text-white">{q.q}</h3>
                <p className="text-sm text-white/60 mt-1.5 leading-relaxed">{q.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-white/50 leading-relaxed max-w-2xl">{copy.fuentes}</p>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
          <Link href={`/${params.zone}`} className={CHIP} prefetch={false}>{zoneName}</Link>
          {festivalesDe(zoneName).filter((x) => x.slug !== f.slug).map((x) => (
            <Link key={x.slug} href={`/${params.zone}/${x.slug}`} className={CHIP} prefetch={false}>{x.nombre}</Link>
          ))}
          {indexableGenres(zoneName, new Map()).map((g) => (
            <Link key={g} href={zoneGenrePath(params.zone, g, locale)} className={CHIP} prefetch={false}>{zoneGenreMeta(g, zoneName, locale).eyebrow}</Link>
          ))}
        </div>
      </div>
    </div>
  )
}

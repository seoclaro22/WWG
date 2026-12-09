import { setRequestLocale } from 'next-intl/server'
import { LandingPage } from '@/components/LandingPage'
import { buildAlternates, homeMeta, localizedUrl } from '@/lib/seo'
import { fetchClubsPublic } from '@/lib/db'
import { clubPath } from '@/lib/hrefs'
import { Link } from '@/lib/navigation'
import { clubIsIndexable, guiaZonaLabel } from '@/lib/seo-pages'

export const revalidate = 3600

// La portada es un componente de servidor solo para poder declarar su
// metadata por idioma; toda la interaccion vive en <LandingPage /> (cliente).
export function generateMetadata({ params }: { params: { locale: string } }) {
  const { title, description } = homeMeta(params.locale)
  const url = localizedUrl('/', params.locale)
  return {
    title,
    description,
    alternates: buildAlternates('/', params.locale),
    openGraph: {
      title,
      description,
      url,
      siteName: 'Where We Go',
      type: 'website',
      locale: params.locale,
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function Home({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  const { description } = homeMeta(locale)
  const clubs = (await fetchClubsPublic({ zone: 'Mallorca' }))
    .filter((c: any) => c.zone === 'Mallorca' && clubIsIndexable(c, 0))
    .slice(0, 8)

  // WebSite + Organization: consolida el nombre de marca y el logo de cara a
  // como Google presenta el sitio en resultados.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://wherewego.site/#website',
        url: 'https://wherewego.site',
        name: 'Where We Go',
        alternateName: 'WWG',
        description,
        inLanguage: locale,
        publisher: { '@id': 'https://wherewego.site/#organization' },
        // Declara el buscador del sitio: es lo que habilita la caja de
        // busqueda propia bajo el resultado de marca en Google.
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${localizedUrl('/discover', locale)}?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://wherewego.site/#organization',
        name: 'Where We Go',
        url: 'https://wherewego.site',
        logo: {
          '@type': 'ImageObject',
          url: 'https://wherewego.site/icon.svg',
        },
        founder: { '@type': 'Person', name: 'Cristian Romero', address: { '@type': 'PostalAddress', addressRegion: 'Mallorca', addressCountry: 'ES' } },
        // Sin areaServed a proposito: la cobertura crece con cada ciudad nueva
        // y son las paginas de zona las que declaran el ambito geografico.
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <LandingPage />
      {/* Enlaces rastreables a fichas: la portada solo enlazaba a ciudades. */}
      {clubs.length > 0 && (
        <section className="mt-8 md:mt-12 space-y-3">
          <h2 className="text-xs text-white/40 uppercase tracking-widest font-semibold">
            {locale === 'en' ? 'Clubs in Mallorca' : locale === 'de' ? 'Clubs auf Mallorca' : 'Discotecas en Mallorca'}
          </h2>
          <div className="grid gap-2 grid-cols-2 md:grid-cols-4">
            {clubs.map((c: any) => (
              <Link
                key={c.id}
                href={clubPath(c)}
                prefetch={false}
                className="p-3 rounded-2xl bg-white/5 border border-white/8 hover:bg-white/8 hover:border-[#d8af3a]/30 transition-all"
              >
                <p className="text-sm font-medium text-white leading-tight">{c.name}</p>
                {c.town && <p className="text-xs text-white/50 mt-0.5">{c.town}</p>}
              </Link>
            ))}
          </div>
          <Link href="/mallorca" className="inline-block text-sm text-[#d8af3a] hover:underline">
            {guiaZonaLabel(locale, 'Mallorca')}
          </Link>
        </section>
      )}
    </>
  )
}

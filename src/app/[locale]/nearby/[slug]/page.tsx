import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyPlaces from '@/components/NearbyPlaces';
import { routing } from '@/i18n/routing';
import { copy } from '@/nearby/labels';
import { visitFee, visitHours } from '@/nearby/visit-details';
import { directions, localizedPath, nearbyAlternates, placePath, places, siteOrigin } from '@/nearby/places';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

async function getPlace(params: Props['params']) {
  const { locale, slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place || !hasLocale(routing.locales, locale)) notFound();
  return { locale, place };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, place } = await getPlace(params);
  const title = `${place.name[locale]} · ${copy[locale].visit}`;
  const description = place.text[locale].history;
  const alternates = nearbyAlternates(locale, placePath(place));
  const image = place.photo ? new URL(place.photo.url, siteOrigin).href : undefined;
  return {
    title,
    description,
    alternates,
    keywords: null,
    openGraph: { title, description, url: alternates.canonical, images: image ? [image] : [] },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image ? [image] : [] },
  };
}

export default async function AttractionPage({ params }: Props) {
  const { locale, place } = await getPlace(params);
  setRequestLocale(locale);
  const t = copy[locale];
  const name = place.name[locale];
  const { history, walk, photoTip, tip } = place.text[locale];
  const map = directions(place);
  const nearbyPath = localizedPath(locale, '/nearby');
  const fees = visitFee(place.slug, locale, t.fees[place.access]);
  const hours = visitHours(place.slug, locale, t.hoursByAccess[place.access]);
  const related = places
    .filter((item) => item.area === place.area && item.slug !== place.slug)
    .sort((first, second) => Number(second.stop === place.stop) - Number(first.stop === place.stop))
    .slice(0, 3);
  const faq = [[t.feeQuestion, fees], [t.arrivalQuestion, place.stop], [t.tipQuestion, tip]];
  const facts = [[t.address, place.address], [t.operator, place.operator], [t.hours, hours], [t.tickets, fees], [t.arrival, place.stop]];
  const canonical = nearbyAlternates(locale, placePath(place)).canonical;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name,
    url: canonical,
    description: history,
    address: { '@type': 'PostalAddress', streetAddress: place.address, addressCountry: 'DK' },
    hasMap: map,
    ...(place.photo && { image: new URL(place.photo.url, siteOrigin).href }),
  };

  return (
    <>
      <Header nearbyLabel={t.nearby} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <main>
        <div className="relative isolate overflow-hidden bg-nature-800 px-6 pb-14 pt-28 text-white sm:pb-20 sm:pt-40">
          {place.photo && (
            <>
              <img src={place.photo.url} alt={name} width={place.photo.width} height={place.photo.height} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/35" />
            </>
          )}
          <div className="mx-auto max-w-4xl">
            <a href={nearbyPath} className="text-sm underline">← {t.nearby}</a>
            <h1 className="mt-4 text-4xl font-semibold wrap-break-word sm:text-5xl">{name}</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">{history}</p>
            <p className="mt-4 text-sm text-white/90">{place.address}</p>
            <a className="mt-5 inline-block rounded-md bg-white px-4 py-2 text-sm font-semibold text-nature-800" href={map}>{t.map} ↗</a>
          </div>
        </div>
        {place.photo && (
          <p className="mx-auto max-w-4xl px-6 pt-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <a className="underline" href={place.photo.source}>{place.photo.author}</a>
            {' · '}
            {place.photo.licenseUrl ? <a className="underline" href={place.photo.licenseUrl}>{place.photo.license}</a> : place.photo.license}
            {' · '}{t.photoResize}
          </p>
        )}
        <article className="mx-auto max-w-4xl space-y-10 px-6 py-10">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">{t.visit}</h2>
            <p>{tip}</p>
            <dl className="divide-y rounded-xl border px-4" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              {facts.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]" style={{ borderColor: 'var(--border-color)' }}>
                  <dt className="font-semibold">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <a href={place.source} className="inline-block underline" style={{ color: 'var(--accent)' }}>{t.source} ↗</a>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">{t.route}</h2>
            <ol className="list-decimal space-y-2 pl-6">
              <li>{t.arrival} · {place.stop}</li>
              <li>{walk}</li>
              <li>{t.photo} · {photoTip}</li>
            </ol>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">{t.faq}</h2>
            {faq.map(([question, answer]) => (
              <details className="rounded-lg border p-4" key={question} style={{ borderColor: 'var(--border-color)' }}>
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-2">{answer}</p>
              </details>
            ))}
          </section>
          <section className="space-y-2">
            <h2 className="text-2xl font-semibold">{t.arrival}</h2>
            <p>{place.address} · {place.stop}</p>
            <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{t.map} ↗</a>
          </section>
          {related.length > 0 && <NearbyPlaces locale={locale} list={related} heading={t.related} />}
          <a className="inline-block underline" href={nearbyPath} style={{ color: 'var(--accent)' }}>{t.all} →</a>
        </article>
      </main>
      <Footer />
    </>
  );
}

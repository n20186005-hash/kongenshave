import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyPlaces from '@/components/NearbyPlaces';
import { routing } from '@/i18n/routing';
import { copy } from '@/nearby/labels';
import { guideLabels } from '@/nearby/guide-labels';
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

const davidGuideTitle = {
  en: 'Three ways to look at art from the Islamic world',
  da: 'Tre måder at se på kunst fra islams verden',
  zh: '用三条线索看伊斯兰世界艺术',
  de: 'Drei Zugänge zur Kunst aus der islamischen Welt',
};

const royalCollection = {
  en: 'The Royal Danish Collection',
  zh: '丹麦王室收藏机构',
  de: 'Die Königliche Dänische Sammlung',
  da: 'Den Kongelige Samling',
};

function GuideSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default async function AttractionPage({ params }: Props) {
  const { locale, place } = await getPlace(params);
  setRequestLocale(locale);
  const t = copy[locale];
  const guide = guideLabels[locale];
  const name = place.name[locale];
  const { history, walk, photoTip, tip, planning } = place.text[locale];
  const map = directions(place);
  const nearbyPath = localizedPath(locale, '/nearby');
  const fees = visitFee(place.slug, locale, t.fees[place.access]);
  const hours = visitHours(place.slug, locale, t.hoursByAccess[place.access]);
  const related = places
    .filter((item) => item.area === place.area && item.slug !== place.slug)
    .sort((first, second) => Number(second.stop === place.stop) - Number(first.stop === place.stop))
    .slice(0, 3);
  const operator = place.operator === royalCollection.en ? royalCollection[locale] : place.operator;
  const transit = guide.startAt(place.stop);
  const next = related[0];
  const nextLabel = next ? guide.pairWith(next.name[locale]) : t.all;
  const nextPath = next ? localizedPath(locale, placePath(next)) : nearbyPath;
  const faq = [
    { question: guide.whenQuestion, answer: hours, source: place.source },
    { question: t.feeQuestion, answer: fees, source: place.source },
    { question: t.arrivalQuestion, answer: transit, source: map },
    { question: guide.shortQuestion, answer: planning },
    { question: t.tipQuestion, answer: tip },
    { question: guide.photoQuestion, answer: photoTip },
    { question: guide.nextQuestion, answer: nextLabel, source: nextPath },
  ];
  const facts = [
    [guide.localName, place.name.da],
    [t.address, place.address],
    [t.operator, operator],
    [guide.area, t.areas[place.area]],
    [t.arrival, place.stop],
  ];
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
            <p className="mt-4 max-w-2xl text-sm text-white/90">{hours}</p>
            <p className="mt-2 text-sm text-white/90">{place.address}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-nature-800" href={map}>{t.map} ↗</a>
              <a className="rounded-md border border-white/70 px-4 py-2 text-sm font-semibold" href={map}>{guide.reviewsLink} ↗</a>
            </div>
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
        <article className="mx-auto max-w-4xl space-y-9 px-6 py-10 leading-relaxed sm:space-y-11">
          <GuideSection title={guide.discover}>
            <p>{planning}</p>
            {place.slug === 'david-collection' && <a className="underline" href={localizedPath(locale, '/nearby/david-collection/islamic-art')} style={{ color: 'var(--accent)' }}>{davidGuideTitle[locale]} →</a>}
          </GuideSection>
          <GuideSection title={guide.advice}>
            <p>{tip}</p>
            <a href={nextPath} className="underline" style={{ color: 'var(--accent)' }}>{nextLabel}</a>
          </GuideSection>
          <GuideSection title={guide.highlights}>
            <ul className="grid gap-3 sm:grid-cols-2">
              <li className="rounded-xl border p-4" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>{walk}</li>
              <li className="rounded-xl border p-4" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>{photoTip}</li>
            </ul>
          </GuideSection>
          <GuideSection title={guide.about}>
            <p><strong>{t.operator}</strong> · {operator}</p>
            <p>{history}</p>
          </GuideSection>
          <GuideSection title={guide.basic}>
            <dl className="divide-y rounded-xl border px-4" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              {facts.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]" style={{ borderColor: 'var(--border-color)' }}>
                  <dt className="font-semibold">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </GuideSection>
          <GuideSection title={t.hours}>
            <p>{hours}</p>
            <a href={place.source} className="inline-block underline" style={{ color: 'var(--accent)' }}>{t.source} ↗</a>
          </GuideSection>
          <GuideSection title={t.tickets}>
            <p>{fees}</p>
          </GuideSection>
          <GuideSection title={t.arrival}>
            <p>{transit}</p>
          </GuideSection>
          <GuideSection title={guide.experience}>
            <p>{history}</p>
            <p>{walk}</p>
          </GuideSection>
          <GuideSection title={t.route}>
            <ol className="list-decimal space-y-2 pl-6">
              <li>{transit}</li>
              <li>{walk}</li>
              <li>{photoTip}</li>
              <li><a className="underline" href={nextPath}>{nextLabel}</a></li>
            </ol>
          </GuideSection>
          <GuideSection title={guide.etiquette}>
            <p>{tip}</p>
          </GuideSection>
          <GuideSection title={t.photo}>
            <p>{photoTip}</p>
          </GuideSection>
          <GuideSection title={guide.stay}>
            <p>{guide.stayByArea[place.area]}</p>
          </GuideSection>
          <GuideSection title={t.faq}>
            {faq.map(({ question, answer, source }) => (
              <details className="rounded-lg border p-4" key={question} style={{ borderColor: 'var(--border-color)' }}>
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-2">{source ? <a className="underline" href={source}>{answer}</a> : answer}</p>
              </details>
            ))}
          </GuideSection>
          <GuideSection title={guide.reviews}>
            <p>{guide.reviewTip}</p>
            <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{guide.reviewsLink} ↗</a>
          </GuideSection>
          <GuideSection title={guide.directions}>
            <p>{place.address} · {place.stop}</p>
            <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{t.map} ↗</a>
          </GuideSection>
          {related.length > 0 && <NearbyPlaces locale={locale} list={related} heading={t.related} />}
          <a className="inline-block underline" href={nearbyPath} style={{ color: 'var(--accent)' }}>{t.all} →</a>
        </article>
      </main>
      <Footer />
    </>
  );
}

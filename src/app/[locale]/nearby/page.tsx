import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyPlaces from '@/components/NearbyPlaces';
import { routing } from '@/i18n/routing';
import { copy } from '@/nearby/labels';
import { areas, localizedPath, nearbyAlternates, places } from '@/nearby/places';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = copy[locale];
  const alternates = nearbyAlternates(locale, '/nearby');
  const title = `${t.nearby} · ${t.home}`;
  return {
    title,
    description: t.intro,
    alternates,
    openGraph: { title, description: t.intro, url: alternates.canonical },
    twitter: { card: 'summary', title, description: t.intro },
    keywords: null,
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = copy[locale];

  return (
    <>
      <Header nearbyLabel={t.nearby} />
      <main>
        <div className="bg-nature-800 px-6 pb-12 pt-28 text-white sm:pt-36">
          <div className="mx-auto max-w-5xl">
            <a className="text-sm underline" href={localizedPath(locale, '/')}>← {t.home}</a>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">{t.nearby}</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">{t.intro}</p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl space-y-12 px-6 py-12">
          <a className="mb-6 block rounded-xl bg-nature-800 px-5 py-4 font-semibold text-white underline" href={localizedPath(locale, '/nearby/copenhagen-travel-map')}>
            {{"en":"King’s Garden map • Five ways to explore Copenhagen","zh":"国王花园地图 · 五条路线看哥本哈根","de":"Kongens Have und Kopenhagen auf fünf Routen","da":"Kongens Have på kortet • Fem ture i København"}[locale]} →
          </a>
          {areas.map((area) => (
            <NearbyPlaces key={area} locale={locale} heading={t.areas[area]} list={places.filter((place) => place.area === area)} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

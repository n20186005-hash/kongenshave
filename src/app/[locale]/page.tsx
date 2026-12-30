import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { copy } from '@/nearby/labels';
import { places } from '@/nearby/places';
import NearbyPlaces from '@/components/NearbyPlaces';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import RouteSection from '@/components/RouteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const baseUrl = 'https://www.kongenshave.com';
  const localeUrls: Record<string, string> = {
    en: `${baseUrl}/`,
    zh: `${baseUrl}/zh`,
    de: `${baseUrl}/de`,
    da: `${baseUrl}/da`,
  };
  const url = localeUrls[locale] ?? localeUrls.en;
  const meta = await getTranslations({ locale, namespace: 'meta' });
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: "The King's Garden (Kongens Have)",
    alternateName: ['Kongens Have', 'King’s Garden', 'Kongens Have Copenhagen', '国王花园'],
    description: meta('description'),
    url,
    image: [
      `${baseUrl}/gallery/images%20(1).jpg`,
      `${baseUrl}/gallery/images%20(2).jpg`,
      `${baseUrl}/gallery/images%20(3).jpg`,
    ],
    isAccessibleForFree: true,
    publicAccess: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Gothersgade × Kronprinsessegade',
      addressLocality: 'København',
      addressCountry: 'DK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 55.6852905,
      longitude: 12.5798452,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.6',
      reviewCount: '13430',
    },
    containsPlace: {
      '@type': 'TouristAttraction',
      name: 'Rosenborg Castle',
      description: '17th-century Renaissance castle housing the Danish Crown Jewels.',
    },
    touristType: ['Families', 'Couples', 'Solo', 'Friends'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header nearbyLabel={copy[locale].nearby} />
      <main>
        <Hero />
        <Intro />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <InfoSection />
        <RouteSection />
        <PhotoSpotsSection />
        <Gallery />
        <Reviews />
        <MapEmbed />
        <div id="nearby" className="section-padding mx-auto max-w-5xl scroll-mt-16">
          <a className="mb-6 block rounded-xl bg-nature-800 px-5 py-4 font-semibold text-white underline" href={(locale === 'en' ? '' : '/' + locale) + '/nearby/copenhagen-travel-map'}>
            {{"en":"King’s Garden map • Five ways to explore Copenhagen","zh":"国王花园地图 · 五条路线看哥本哈根","de":"Kongens Have und Kopenhagen auf fünf Routen","da":"Kongens Have på kortet • Fem ture i København"}[locale]} →
          </a>
          <NearbyPlaces locale={locale} heading={copy[locale].nearby} list={places.slice(0, 6)} showAll />
        </div>
      </main>
      <Footer />
    </>
  );
}

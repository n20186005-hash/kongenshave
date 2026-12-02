import { routing, type Locale } from '@/i18n/routing';
import data from './places.json';

export type Access = 'museum' | 'freeMuseum' | 'garden' | 'outdoor' | 'church' | 'event' | 'civic' | 'towerChurch' | 'market';
export type Area = 'gardens' | 'harbour' | 'oldTown' | 'water';

type VisitCopy = { history: string; walk: string; photoTip: string; tip: string; planning: string };
type Photo = { url: string; source: string; author: string; license: string; licenseUrl: string; width: number; height: number };

export type Place = {
  slug: string;
  name: Record<Locale, string>;
  address: string;
  stop: string;
  operator: string;
  access: Access;
  area: Area;
  source: string;
  photo: Photo | null;
  text: Record<Locale, VisitCopy>;
};

export const places = data as Place[];
export const areas: Area[] = ['gardens', 'harbour', 'oldTown', 'water'];

export function localizedPath(locale: Locale, path: string) {
  return locale === routing.defaultLocale ? path : `/${locale}${path === '/' ? '' : path}`;
}

export function placePath(place: Place) {
  return `/nearby/${place.slug}`;
}

export function directions(place: Place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name.da}, ${place.address}`)}`;
}

export const siteOrigin = 'https://www.kongenshave.com';

export function nearbyAlternates(locale: Locale, path: string) {
  const languages = Object.fromEntries(
    routing.locales.map((lang) => [lang, siteOrigin + localizedPath(lang, path)])
  );
  return {
    canonical: languages[locale],
    languages: { ...languages, 'x-default': languages[routing.defaultLocale] },
  };
}

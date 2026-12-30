import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { localizedPath, nearbyAlternates, placePath, places, siteOrigin } from '@/nearby/places';


const now = new Date();

const paths = [
  '/',
  '/privacy-policy',
  '/terms-of-service',
  '/cookie-settings',
  '/picnic-spots',
  '/things-to-do',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const p of paths) {
      const priority = p === '/' ? 1 : p.startsWith('/picnic') || p.startsWith('/things') ? 0.7 : 0.3;
      entries.push({
        url: siteOrigin + localizedPath(locale, p),
        lastModified: now,
        changeFrequency: 'weekly',
        priority,
      });
    }
    for (const path of ['/nearby', '/nearby/copenhagen-travel-map', ...places.map(placePath), '/nearby/david-collection/islamic-art']) {
      const { canonical, languages } = nearbyAlternates(locale, path);
      entries.push({ url: canonical, alternates: { languages } });
    }
  }

  return entries;
}

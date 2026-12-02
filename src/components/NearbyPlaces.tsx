import type { Locale } from '@/i18n/routing';
import { copy } from '@/nearby/labels';
import { localizedPath, placePath, type Place } from '@/nearby/places';

export default function NearbyPlaces({
  locale,
  list,
  heading,
  showAll = false,
}: {
  locale: Locale;
  list: Place[];
  heading: string;
  showAll?: boolean;
}) {
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold sm:text-3xl">{heading}</h2>
      {showAll && <p style={{ color: 'var(--text-secondary)' }}>{copy[locale].intro}</p>}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((place) => (
          <li key={place.slug}>
            <a
              href={localizedPath(locale, placePath(place))}
              className="block h-full rounded-xl border p-4 hover:underline"
              style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}
            >
              <span className="font-display text-lg font-semibold">{place.name[locale]}</span>
              <span className="mt-1 block text-sm" style={{ color: 'var(--text-secondary)' }}>{place.stop}</span>
            </a>
          </li>
        ))}
      </ul>
      {showAll && (
        <a href={localizedPath(locale, '/nearby')} className="inline-flex font-semibold underline" style={{ color: 'var(--accent)' }}>
          {copy[locale].all} →
        </a>
      )}
    </section>
  );
}

import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { routing, type Locale } from '@/i18n/routing';
import { copy } from '@/nearby/labels';
import { nearbyAlternates, places } from '@/nearby/places';
import content from '@/nearby/david-islamic-art.json';

const path = '/nearby/david-collection/islamic-art';
type Props = { params: Promise<{ locale: string }> };

async function getLocale(params: Props['params']): Promise<Locale> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return locale;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const title = content[locale].title;
  const alternates = nearbyAlternates(locale, path);
  return { title, alternates, openGraph: { title, url: alternates.canonical } };
}

function linkedText(value: string) {
  const chunks = value.split(/(\[[^\]]+\]\(https:\/\/[^)]+\))/g);
  return chunks.map((chunk, index) => {
    const match = /^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/.exec(chunk);
    return match ? <a key={index} className="underline" href={match[2]}>{match[1]}</a> : chunk;
  });
}

export default async function DavidIslamicArtPage({ params }: Props) {
  const locale = await getLocale(params);
  setRequestLocale(locale);
  const article = content[locale];
  const photo = places.find((place) => place.slug === 'david-collection')?.photo;
  return <>
    <Header nearbyLabel={copy[locale].nearby} />
    <main className="mx-auto max-w-4xl px-6 pb-16 pt-28 leading-relaxed sm:pt-40">
      {photo && <figure className="mb-8">
        <img src={photo.url} alt={article.title} width={photo.width} height={photo.height} className="h-auto w-full rounded-xl" />
        <figcaption className="mt-2 text-xs"><a className="underline" href={photo.source}>The David Collection, Copenhagen — {photo.author}</a> · <a className="underline" href={photo.licenseUrl}>{photo.license}</a> · {copy[locale].photoResize}</figcaption>
      </figure>}
      <article className="space-y-5">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">{article.title}</h1>
        {article.blocks.map((block, index) => {
          if (block.type === 'h2') return <h2 key={index} className="font-display pt-5 text-2xl font-semibold">{block.text}</h2>;
          if (block.type === 'h3') return <h3 key={index} className="pt-3 text-lg font-semibold">{block.text}</h3>;
          return <p key={index}>{linkedText(block.text)}</p>;
        })}
      </article>
    </main>
    <Footer />
  </>;
}

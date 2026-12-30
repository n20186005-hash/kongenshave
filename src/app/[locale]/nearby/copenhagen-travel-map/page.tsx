import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { routing } from '@/i18n/routing';
import { copy } from '@/nearby/labels';
import { localizedPath, nearbyAlternates, places, placePath, siteOrigin } from '@/nearby/places';
import { card, d, routes } from './guide.json';

type Props = { params: Promise<{ locale: string }> };
const path = '/nearby/copenhagen-travel-map';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const [heading, title, description] = d[locale];
  const alternates = nearbyAlternates(locale, path);
  const images = [siteOrigin + '/gallery/images%20(1).jpg'];
  return {
    title, description, alternates, keywords: null,
    openGraph: { title: heading, description, images, url: alternates.canonical, type: 'article' },
    twitter: { card: 'summary_large_image', title: heading, description, images }
  };
}

export default async function TravelMap({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = d[locale];
  const [compare, exchange, action, disclosure, policy] = card[locale];
  const local = (url: string) => localizedPath(locale, url);
  const min = locale === 'zh' ? '分钟' : ' min';
  const hour = { en: ' h', da: ' t', de: ' Std.', zh: '小时' }[locale];
  return <>
    <Header nearbyLabel={copy[locale].nearby} />
    <main style={{overflowWrap:'anywhere'}}>
      <div className="bg-nature-800 px-5 pb-10 pt-28 text-white">
        <div className="mx-auto max-w-3xl">
          <a className="underline" href={local('/')}>← {t[4]}</a>
          <h1 className="my-5 text-4xl font-semibold">{t[0]}</h1>
          <p>{t[3]}</p>
          <nav className="mt-6 flex flex-wrap gap-4">{routes.map(r =>
            <a className="underline" key={r.code} href={'#'+r.code}>{r.code} · {t[r.k]} · {r.hours}{hour}</a>
          )}</nav>
        </div>
      </div>
      <div className="mx-auto max-w-3xl space-y-12 px-5 py-10 leading-7">
        {routes.map(({code,k,hours,color,stops}) => {
          const points = stops.map(s => {
            const place = places.find(p => p.slug === s.slug);
            return {...s, name:place?.name[locale] || t[s.label],
              url: place ? local(placePath(place)) : s.label <= 5 ? local('/') : s.source,
              info: s.source || place?.source};
          });
          return <section key={code} id={code} className="scroll-mt-24">
            <h2 className="text-2xl font-semibold">{code} · {t[k]} · {hours}{hour}</h2>
            <p className="my-4">{t[k+1]}</p>
            <div className="overflow-x-auto rounded-xl bg-sand-100" role="region" tabIndex={0} aria-label={t[k]}>
              <svg role="img" aria-label={points.map(p=>p.name).join(' → ')} viewBox="0 0 540 275" className="block w-full min-w-[540px]">
                <path d="M22 50L30 26L38 50L30 45Z" fill="#183723"/>
                <text x="24" y="22" fill="#183723">N</text>
                {code==='C' ? <path d="M150 275Q335 185 540 20V275Z" fill="#c6e3eb"/> :
                  <path d="M15 165Q120 4 280 66T525 128Q395 270 185 240Z" fill="#dae6cb"/>}
                <polyline points={points.map(p=>p.x+','+p.y).join(' ')} stroke={color} strokeWidth="4" strokeDasharray="9 6" fill="none"/>
                {points.map(({x,y,name,short},i)=><g key={i} transform={'translate('+x+' '+y+')'}>
                  <circle r="21" fill={color}/>
                  <text textAnchor="middle" y="6" fill="white" fontWeight="bold">{code}{i+1}</text>
                  <text textAnchor="middle" y="40" fill="#142d1c" stroke="#faf8f4" strokeWidth="4" paintOrder="stroke" fontSize="16" fontWeight="bold">{name.length>13 ? short : name}</text>
                </g>)}
              </svg>
            </div>
            <h3 className="mt-5 font-semibold">{t[51]}</h3>
            <ol>{points.map((p,i)=><li key={i} className="border-b border-current/20 py-4">
              <strong>{code}{i+1} · <a className="underline" href={p.url}>{p.name}</a></strong>
              <div>{p.walk !== '0' && <>{t[9]} {p.walk}{min} · </>}{t[10]} {p.stay}{min}</div>
              <p>{t[k+2+i]} {p.info !== p.url && <a className="underline" href={p.info}>{t[11]} ↗</a>}</p>
            </li>)}</ol>
            {code === 'A' && <aside className="mt-6 space-y-4 rounded-xl border border-current/30 p-4">
              <h3 className="text-xl font-semibold">Copenhagen Card</h3>
              <p>{compare}</p>
              <p>{exchange} <a href="https://copenhagencard.com/attractions/rosenborg-castle" className="underline">Rosenborg ↗</a></p>
              <a href={'https://affiliate.klook.com/redirect?aid=151306&aff_adid=1723605&k_site=https%3A%2F%2Fwww.klook.com%2Fen-SG%2Factivity%2F15577-city-card-copenhagen%2F'}
                rel="sponsored noopener noreferrer" hrefLang="en-SG"
                className="flex min-h-[64px] w-full items-center justify-center rounded-xl bg-[#99340d] px-4 py-3 text-center text-lg font-bold text-white hover:underline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-amber-500">
                {action} ↗
              </a>
              <p>{disclosure} <a className="underline" href={local('/privacy-policy')+'#klook'}>{policy}</a></p>
            </aside>}
          </section>;
        })}
        <section>
          <h2 className="text-2xl font-semibold">{t[38]}</h2>
          <p className="my-4">{t[39]}</p>
          <div className="flex flex-wrap gap-5 underline">
            <a href="https://slks.dk/omraader/slotte-og-ejendomme/slotte-og-anlaeg/rosenborg-slot-og-kongens-have/">{t[4]}</a>
            <a href="https://www.dmi.dk/lokation/show/DK/2618425/K%C3%B8benhavn">DMI · {t[49]}</a>
            <a href="https://www.rejseplanen.dk/bin/query.exe/eox">{t[50]}</a>
            <a href="https://www.visitdenmark.com/faq/emergency-numbers">112</a>
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">FAQ</h2>
          {[40,42,44,46].map(i=><div key={i}><h3 className="mt-5 font-bold">{t[i]}</h3><p>{t[i+1]}</p></div>)}
        </section>
        <a className="block underline" href={local('/nearby')}>{t[48]} →</a>
      </div>
    </main>
    <Footer />
  </>;
}

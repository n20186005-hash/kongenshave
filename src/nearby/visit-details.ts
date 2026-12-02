import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;

const adultPrices: Record<string, number> = {
  smk: 140,
  'hirschsprung-collection': 110,
  'round-tower': 60,
  amalienborg: 125,
  'medical-museion': 110,
  glyptotek: 150,
  'thorvaldsens-museum': 110,
  'danish-architecture-center': 135,
  'copenhagen-contemporary': 140,
  'danish-jewish-museum': 100,
};

const adultLabel: Localized = { en: 'Standard adult ticket', zh: '标准成人票', de: 'Regulärer Eintritt für Erwachsene', da: 'Almindelig voksenbillet' };

const ticketDetails: Record<string, Localized> = {
  'rosenborg-castle': {
    en: 'Adult 140 DKK online or 150 DKK at the door. Pick an entry time when booking online.',
    zh: '成人网上购票 140 丹麦克朗，现场 150 丹麦克朗。网上购票时选入场时段。',
    de: 'Erwachsene online 140 DKK oder vor Ort 150 DKK. Für die Onlinebuchung ein Zeitfenster auswählen.',
    da: 'Voksne 140 kr. online eller 150 kr. ved indgangen. Vælg et tidspunkt ved onlinekøb.',
  },
  'botanical-garden': {
    en: 'The outdoor garden is free. The Palm House costs 70 DKK for adults.',
    zh: '室外植物园免费。棕榈温室成人票 70 丹麦克朗。',
    de: 'Der Garten ist kostenlos. Das Palmenhaus kostet 70 DKK für Erwachsene.',
    da: 'Der er fri adgang til haven. Palmehuset koster 70 kr. for voksne.',
  },
  christiansborg: {
    en: 'The adult Palace Ticket costs 215 DKK online or 225 DKK at the door. Individual attractions also sell separate tickets.',
    zh: '成人宫殿联票网上 215 丹麦克朗，现场 225 丹麦克朗。多个参观区域另售单项门票。',
    de: 'Das Palastticket für Erwachsene kostet online 215 DKK oder vor Ort 225 DKK. Für einzelne Bereiche gibt es separate Karten.',
    da: 'Slotsbilletten til voksne koster 215 kr. online eller 225 kr. ved indgangen. Der sælges også billetter til de enkelte seværdigheder.',
  },
  'national-museum': {
    en: 'Adult 135 DKK online or 150 DKK at the door.',
    zh: '成人网上购票 135 丹麦克朗，现场 150 丹麦克朗。',
    de: 'Erwachsene online 135 DKK oder vor Ort 150 DKK.',
    da: 'Voksne 135 kr. online eller 150 kr. ved indgangen.',
  },
  'church-of-our-saviour': {
    en: 'Adult tower ticket 70 DKK. Check worship times separately for the church interior.',
    zh: '登塔成人票 70 丹麦克朗。参观教堂内部前请另查礼拜时间。',
    de: 'Turmticket für Erwachsene 70 DKK. Gottesdienstzeiten für den Kirchenbesuch separat prüfen.',
    da: 'Voksenbillet til tårnet 70 kr. Tjek gudstjenestetiderne særskilt for kirkebesøg.',
  },
  'nikolaj-kunsthal': {
    en: 'Adult 110 DKK. The art centre lists free admission on Wednesdays.',
    zh: '成人票 110 丹麦克朗。艺术馆公布的周三为免费开放日。',
    de: 'Erwachsene 110 DKK. Mittwochs bietet die Kunsthalle freien Eintritt.',
    da: 'Voksne 110 kr. Kunsthallen har gratis entré om onsdagen.',
  },
};

const hours: Record<string, Localized> = {
  'hirschsprung-collection': {
    en: 'Tuesday to Sunday 10:00–17:00. Monday closed.',
    zh: '周二至周日 10:00–17:00，周一闭馆。',
    de: 'Dienstag bis Sonntag 10:00–17:00 Uhr. Montags geschlossen.',
    da: 'Tirsdag til søndag kl. 10–17. Mandag lukket.',
  },
  'david-collection': {
    en: 'Tuesday to Sunday 10:00–17:00, with late opening until 21:00 on Wednesday. Monday closed.',
    zh: '周二至周日 10:00–17:00，周三延长至 21:00，周一闭馆。',
    de: 'Dienstag bis Sonntag 10:00–17:00 Uhr, mittwochs bis 21:00 Uhr. Montags geschlossen.',
    da: 'Tirsdag til søndag kl. 10–17, onsdag til kl. 21. Mandag lukket.',
  },
  'danish-architecture-center': {
    en: 'Daily 10:00–18:00, with late opening until 21:00 on Monday, Thursday and Friday. Check closing days.',
    zh: '通常每天 10:00–18:00，周一、周四、周五延长至 21:00。出发前查临时休馆日。',
    de: 'Täglich 10:00–18:00 Uhr, montags, donnerstags und freitags bis 21:00 Uhr. Schließtage prüfen.',
    da: 'Dagligt kl. 10–18, mandag, torsdag og fredag til kl. 21. Se eventuelle lukkedage.',
  },
  'nikolaj-kunsthal': {
    en: 'Tuesday to Friday 11:00–18:00, weekends 11:00–17:00. Monday closed. Check for exhibition changeovers.',
    zh: '周二至周五 11:00–18:00，周末 11:00–17:00，周一闭馆。换展期间先查公告。',
    de: 'Dienstag bis Freitag 11:00–18:00 Uhr, am Wochenende 11:00–17:00 Uhr. Montags geschlossen. Ausstellungswechsel beachten.',
    da: 'Tirsdag til fredag kl. 11–18, i weekenden kl. 11–17. Mandag lukket. Tjek for udstillingsskift.',
  },
};

export function visitHours(slug: string, locale: Locale, fallback: string) {
  return hours[slug]?.[locale] ?? fallback;
}

export function visitFee(slug: string, locale: Locale, fallback: string) {
  const details = ticketDetails[slug]?.[locale];
  if (details) return details;
  const price = adultPrices[slug];
  return price === undefined ? fallback : `${adultLabel[locale]} · ${price} DKK`;
}

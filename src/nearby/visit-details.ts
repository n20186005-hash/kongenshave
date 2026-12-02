import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;

const adultPrices: Record<string, number> = {
  smk: 140,
  'hirschsprung-collection': 110,
  'round-tower': 60,
  amalienborg: 125,
  'medical-museion': 110,
  glyptotek: 150,
  'danish-architecture-center': 135,
  'copenhagen-contemporary': 140,
  'danish-jewish-museum': 100,
};

const adultLabel: Localized = { en: 'Standard adult ticket', zh: '标准成人票', de: 'Regulärer Eintritt für Erwachsene', da: 'Almindelig voksenbillet' };

const ticketDetails: Record<string, Localized> = {
  "designmuseum": {
    en: "Adult 140 DKK. Under 18 free. Under 27 and students 90 DKK with ID or student card.",
    zh: "成人票 140 丹麦克朗，未满 18 岁免费，未满 27 岁和学生持证购票 90 丹麦克朗。",
    de: "Erwachsene 140 DKK, unter 18 Jahren frei. Unter 27 Jahren und Studierende mit Nachweis 90 DKK.",
    da: "Voksne 140 kr., under 18 år gratis. Under 27 år og studerende med legitimation 90 kr.",
  },
  "thorvaldsens-museum": {
    en: "Adults 110 DKK. Visitors under 18 and Wednesday visitors enter free.",
    zh: "成人票 110 丹麦克朗，未满 18 岁免费，周三全天免费开放。",
    de: "Erwachsene 110 DKK. Unter 18 Jahren und mittwochs freier Eintritt.",
    da: "Voksne 110 kr. Gratis for under 18 år og for alle om onsdagen.",
  },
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
  "botanical-garden": {
    en: "Garden 08:30–18:00 from 1 March to 24 October and 08:30–16:00 from 25 October through February. The Palm House follows a separate timetable.",
    zh: "花园 3 月 1 日至 10 月 24 日 08:30–18:00，10 月 25 日至 2 月底 08:30–16:00。棕榈温室另有开放时刻表。",
    de: "Garten vom 1. März bis 24. Oktober 8:30–18 Uhr und vom 25. Oktober bis Ende Februar 8:30–16 Uhr. Für das Palmenhaus gelten eigene Zeiten.",
    da: "Haven har åbent kl. 8.30–18 fra 1. marts til 24. oktober og kl. 8.30–16 fra 25. oktober til udgangen af februar. Palmehuset har egne tider.",
  },
  "smk": {
    en: "Tuesday to Sunday 10:00–18:00, Wednesday until 20:00. Monday closed.",
    zh: "周二至周日 10:00–18:00，周三延至 20:00，周一闭馆。",
    de: "Dienstag bis Sonntag 10–18 Uhr, mittwochs bis 20 Uhr. Montags geschlossen.",
    da: "Tirsdag til søndag kl. 10–18, onsdag til kl. 20. Mandag lukket.",
  },
  "designmuseum": {
    en: "Tuesday to Sunday 10:00–18:00, Thursday until 20:00. Ticket sales close one hour before closing.",
    zh: "周二至周日 10:00–18:00，周四延至 20:00。闭馆前一小时停止售票。",
    de: "Dienstag bis Sonntag 10–18 Uhr, donnerstags bis 20 Uhr. Der Kartenverkauf endet eine Stunde vor Schließung.",
    da: "Tirsdag til søndag kl. 10–18, torsdag til kl. 20. Billetsalget lukker en time før lukketid.",
  },
  "round-tower": {
    en: "April–September daily 10:00–20:00. October–March Monday and Tuesday 10:00–21:00, Wednesday to Sunday 10:00–18:00. See special holiday hours.",
    zh: "4 至 9 月每日 10:00–20:00。10 至 3 月周一、周二 10:00–21:00，周三至周日 10:00–18:00。节假日另有安排。",
    de: "April–September täglich 10–20 Uhr. Oktober–März Mo–Di 10–21 Uhr, Mi–So 10–18 Uhr. Feiertagszeiten beachten.",
    da: "April–september dagligt kl. 10–20. Oktober–marts mandag og tirsdag kl. 10–21, onsdag til søndag kl. 10–18. Se særlige helligdagstider.",
  },
  "glyptotek": {
    en: "Tuesday to Sunday 10:00–17:00, Thursday until 21:00. Monday closed.",
    zh: "周二至周日 10:00–17:00，周四延至 21:00，周一闭馆。",
    de: "Dienstag bis Sonntag 10–17 Uhr, donnerstags bis 21 Uhr. Montags geschlossen.",
    da: "Tirsdag til søndag kl. 10–17, torsdag til kl. 21. Mandag lukket.",
  },
  "thorvaldsens-museum": {
    en: "Tuesday to Sunday 10:00–17:00. Monday closed.",
    zh: "周二至周日 10:00–17:00，周一闭馆。",
    de: "Dienstag bis Sonntag 10–17 Uhr. Montags geschlossen.",
    da: "Tirsdag til søndag kl. 10–17. Mandag lukket.",
  },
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

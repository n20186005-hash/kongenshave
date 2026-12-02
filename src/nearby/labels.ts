import type { Locale } from '@/i18n/routing';
import type { Access, Area } from './places';

type Labels = {
  nearby: string;
  intro: string;
  all: string;
  home: string;
  visit: string;
  address: string;
  operator: string;
  arrival: string;
  map: string;
  hours: string;
  tickets: string;
  source: string;
  route: string;
  photo: string;
  photoResize: string;
  faq: string;
  feeQuestion: string;
  arrivalQuestion: string;
  tipQuestion: string;
  related: string;
  areas: Record<Area, string>;
  fees: Record<Access, string>;
  hoursByAccess: Record<Access, string>;
};

export const copy: Record<Locale, Labels> = {
  en: {
    nearby: 'Explore nearby',
    intro: 'Start at the King’s Garden, then choose a museum, a harbour walk or a loop through Copenhagen’s old town.',
    all: 'See all nearby attractions',
    home: 'The King’s Garden',
    visit: 'Plan your visit',
    address: 'Address',
    operator: 'Operator',
    arrival: 'Public transport',
    map: 'Open in Google Maps',
    hours: 'Opening and access',
    tickets: 'Admission',
    source: 'Visitor information and access',
    route: 'Suggested walking route',
    photo: 'Photo spot',
    photoResize: 'Resized',
    faq: 'Frequently asked questions',
    feeQuestion: 'Do I need a ticket?',
    arrivalQuestion: 'Where should I get off?',
    tipQuestion: 'What should I know before going?',
    related: 'Continue exploring nearby',
    areas: { gardens: 'Gardens and galleries', harbour: 'Royal quarter and harbour', oldTown: 'Old town and Slotsholmen', water: 'Across the harbour' },
    fees: {
      museum: 'Paid admission for the main visitor experience. Check the linked visitor information for ticket types and concessions.',
      freeMuseum: 'Free admission.',
      garden: 'Free access to the outdoor area. Any separately managed indoor attraction has its own arrangements.',
      outdoor: 'Free to visit.',
      church: 'Check the parish for access to the church and any separate charge for a tour.',
      event: 'Check the programme for entry and any separately priced experiences.',
      civic: 'Check the visitor information for public areas, tours and ticketed events.',
      towerChurch: 'The tower climb requires its own ticket. Check the church separately for worship and visitor access.',
      market: 'Free to enter. Food and drinks are sold by individual stalls.',
    },
    hoursByAccess: {
      museum: 'Use the current venue calendar for opening times, holidays and temporary closures.',
      freeMuseum: 'Check the current museum calendar, including holidays.',
      garden: 'Check gate hours and any temporary access notices before going.',
      outdoor: 'Open-air stop. Follow local signs or temporary access notices.',
      church: 'Visitor access follows the parish schedule and can change during services.',
      event: 'Opening and admission depend on the current season or programme.',
      civic: 'Visitor access depends on the building programme and public opening times.',
      towerChurch: 'The church and tower have separate hours. Weather can affect the climb.',
      market: 'Check the market’s opening hours. Individual stalls may vary.',
    },
  },
  zh: {
    nearby: '周边游览', intro: '从国王花园出发，选一座博物馆、沿港口散步，或走一圈哥本哈根老城。',
    all: '查看全部周边景点', home: '国王花园', visit: '基础信息与参观安排', address: '地址',
    operator: '管理方', arrival: '公共交通', map: '打开 Google 地图', hours: '开放时间与入场', tickets: '门票',
    source: '访客须知与开放安排', route: '步行游览路线', photo: '拍照机位', photoResize: '图片已按网页尺寸调整', faq: '常见问答',
    feeQuestion: '需要购票吗？', arrivalQuestion: '公共交通在哪站下车？', tipQuestion: '出发前有什么要留意？',
    related: '继续探索周边景点',
    areas: { gardens: '花园与美术馆', harbour: '皇家城区与港口', oldTown: '老城与宫堡岛', water: '港口对岸' },
    fees: {
      museum: '主要参观项目需购票。票种及优惠可查看访客须知。', freeMuseum: '免费入场。',
      garden: '室外区域免费。单独管理的室内场馆另有规定。', outdoor: '免费游览。',
      church: '参观及导览收费安排以堂区发布为准。', event: '按活动安排查看入场票及单独收费项目。',
      civic: '公共区域、导览和售票活动各有入场安排。', towerChurch: '登塔须单独购票。礼拜与教堂参观安排另查。',
      market: '市场免费入场，餐饮由摊位单独销售。',
    },
    hoursByAccess: {
      museum: '开放时段、假日及临时闭馆请查看场馆日历。', freeMuseum: '以博物馆当前日历为准，节假日另查。',
      garden: '出发前查看大门开放时段和临时通行公告。', outdoor: '室外游览点，以现场标示及临时通行公告为准。',
      church: '开放时间随堂区安排，礼拜期间可能调整。', event: '按当季营业或当日活动安排开放。',
      civic: '按公共开放时段和当日活动安排入内。', towerChurch: '教堂和塔楼分别开放。登塔受天气影响。',
      market: '可按市场营业时间前往，各摊位时间可能不同。',
    },
  },
  de: {
    nearby: 'In der Umgebung', intro: 'Vom Königsgarten aus geht es ins Museum, an den Hafen oder auf einen Rundgang durch Kopenhagens Altstadt.',
    all: 'Alle Ziele in der Umgebung', home: 'Königsgarten', visit: 'Besuch planen',
    address: 'Adresse', operator: 'Betreiber', arrival: 'Öffentliche Verkehrsmittel', map: 'In Google Maps öffnen',
    hours: 'Öffnungszeiten und Zugang', tickets: 'Eintritt', source: 'Besucherinfos und Zugang',
    route: 'Vorschlag für den Rundgang', photo: 'Fotostandort', photoResize: 'Bildgröße angepasst', faq: 'Häufige Fragen', feeQuestion: 'Brauche ich eine Eintrittskarte?',
    arrivalQuestion: 'Wo steige ich aus?', tipQuestion: 'Worauf sollte ich vorab achten?', related: 'Mehr in der Umgebung entdecken',
    areas: { gardens: 'Gärten und Galerien', harbour: 'Königsviertel und Hafen', oldTown: 'Altstadt und Slotsholmen', water: 'Auf der anderen Hafenseite' },
    fees: {
      museum: 'Der Hauptbesuch ist kostenpflichtig. Ticketarten und Ermäßigungen stehen in den Besucherinfos.',
      freeMuseum: 'Der Eintritt ist frei.', garden: 'Freier Zugang im Außenbereich. Für eigene Innenattraktionen gelten separate Regeln.',
      outdoor: 'Kostenlos zugänglich.', church: 'Zugang und mögliche Preise für Führungen stehen bei der Kirchengemeinde.',
      event: 'Das aktuelle Programm nennt Eintritt und gesondert bepreiste Angebote.',
      civic: 'Die Besucherinfos nennen öffentliche Bereiche, Führungen und kostenpflichtige Veranstaltungen.',
      towerChurch: 'Der Turmaufstieg erfordert ein eigenes Ticket. Das Kirchenprogramm führt die übrigen Besuchszeiten auf.',
      market: 'Der Zugang ist frei. Speisen und Getränke werden an den Ständen verkauft.',
    },
    hoursByAccess: {
      museum: 'Öffnungszeiten, Feiertage und vorübergehende Schließzeiten stehen im Veranstaltungskalender.',
      freeMuseum: 'Der Museumskalender nennt aktuelle Zeiten und Feiertagsregeln.',
      garden: 'Prüfe die Toröffnungszeiten und aktuelle Hinweise zum Zugang.',
      outdoor: 'Ziel im Freien. Beachte die Beschilderung und mögliche vorübergehende Sperrungen.',
      church: 'Der Besuch richtet sich nach dem Gemeindekalender und den Gottesdiensten.',
      event: 'Zugang und Zeiten folgen dem aktuellen Saison- oder Veranstaltungsprogramm.',
      civic: 'Der Zugang richtet sich nach dem Programm und den öffentlichen Öffnungszeiten.',
      towerChurch: 'Kirche und Turm haben eigene Zeiten. Das Wetter kann den Turmaufstieg beeinflussen.',
      market: 'Prüfe die Marktzeiten. Einzelne Stände können andere Zeiten haben.',
    },
  },
  da: {
    nearby: 'Oplev området', intro: 'Start i Kongens Have, og fortsæt til et museum, en tur langs havnen eller en runde i den gamle by.',
    all: 'Se alle steder i nærheden', home: 'Kongens Have', visit: 'Planlæg besøget',
    address: 'Adresse', operator: 'Driftsansvarlig', arrival: 'Offentlig transport', map: 'Åbn i Google Maps',
    hours: 'Åbningstider og adgang', tickets: 'Entré', source: 'Besøgsinfo og adgang', route: 'Forslag til gåtur',
    photo: 'Fotosted', photoResize: 'Skaleret billede', faq: 'Ofte stillede spørgsmål', feeQuestion: 'Skal jeg købe billet?', arrivalQuestion: 'Hvor skal jeg stå af?',
    tipQuestion: 'Hvad er godt at vide på forhånd?', related: 'Oplev flere steder i nærheden',
    areas: { gardens: 'Haver og kunstmuseer', harbour: 'Frederiksstaden og havnen', oldTown: 'Den gamle by og Slotsholmen', water: 'På den anden side af havnen' },
    fees: {
      museum: 'Hovedbesøget kræver billet. Se billettyper og rabatter i besøgsinformationen.',
      freeMuseum: 'Der er gratis adgang.', garden: 'Der er fri adgang udendørs. Særskilte indendørs attraktioner har egne regler.',
      outdoor: 'Stedet kan besøges gratis.', church: 'Se kirkens oplysninger om adgang og eventuel betaling for rundvisning.',
      event: 'Se det aktuelle program for billet og særskilt prissatte oplevelser.',
      civic: 'Se besøgsinformationen om offentlige områder, rundvisninger og arrangementer med billet.',
      towerChurch: 'Tårnturen kræver særskilt billet. Se kirkens oplysninger om gudstjenester og besøg.',
      market: 'Der er fri adgang. Mad og drikke sælges i de enkelte boder.',
    },
    hoursByAccess: {
      museum: 'Se stedets kalender for åbningstider, helligdage og midlertidige lukninger.',
      freeMuseum: 'Se museets kalender for aktuelle åbningstider og helligdage.',
      garden: 'Tjek portenes åbningstider og eventuelle meddelelser om adgang.',
      outdoor: 'Stedet er udendørs. Følg skiltning og eventuelle midlertidige adgangsændringer.',
      church: 'Besøgsadgang følger kirkens kalender og kan ændres ved gudstjenester.',
      event: 'Åbningstider og adgang følger sæsonen eller det aktuelle program.',
      civic: 'Adgang følger husets program og offentlige åbningstider.',
      towerChurch: 'Kirken og tårnet har hver sine tider. Vejret kan påvirke opstigningen.',
      market: 'Se markedets åbningstider. De enkelte boder kan have andre tider.',
    },
  },
};

import type { Locale } from '@/i18n/routing';
import type { Area } from './places';

type GuideLabels = {
  discover: string;
  advice: string;
  highlights: string;
  about: string;
  basic: string;
  experience: string;
  etiquette: string;
  stay: string;
  reviews: string;
  reviewsLink: string;
  directions: string;
  localName: string;
  area: string;
  whenQuestion: string;
  shortQuestion: string;
  photoQuestion: string;
  nextQuestion: string;
  reviewTip: string;
  stayByArea: Record<Area, string>;
  startAt: (station: string) => string;
  pairWith: (place: string) => string;
};

export const guideLabels: Record<Locale, GuideLabels> = {
  en: {
    discover: 'Explore the attraction', advice: 'Visit tips', highlights: 'Highlights',
    about: 'About this attraction', basic: 'At a glance', experience: 'History, architecture and what to see',
    etiquette: 'Before you go', stay: 'Where to stay', reviews: 'Visitor reviews', reviewsLink: 'Read Google Maps ratings and reviews',
    directions: 'Directions and map', localName: 'Local name', area: 'Neighbourhood',
    whenQuestion: 'When can I visit?', shortQuestion: 'What should I prioritise on a short visit?',
    photoQuestion: 'Where should I take photos?', nextQuestion: 'What can I visit on the same outing?',
    reviewTip: 'Look at recent visitor photos and reviews for practical details on queues, the entrance and how much time people spent here.',
    stayByArea: {
      gardens: 'Base yourself near Nørreport for easy access to the King’s Garden, the market and museums around Østre Anlæg.',
      harbour: 'Stay near Kongens Nytorv or Marmorkirken to walk between Nyhavn, the royal quarter and the harbour.',
      oldTown: 'Choose Rådhuspladsen for a stay near Tivoli or Gammel Strand if you plan to spend more time on Slotsholmen.',
      water: 'Stay near Christianshavn for walks along the canals. Kongens Nytorv also works as a base with a metro connection across the harbour.',
    },
    startAt: (station) => `Start at ${station}. Open the map for the attraction and follow the walking route to the entrance.`,
    pairWith: (place) => `Continue to ${place} if you are making a longer outing.`,
  },
  zh: {
    discover: '探索景点', advice: '游览建议', highlights: '景区特色',
    about: '关于景点', basic: '基础信息', experience: '发现魅力：历史、建筑与游览体验',
    etiquette: '游览须知', stay: '住宿建议', reviews: '游客评价', reviewsLink: '到 Google 地图看评分与评价',
    directions: '交通指南与地图', localName: '丹麦语名称', area: '所在片区',
    whenQuestion: '什么时间可以去？', shortQuestion: '时间有限，优先看什么？',
    photoQuestion: '在哪个位置拍照比较好？', nextQuestion: '还有哪里适合安排在同一趟？',
    reviewTip: '出发前可翻看近期游客的照片和评价，重点看排队、入口和大家实际停留了多久。',
    stayByArea: {
      gardens: '住北门站附近，步行串联国王花园、市场和东堡垒公园旁的美术馆。',
      harbour: '住国王新广场或大理石教堂地铁站附近，走路就能串联新港、王宫区和港边。',
      oldTown: '以趣伏里公园为重点就住市政厅广场附近。想多逛宫堡岛，可选Gammel Strand 站附近。',
      water: '喜欢运河散步就住克里斯蒂安港站附近。住国王新广场也能搭地铁过港。',
    },
    startAt: (station) => `从 ${station} 出发。打开景点地图，按步行导航前往入口。`,
    pairWith: (place) => `行程还有余裕，就接着去${place}。`,
  },
  de: {
    discover: 'Das Ziel entdecken', advice: 'Tipps für den Besuch', highlights: 'Besondere Eindrücke',
    about: 'Über das Ausflugsziel', basic: 'Wichtige Informationen', experience: 'Geschichte, Architektur und Erlebnisse',
    etiquette: 'Hinweise für den Besuch', stay: 'Wo übernachten?', reviews: 'Besucherstimmen', reviewsLink: 'Bewertungen auf Google Maps lesen',
    directions: 'Wegbeschreibung und Karte', localName: 'Dänischer Name', area: 'Stadtviertel',
    whenQuestion: 'Wann kann ich kommen?', shortQuestion: 'Was lohnt sich bei wenig Zeit?',
    photoQuestion: 'Wo gelingen gute Fotos?', nextQuestion: 'Welches Ziel lässt sich gut damit verbinden?',
    reviewTip: 'Aktuelle Fotos und Bewertungen geben einen Eindruck von Warteschlangen, dem Eingang und der üblichen Aufenthaltsdauer.',
    stayByArea: {
      gardens: 'Rund um Nørreport erreichst du Königsgarten, Markthallen und die Museen am Østre Anlæg zu Fuß.',
      harbour: 'Von Kongens Nytorv oder Marmorkirken kannst du zu Nyhavn, zum Königsviertel und ans Hafenbecken laufen.',
      oldTown: 'Für Tivoli liegt Rådhuspladsen günstig. Für mehr Zeit auf Slotsholmen eignet sich die Umgebung von Gammel Strand.',
      water: 'Für Spaziergänge am Kanal eignet sich Christianshavn. Von Kongens Nytorv kommst du auch mit der Metro ans andere Hafenufer.',
    },
    startAt: (station) => `Beginne bei ${station}. Öffne die Karte und folge dem Fußweg zum Eingang.`,
    pairWith: (place) => `Für einen längeren Ausflug geh weiter zu ${place}.`,
  },
  da: {
    discover: 'Gå på opdagelse', advice: 'Gode råd til besøget', highlights: 'Det særlige ved stedet',
    about: 'Om seværdigheden', basic: 'Praktiske oplysninger', experience: 'Historie, arkitektur og oplevelser',
    etiquette: 'Inden du går', stay: 'Hvor skal du bo?', reviews: 'Gæsternes anmeldelser', reviewsLink: 'Læs bedømmelser og anmeldelser på Google Maps',
    directions: 'Vejvisning og kort', localName: 'Dansk navn', area: 'Område',
    whenQuestion: 'Hvornår kan jeg komme?', shortQuestion: 'Hvad skal jeg prioritere på et kort besøg?',
    photoQuestion: 'Hvor får jeg et godt billede?', nextQuestion: 'Hvad kan jeg kombinere med besøget?',
    reviewTip: 'Se nyere gæstebilleder og anmeldelser for at få en fornemmelse af kø, adgang og hvor lang tid andre bruger på stedet.',
    stayByArea: {
      gardens: 'Bo omkring Nørreport, hvis du vil gå til Kongens Have, markedet og museerne ved Østre Anlæg.',
      harbour: 'Bo ved Kongens Nytorv eller Marmorkirken for at gå til Nyhavn, Frederiksstaden og havnen.',
      oldTown: 'Vælg Rådhuspladsen, hvis Tivoli er i fokus, eller Gammel Strand, hvis du vil bruge mere tid på Slotsholmen.',
      water: 'Bo ved Christianshavn for ture langs kanalerne. Fra Kongens Nytorv kan du også tage metroen over havnen.',
    },
    startAt: (station) => `Begynd ved ${station}. Åbn kortet, og følg gangruten til indgangen.`,
    pairWith: (place) => `Fortsæt til ${place}, hvis du har tid til en længere tur.`,
  },
};

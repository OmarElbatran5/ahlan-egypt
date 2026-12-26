'use client';

import Link from 'next/link';
import { TOURS, FALLBACK_IMAGE } from '../../lib/tours';
import { useLanguage } from '../../context/LanguageContext';
import { LocalizedDict, pickText, resolveLangCode } from '../../lib/i18n';
import { Star, MapPin, Clock, ArrowRight } from 'lucide-react';

function AnkhIcon() {
  return (
    <svg
      viewBox="0 0 24 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-7 text-[#E5B85C] shrink-0"
      aria-hidden="true"
    >
      <path d="M12 2C8.5 2 6.5 5 6.5 8.5C6.5 12.2 12 16.5 12 16.5C12 16.5 17.5 12.2 17.5 8.5C17.5 5 15.5 2 12 2Z" />
      <line x1="4" y1="17" x2="20" y2="17" />
      <line x1="12" y1="16.5" x2="12" y2="34" />
    </svg>
  );
}

interface GizaTourItem {
  slug: string;
  title: string;
  description: string;
  city: string;
  duration: string;
  rating: number;
  price: number;
  image: string;
}

const MEMPHIS_OLD_CAPITAL_CARD_IMAGE = '/giza/memphis%20old%20capital/img3.jpeg';
const DAHSHUR_COUNTRYSIDE_CARD_IMAGE = '/giza/dahshur%20countryside/img6.jpeg';
const PYRAMIDS_OF_DAHSHUR_CARD_IMAGE = '/giza/pyramids%20of%20dahshur/img1.png';
const SAQQARA_CARD_IMAGE = '/giza/saqqara/saq3.png';

const GIZA_PAGE_COPY: Record<string, LocalizedDict> = {
  governorate: {
    en: 'Giza Governorate',
    es: 'Gobernación de Guiza',
    fr: 'Gouvernorat de Gizeh',
    it: 'Governatorato di Giza',
    de: 'Gouvernement Gizeh',
    pt: 'Província de Gizé',
    ru: 'Мухафаза Гиза',
    'zh-CN': '吉萨省',
    tr: 'Gize Valiliği',
    ar: 'محافظة الجيزة',
  },
  pageTitle: {
    en: "Explore Giza's Timeless Wonders",
    es: 'Explora las maravillas eternas de Guiza',
    fr: 'Explorez les merveilles intemporelles de Gizeh',
    it: 'Esplora le meraviglie senza tempo di Giza',
    de: 'Entdecken Sie die zeitlosen Wunder von Gizeh',
    pt: 'Explore as maravilhas atemporais de Gizé',
    ru: 'Откройте вечные чудеса Гизы',
    'zh-CN': '探索吉萨的永恒奇迹',
    tr: "Gize'nin Zamansız Harikalarını Keşfedin",
    ar: 'استكشف روائع الجيزة الخالدة',
  },
  pageSubtitle: {
    en: "Journey across 5,000 years of history—from the world's newest grand museum and ancient royal pyramid fields to peaceful palm-lined countryside.",
    es: 'Recorre 5,000 años de historia: desde el gran museo más nuevo del mundo y antiguos campos de pirámides reales hasta tranquilos paisajes rurales de palmeras.',
    fr: 'Traversez 5 000 ans d’histoire : du plus récent grand musée du monde et des champs de pyramides royales jusqu’aux paisibles palmeraies.',
    it: 'Viaggia attraverso 5.000 anni di storia: dal nuovo grande museo e dalle antiche piramidi reali fino alle tranquille campagne tra le palme.',
    de: 'Reisen Sie durch 5.000 Jahre Geschichte – vom neuesten Großmuseum und königlichen Pyramidenfeldern bis zu ruhigen Palmenlandschaften.',
    pt: 'Viaje por 5.000 anos de história: do mais novo grande museu do mundo e campos de pirâmides reais até paisagens tranquilas de palmeiras.',
    ru: 'Путешествие сквозь 5000 лет истории — от новейшего гранд-музея и древних пирамид до тихих пальмовых рощ.',
    'zh-CN': '穿越五千年历史——从世界最新的大博物馆与古老王室金字塔群，到宁静雅致的棕榈田园风光。',
    tr: '5.000 yıllık tarihte yolculuk yapın; dünyanın en yeni büyük müzesi ve antik kraliyet piramitlerinden huzurlu hurmalıklara.',
    ar: 'رحلة عبر 5,000 عام من التاريخ؛ من المتحف الكبير وحقول الأهرامات الملكية العريقة إلى هدوء الريف المصري وأشجار النخيل.',
  },
  perPerson: {
    en: '/ person',
    es: '/ persona',
    fr: '/ personne',
    it: '/ persona',
    de: '/ Person',
    pt: '/ pessoa',
    ru: '/ чел.',
    'zh-CN': '/ 人',
    tr: '/ kişi',
    ar: '/ للفرد',
  },
  moreDetails: {
    en: 'More Details',
    es: 'Más detalles',
    fr: 'Plus de détails',
    it: 'Più dettagli',
    de: 'Mehr Details',
    pt: 'Mais detalhes',
    ru: 'Подробнее',
    'zh-CN': '查看详情',
    tr: 'Daha Fazla Detay',
    ar: 'المزيد من التفاصيل',
  },
};

const CITY_DICT: Record<string, LocalizedDict> = {
  Giza: {
    en: 'Giza',
    es: 'Guiza',
    fr: 'Gizeh',
    it: 'Giza',
    de: 'Gizeh',
    pt: 'Gizé',
    ru: 'Гиза',
    'zh-CN': '吉萨',
    tr: 'Gize',
    ar: 'الجيزة',
  },
  Cairo: {
    en: 'Cairo',
    es: 'El Cairo',
    fr: 'Le Caire',
    it: 'Il Cairo',
    de: 'Kairo',
    pt: 'Cairo',
    ru: 'Каир',
    'zh-CN': '开罗',
    tr: 'Kahire',
    ar: 'القاهرة',
  },
};

const DURATION_DICT: Record<string, LocalizedDict> = {
  'Half Day': {
    en: 'Half Day',
    es: 'Medio día',
    fr: 'Demi-journée',
    it: 'Mezza giornata',
    de: 'Halber Tag',
    pt: 'Meio dia',
    ru: 'Полдня',
    'zh-CN': '半天',
    tr: 'Yarım Gün',
    ar: 'نصف يوم',
  },
  'Full Day': {
    en: 'Full Day',
    es: 'Día completo',
    fr: 'Journée complète',
    it: 'Giornata intera',
    de: 'Ganzer Tag',
    pt: 'Dia inteiro',
    ru: 'Весь день',
    'zh-CN': '全天',
    tr: 'Tam Gün',
    ar: 'يوم كامل',
  },
  Evening: {
    en: 'Evening',
    es: 'Noche',
    fr: 'Soirée',
    it: 'Sera',
    de: 'Abend',
    pt: 'Noite',
    ru: 'Вечер',
    'zh-CN': '夜间',
    tr: 'Akşam',
    ar: 'مسائي',
  },
};

const GIZA_TOUR_LOCALIZED: Record<
  string,
  { title: LocalizedDict; description: LocalizedDict }
> = {
  'pyramids-of-giza': {
    title: {
      en: 'Pyramids of Giza',
      es: 'Pirámides de Guiza',
      fr: 'Pyramides de Gizeh',
      it: 'Piramidi di Giza',
      de: 'Pyramiden von Gizeh',
      pt: 'Pirâmides de Gizé',
      ru: 'Пирамиды Гизы',
      'zh-CN': '吉萨金字塔群',
      tr: 'Gize Piramitleri',
      ar: 'أهرامات الجيزة',
    },
    description: {
      en: 'Explore the Great Pyramids of Cheops, Khafre, and Menkaure along with the Great Sphinx.',
      es: 'Explora las Grandes Pirámides de Keops, Kefrén y Micerinos junto con la Gran Esfinge.',
      fr: 'Explorez les Grandes Pyramides de Khéops, Khéphren et Mykérinos ainsi que le Grand Sphinx.',
      it: 'Esplora le Grandi Piramidi di Cheope, Chefren e Micerino insieme alla Grande Sfinge.',
      de: 'Erkunden Sie die Großen Pyramiden von Cheops, Chephren und Mykerinos sowie die Große Sphinx.',
      pt: 'Explore as Grandes Pirâmides de Quéops, Quéfren e Miquerinos junto com a Grande Esfinge.',
      ru: 'Исследуйте Великие пирамиды Хеопса, Хефрена и Микерина, а также Большого Сфинкса.',
      'zh-CN': '探索胡夫、卡夫拉和门卡拉大金字塔以及狮身人面像。',
      tr: 'Keops, Kefren ve Mikerinos Piramitleri ile Büyük Sfenks’i keşfedin.',
      ar: 'استكشف أهرامات خوفو وخفرع ومنقرع العظيمة مع تمثال أبو الهول.',
    },
  },
  'grand-egyptian-museum': {
    title: {
      en: 'Grand Egyptian Museum',
      es: 'Gran Museo Egipcio',
      fr: 'Grand Musée Égyptien',
      it: 'Grande Museo Egizio',
      de: 'Großes Ägyptisches Museum',
      pt: 'Grande Museu Egípcio',
      ru: 'Большой Египетский музей',
      'zh-CN': '大埃及博物馆',
      tr: 'Büyük Mısır Müzesi',
      ar: 'المتحف المصري الكبير',
    },
    description: {
      en: 'Discover thousands of ancient Egyptian artifacts, royal galleries, and monumental treasures.',
      es: 'Descubre miles de artefactos del antiguo Egipto, galerías reales y tesoros monumentales.',
      fr: 'Découvrez des milliers d’objets de l’Égypte antique, des galeries royales et des trésors monumentaux.',
      it: 'Scopri migliaia di reperti dell’antico Egitto, gallerie reali e tesori monumentali.',
      de: 'Entdecken Sie Tausende altägyptische Artefakte, königliche Galerien und monumentale Schätze.',
      pt: 'Descubra milhares de artefatos do antigo Egito, galerias reais e tesouros monumentais.',
      ru: 'Откройте для себя тысячи древнеегипетских артефактов, царские залы и монументальные сокровища.',
      'zh-CN': '发掘数千件古埃及文物、王室展厅与传世珍宝。',
      tr: 'Binlerce antik Mısır eserini, kraliyet galerilerini ve anıtsal hazineleri keşfedin.',
      ar: 'اكتشف آلاف القطع الأثرية المصرية القديمة والقاعات الملكية والكنوز الضخمة.',
    },
  },
  'saqqara-step-pyramids': {
    title: {
      en: 'Saqqara Step Pyramids',
      es: 'Pirámide escalonada de Saqqara',
      fr: 'Pyramide à degrés de Saqqarah',
      it: 'Piramide a gradoni di Saqqara',
      de: 'Stufenpyramide von Sakkara',
      pt: 'Pirâmide de Degraus de Sacará',
      ru: 'Ступенчатая пирамида Джосера в Саккаре',
      'zh-CN': '萨卡拉阶梯金字塔',
      tr: 'Sakkara Basamaklı Piramitleri',
      ar: 'هرم سقارة المدرج',
    },
    description: {
      en: "Visit Djoser's iconic Step Pyramid at Saqqara—the earliest colossal stone building in Egypt.",
      es: 'Visita la icónica Pirámide Escalonada de Zoser en Saqqara, el edificio de piedra monumental más antiguo de Egipto.',
      fr: 'Visitez la célèbre pyramide à degrés de Djéser à Saqqarah, le plus ancien édifice monumental en pierre d’Égypte.',
      it: 'Visita l’iconica Piramide a gradoni di Djoser a Saqqara, il più antico edificio monumentale in pietra d’Egitto.',
      de: 'Besuchen Sie die berühmte Stufenpyramide des Djoser in Sakkara – den ältesten monumentalen Steinbau Ägyptens.',
      pt: 'Visite a icônica Pirâmide de Degraus de Djoser em Sacará, a construção monumental em pedra mais antiga do Egito.',
      ru: 'Посетите знаменитую ступенчатую пирамиду Джосера в Саккаре — древнейшее монументальное каменное сооружение Египта.',
      'zh-CN': '探访萨卡拉标志性的左塞尔阶梯金字塔——埃及最早的巨型石造建筑。',
      tr: 'Mısır’daki en eski anıtsal taş yapı olan Sakkara’daki Zoser Basamaklı Piramidi’ni ziyaret edin.',
      ar: 'زر هرم زوسر المدرج الشهير في سقارة، أقدم بناء حجري ضخم في تاريخ مصر.',
    },
  },
  'memphis-old-capital': {
    title: {
      en: 'Memphis Old Capital',
      es: 'Antigua capital de Menfis',
      fr: 'Ancienne capitale de Memphis',
      it: 'Antica capitale di Menfi',
      de: 'Alte Hauptstadt Memphis',
      pt: 'Antiga capital de Mênfis',
      ru: 'Древняя столица Мемфис',
      'zh-CN': '孟菲斯古都',
      tr: 'Eski Başkent Memfis',
      ar: 'منف العاصمة القديمة',
    },
    description: {
      en: 'Step into the ancient capital of Old Kingdom Egypt, featuring the open-air museum and colossal statue of Ramesses II.',
      es: 'Adéntrate en la antigua capital del Imperio Antiguo de Egipto, con su museo al aire libre y la estatua colosal de Ramsés II.',
      fr: 'Découvrez l’ancienne capitale de l’Ancien Empire d’Égypte, son musée en plein air et la statue colossale de Ramsès II.',
      it: 'Scopri l’antica capitale dell’Antico Regno d’Egitto, con il museo all’aperto e la statua colossale di Ramses II.',
      de: 'Entdecken Sie die alte Hauptstadt des Alten Reiches in Ägypten mit ihrem Freilichtmuseum und der Kolossalstatue Ramses II.',
      pt: 'Conheça a antiga capital do Império Antigo do Egito, com seu museu a céu aberto e a estátua colossal de Ramsés II.',
      ru: 'Посетите древнюю столицу Древнего царства Египта с музеем под открытым небом и колоссальной статуей Рамзеса II.',
      'zh-CN': '走进古埃及古王国时期的古都，探访露天博物馆与拉美西斯二世巨像。',
      tr: 'Açık hava müzesi ve II. Ramses’in devasa heykeliyle Eski Krallık Mısır’ının antik başkentini gezin.',
      ar: 'تعرّف على عاصمة الدولة القديمة في مصر، بما تضمه من متحف مفتوح وتمثال رمسيس الثاني الضخم.',
    },
  },
  'dahshur-countryside': {
    title: {
      en: 'Dahshur Countryside',
      es: 'Campiña de Dahshur',
      fr: 'Campagne de Dahchour',
      it: 'Campagna di Dahshur',
      de: 'Ländliches Dahschur',
      pt: 'Zona rural de Dahshur',
      ru: 'Окрестности Дахшура',
      'zh-CN': '代赫舒尔田园',
      tr: 'Dahşur Kırsalı',
      ar: 'ريف دهشور',
    },
    description: {
      en: 'Experience authentic Egyptian village life, lush palm groves, and tranquil rural landscapes bordering the desert edge.',
      es: 'Vive la auténtica vida de pueblo egipcio, frondosos palmerales y paisajes rurales tranquilos junto al desierto.',
      fr: 'Découvrez la vie authentique des villages égyptiens, des palmeraies verdoyantes et des paysages paisibles aux portes du désert.',
      it: 'Vivi l’autentica vita di villaggio egiziano, rigogliosi palmeti e tranquilli paesaggi rurali ai margini del deserto.',
      de: 'Erleben Sie authentisches Dorfleben in Ägypten, üppige Palmenhaine und ruhige Landschaften am Wüstenrand.',
      pt: 'Viva a autêntica vida de vila egípcia, palmeirais verdejantes e paisagens rurais tranquilas à beira do deserto.',
      ru: 'Познакомьтесь с укладом египетских деревень, пальмовыми рощами и спокойными пейзажами у края пустыни.',
      'zh-CN': '体验地道的埃及乡村生活、茂密的棕榈树林以及沙漠边缘的宁静田园风光。',
      tr: 'Çöl kenarındaki yemyeşil hurmalıkları, sakin kırsal manzaraları ve otantik Mısır köy yaşamını deneyimleyin.',
      ar: 'عِش أجواء الريف المصري الأصيل وبساتين النخيل الوارفة والمناظر الهادئة على حافة الصحراء.',
    },
  },
  'pyramids-of-dahshur': {
    title: {
      en: 'Pyramids of Dahshur',
      es: 'Pirámides de Dahshur',
      fr: 'Pyramides de Dahchour',
      it: 'Piramidi di Dahshur',
      de: 'Pyramiden von Dahschur',
      pt: 'Pirâmides de Dahshur',
      ru: 'Пирамиды Дахшура',
      'zh-CN': '代赫舒尔金字塔群',
      tr: 'Dahşur Piramitleri',
      ar: 'أهرامات دهشور',
    },
    description: {
      en: "Explore King Sneferu's architectural masterpieces—the uniquely angled Bent Pyramid and the historic Red Pyramid.",
      es: 'Explora las obras maestras arquitectónicas del rey Seneferu: la Pirámide Acodada y la histórica Pirámide Roja.',
      fr: 'Explorez les chefs-d’œuvre du roi Snéfrou : la pyramide rhomboïdale et l’historique pyramide rouge.',
      it: 'Esplora i capolavori architettonici del re Snefru: la Piramide Romboidale e la storica Piramide Rossa.',
      de: 'Entdecken Sie König Snofru’s Meisterwerke – die Knickpyramide mit besonderem Winkel und die historische Rote Pyramide.',
      pt: 'Explore as obras-primas do rei Snofru: a Pirâmide Romboidal e a histórica Pirâmide Vermelha.',
      ru: 'Изучите шедевры царя Снофру — ломаную пирамиду с особым наклоном и историческую Красную пирамиду.',
      'zh-CN': '探访斯涅弗鲁法老的建筑杰作——角度独特的弯曲金字塔与历史悠久的红色金字塔。',
      tr: 'Kral Sneferu’nun mimari şaheserleri olan Eğik Piramit ve tarihi Kızıl Piramit’i keşfedin.',
      ar: 'استكشف روائع الملك سنفرو المعمارية: الهرم المنحني بزاويته الفريدة والهرم الأحمر التاريخي.',
    },
  },
};

const EXTRA_GIZA_TOURS: GizaTourItem[] = [
  {
    slug: 'memphis-old-capital',
    title: 'Memphis Old Capital',
    description:
      'Step into the ancient capital of Old Kingdom Egypt, featuring the open-air museum and colossal statue of Ramesses II.',
    city: 'Giza',
    duration: 'Half Day',
    rating: 4.9,
    price: 55,
    image: MEMPHIS_OLD_CAPITAL_CARD_IMAGE,
  },
  {
    slug: 'dahshur-countryside',
    title: 'Dahshur Countryside',
    description:
      'Experience authentic Egyptian village life, lush palm groves, and tranquil rural landscapes bordering the desert edge.',
    city: 'Giza',
    duration: 'Half Day',
    rating: 4.8,
    price: 45,
    image: DAHSHUR_COUNTRYSIDE_CARD_IMAGE,
  },
  {
    slug: 'pyramids-of-dahshur',
    title: 'Pyramids of Dahshur',
    description:
      "Explore King Sneferu's architectural masterpieces—the uniquely angled Bent Pyramid and the historic Red Pyramid.",
    city: 'Giza',
    duration: 'Half Day',
    rating: 4.9,
    price: 55,
    image: PYRAMIDS_OF_DAHSHUR_CARD_IMAGE,
  },
];

const getTourImage = (slug: string, fallbackImage: string) => {
  if (slug === 'memphis-old-capital') {
    return MEMPHIS_OLD_CAPITAL_CARD_IMAGE;
  }
  if (slug === 'dahshur-countryside') {
    return DAHSHUR_COUNTRYSIDE_CARD_IMAGE;
  }
  if (slug === 'pyramids-of-dahshur') {
    return PYRAMIDS_OF_DAHSHUR_CARD_IMAGE;
  }
  if (slug === 'saqqara-step-pyramids') {
    return SAQQARA_CARD_IMAGE;
  }
  return fallbackImage || FALLBACK_IMAGE;
};

export default function GizaPage() {
  const { t, language } = useLanguage();
  const langCode = resolveLangCode(language.id);
  const isRtl = language.dir === 'rtl';

  const tx = (key: string) =>
    pickText(GIZA_PAGE_COPY[key] || { en: key }, language.id);

  const getPerPerson = () => {
    const fromCtx = t('perPerson');
    if (fromCtx && fromCtx !== 'perPerson') return fromCtx;
    return tx('perPerson');
  };

  const getMoreDetails = () => {
    const fromCtx = t('moreDetails');
    if (fromCtx && fromCtx !== 'moreDetails') return fromCtx;
    return tx('moreDetails');
  };

  const getLocalizedTourTitle = (slug: string, fallback: string) => {
    const entry = GIZA_TOUR_LOCALIZED[slug];
    return entry ? pickText(entry.title, language.id) : fallback;
  };

  const getLocalizedTourDesc = (slug: string, fallback: string) => {
    const entry = GIZA_TOUR_LOCALIZED[slug];
    return entry ? pickText(entry.description, language.id) : fallback;
  };

  const getLocalizedCity = (city: string) => {
    const entry = CITY_DICT[city];
    return entry ? pickText(entry, language.id) : city;
  };

  const getLocalizedDuration = (duration: string) => {
    const entry = DURATION_DICT[duration];
    return entry ? pickText(entry, language.id) : duration;
  };

  const matchedTours: GizaTourItem[] = TOURS.filter(
    (tour) =>
      tour.city.toLowerCase() === 'giza' ||
      tour.slug.toLowerCase().includes('giza') ||
      tour.slug.toLowerCase().includes('saqqara') ||
      tour.slug.toLowerCase().includes('memphis')
  ).map((tour) => ({
    slug: tour.slug,
    title: tour.title,
    description: tour.description,
    city: tour.city,
    duration: tour.duration,
    rating: tour.rating,
    price: tour.price,
    image: getTourImage(tour.slug, tour.image),
  }));

  const gizaTours: GizaTourItem[] = [...matchedTours];
  for (const extra of EXTRA_GIZA_TOURS) {
    if (!gizaTours.some((item) => item.slug === extra.slug)) {
      gizaTours.push({
        ...extra,
        image: getTourImage(extra.slug, extra.image),
      });
    }
  }

  return (
    <div
      dir={language.dir}
      data-lang={langCode}
      className="relative flex-1 bg-[#120d08] text-white overflow-x-clip flex flex-col justify-between"
    >
      {/* Temple Wallpaper with Light Shadow Overlay */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#120d08]/55 via-[#18110a]/50 to-[#120d08]/75 pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1">
        <header className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 sm:w-20 bg-[#D99B26]/70" />
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#E5B85C] uppercase">
              <AnkhIcon />
              <span>{tx('governorate')}</span>
            </div>
            <span className="h-[1px] w-12 sm:w-20 bg-[#D99B26]/70" />
          </div>

          <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-bold tracking-wide text-[#F5D076] drop-shadow">
            {tx('pageTitle')}
          </h1>

          <p className="mt-3 text-sm sm:text-base text-amber-100/80 leading-relaxed">
            {tx('pageSubtitle')}
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gizaTours.map((tour) => {
            const title = getLocalizedTourTitle(tour.slug, tour.title);
            const description = getLocalizedTourDesc(
              tour.slug,
              tour.description
            );
            const cityLabel = getLocalizedCity(tour.city);
            const durationLabel = getLocalizedDuration(tour.duration);

            return (
              <Link
                key={tour.slug}
                href={`/tours/${tour.slug}`}
                className="relative z-20 touch-manipulation group rounded-2xl overflow-hidden border border-[#D99B26]/35 bg-[#1b140d]/90 shadow-[0_12px_35px_rgba(0,0,0,0.65)] hover:border-[#F5D076] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={tour.image}
                    alt={title}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18110b] via-[#18110b]/25 to-transparent pointer-events-none" />

                  <div
                    className={`absolute top-3 ${
                      isRtl ? 'left-3' : 'right-3'
                    } bg-black/70 backdrop-blur-sm border border-[#D99B26]/40 px-2.5 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-[#F5D076] pointer-events-none`}
                  >
                    <Star className="w-3.5 h-3.5 fill-[#F5D076] text-[#F5D076]" />
                    <span>{tour.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="p-5 pt-2 flex-1 flex flex-col justify-between bg-gradient-to-b from-[#18110b] to-[#120c07]">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-amber-50 group-hover:text-[#F5D076] transition">
                      {title}
                    </h2>

                    <p className="text-xs text-amber-100/75 mt-1.5 line-clamp-2 leading-relaxed">
                      {description}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-amber-100/75 mt-3">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#D99B26]" />
                        {cityLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#D99B26]" />
                        {durationLabel}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#D99B26]/20 flex items-center justify-between gap-2">
                    <div>
                      <span className="font-serif text-2xl font-extrabold text-[#F5D076]">
                        ${tour.price}
                      </span>
                      <span className="text-xs text-amber-100/70 mx-1">
                        {getPerPerson()}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-br from-[#F5D076] to-[#C88A1E] text-slate-950 text-xs font-bold shadow-md group-hover:from-[#ffe08a] group-hover:to-[#e3a52b] group-hover:scale-105 transition shrink-0">
                      <span>{getMoreDetails()}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 stroke-[2.5] transition-transform ${
                          isRtl
                            ? 'rotate-180 group-hover:-translate-x-0.5'
                            : 'group-hover:translate-x-0.5'
                        }`}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </section>
      </div>
    </div>
  );
}
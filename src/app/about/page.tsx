"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Compass,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { LocalizedDict, pickText, resolveLangCode } from "../../lib/i18n";

const ABOUT_TEXT: Record<string, LocalizedDict> = {
  eyebrow: {
    en: "Our Heritage & Story",
    es: "Nuestra historia y legado",
    fr: "Notre histoire et héritage",
    it: "La nostra storia e tradizione",
    de: "Unsere Geschichte & Tradition",
    pt: "Nossa história e legado",
    ru: "Наша история и наследие",
    "zh-CN": "我们的故事与传承",
    tr: "Hikayemiz ve Mirasımız",
    ar: "تراثنا وقصتنا",
  },
  heroTitlePrefix: {
    en: "Welcome to ",
    es: "Bienvenidos a ",
    fr: "Bienvenue chez ",
    it: "Benvenuti in ",
    de: "Willkommen bei ",
    pt: "Bem-vindo à ",
    ru: "Добро пожаловать в ",
    "zh-CN": "欢迎来到 ",
    tr: "Hoş Geldiniz: ",
    ar: "مرحباً بكم في ",
  },
  heroSubtitle: {
    en: "Founded in Egypt by passionate Egyptologists and local hospitality specialists, AhlanEgypt crafts authentic, seamless, and unforgettable journeys across the land of the Pharaohs.",
    es: "Fundada en Egipto por egiptólogos apasionados y especialistas locales en hospitalidad, AhlanEgypt crea viajes auténticos e inolvidables por la tierra de los faraones.",
    fr: "Fondée en Égypte par des égyptologues passionnés et des experts locaux de l'hospitalité, AhlanEgypt conçoit des voyages authentiques et inoubliables au pays des Pharaons.",
    it: "Fondata in Egitto da appassionati egittologi ed esperti locali dell'ospitalità, AhlanEgypt crea viaggi autentici e indimenticabili nella terra dei Faraoni.",
    de: "Gegründet in Ägypten von leidenschaftlichen Ägyptologen und lokalen Gastgebern, gestaltet AhlanEgypt authentische und unvergessliche Reisen durch das Land der Pharaonen.",
    pt: "Fundada no Egito por egiptólogos apaixonados e especialistas locais em hospitalidade, a AhlanEgypt cria jornadas autênticas e inesquecíveis pela terra dos Faraós.",
    ru: "Основанная в Египте увлечёнными египтологами и экспертами гостеприимства, компания AhlanEgypt создаёт незабываемые путешествия по земле фараонов.",
    "zh-CN": "AhlanEgypt 由热爱埃及学的专家与本地接待团队在埃及创立，为您打造地道、顺畅而难忘的法老之国探索之旅。",
    tr: "Mısır'da tutkulu Mısırbilimciler ve yerel konukseverlik uzmanları tarafından kurulan AhlanEgypt, Firavunlar diyarında unutulmaz yolculuklar tasarlar.",
    ar: "تأسست أهلاً مصر على يد نخبة من علماء المصريات وخبراء الضيافة المحليين لتصميم رحلات أصيلة وسلسة ولا تُنسى عبر أرض الفراعنة.",
  },
  statTravelers: {
    en: "Happy Travelers",
    es: "Viajeros felices",
    fr: "Voyageurs ravis",
    it: "Viaggiatori soddisfatti",
    de: "Zufriedene Reisende",
    pt: "Viajantes satisfeitos",
    ru: "Довольных туристов",
    "zh-CN": "满意旅客",
    tr: "Mutlu Gezgin",
    ar: "مسافر سعيد",
  },
  statGuides: {
    en: "Licensed Egyptologists",
    es: "Egiptólogos certificados",
    fr: "Égyptologues agréés",
    it: "Egittologi certificati",
    de: "Lizenzierte Ägyptologen",
    pt: "Egiptólogos licenciados",
    ru: "Лицензированных гидов",
    "zh-CN": "持证埃及学导游",
    tr: "Lisanslı Mısırbilimci",
    ar: "مرشد وعالم مصريات معتمد",
  },
  statDestinations: {
    en: "Iconic Destinations",
    es: "Destinos icónicos",
    fr: "Destinations emblématiques",
    it: "Destinazioni iconiche",
    de: "Reiseziele in Ägypten",
    pt: "Destinos icônicos",
    ru: "Знаковых направлений",
    "zh-CN": "经典目的地",
    tr: "İkonik Rota",
    ar: "وجهة سياحية مميزة",
  },
  statSupport: {
    en: "Local Concierge Support",
    es: "Asistencia local",
    fr: "Assistance locale",
    it: "Assistenza locale",
    de: "Lokaler Concierge-Service",
    pt: "Suporte local",
    ru: "Поддержка на месте",
    "zh-CN": "全天候本地礼宾服务",
    tr: "Yerel Destek",
    ar: "دعم ومرافقة محلية",
  },
  storyTitle: {
    en: "Our Story & Mission",
    es: "Nuestra historia y misión",
    fr: "Notre histoire et mission",
    it: "La nostra storia e missione",
    de: "Unsere Geschichte & Mission",
    pt: "Nossa história e missão",
    ru: "Наша история и миссия",
    "zh-CN": "我们的故事与使命",
    tr: "Hikayemiz ve Misyonumuz",
    ar: "قصتنا ورسالتنا",
  },
  storyP1: {
    en: "“Ahlan” means welcome in Arabic—and for us, it is more than a greeting. It is a promise to treat every guest like honored family from the moment you land in Cairo until your final farewell.",
    es: "“Ahlan” significa bienvenido en árabe y, para nosotros, es más que un saludo: es la promesa de tratar a cada viajero como familia desde su llegada a El Cairo.",
    fr: "« Ahlan » signifie bienvenue en arabe — et pour nous, c'est plus qu'une salutation : c'est la promesse d'accueillir chaque voyageur comme un membre de la famille dès son arrivée au Caire.",
    it: "“Ahlan” significa benvenuto in arabo e per noi è più di un saluto: è la promessa di accogliere ogni ospite come uno di famiglia dal primo momento al Cairo.",
    de: "„Ahlan“ bedeutet auf Arabisch Willkommen – für uns ist es das Versprechen, jeden Gast ab der Ankunft in Kairo wie ein geschätztes Familienmitglied zu begleiten.",
    pt: "“Ahlan” significa bem-vindo em árabe — e para nós é a promessa de receber cada visitante como parte da família desde a chegada ao Cairo.",
    ru: "«Ахлан» по-арабски означает «добро пожаловать» — и для нас это обещание окружить каждого гостя искренней заботой с первой минуты в Каире.",
    "zh-CN": "“Ahlan”在阿拉伯语中意为“欢迎”——对我们而言，这不仅是一句问候，更是从您抵达开罗那一刻起如家人般款待您的承诺。",
    tr: "“Ahlan” Arapçada hoş geldiniz demektir — bizim için bu, Kahire'ye adım attığınız andan itibaren her misafiri ailemiz gibi ağırlama sözüdür.",
    ar: "كلمة \"أهلاً\" تعني الترحيب الدافئ، وبالنسبة لنا هي أكثر من مجرد تحية؛ إنها وعد بأن نعامل كل ضيف كفرد من عائلتنا منذ لحظة وصوله إلى القاهرة وحتى وداعه.",
  },
  storyP2: {
    en: "Whether standing before the Great Pyramids of Giza, exploring the Grand Egyptian Museum, sailing the Nile at sunset, or discovering the hidden oases of Fayoum and the Mediterranean charm of Alexandria, we blend deep historical storytelling with modern private comfort.",
    es: "Ya sea frente a las Grandes Pirámides de Guiza, en el Gran Museo Egipcio, navegando por el Nilo al atardecer o explorando Fayún y Alejandría, unimos historia viva y comodidad privada.",
    fr: "Devant les Grandes Pyramides de Gizeh, au Grand Musée Égyptien, sur le Nil au coucher du soleil ou entre le Fayoum et Alexandrie, nous allions récits historiques et confort privé.",
    it: "Davanti alle Grandi Piramidi di Giza, al Grande Museo Egizio, lungo il Nilo al tramonto o tra Fayoum e Alessandria, uniamo racconto storico e comfort privato.",
    de: "Ob vor den Großen Pyramiden von Gizeh, im Großen Ägyptischen Museum, auf dem Nil bei Sonnenuntergang oder in Fayoum und Alexandria – wir verbinden fundierte Geschichte mit privatem Komfort.",
    pt: "Diante das Grandes Pirâmides de Gizé, no Grande Museu Egípcio, navegando pelo Nilo ao pôr do sol ou explorando Fayoum e Alexandria, unimos história e conforto privado.",
    ru: "У Великих пирамид Гизы, в Большом Египетском музее, на закатном круизе по Нилу или в Фаюме и Александрии — мы сочетаем глубокую историю с приватным комфортом.",
    "zh-CN": "无论是仰望吉萨大金字塔、探访大埃及博物馆、日落时分泛舟尼罗河，还是走进法尤姆绿洲与亚历山大港，我们都将深厚历史讲解与私享舒适体验融为一体。",
    tr: "İster Büyük Gize Piramitleri önünde, ister Büyük Mısır Müzesi'nde, gün batımında Nil'de ya da Fayyum ve İskenderiye'de olun; derin tarih anlatımını özel konforla birleştiriyoruz.",
    ar: "سواء كنت تقف أمام أهرامات الجيزة العظيمة، أو تستكشف المتحف المصري الكبير، أو تبحر في النيل وقت الغروب، أو تكتشف واحات الفيوم وسحر الإسكندرية، فإننا نمزج السرد التاريخي العميق بالراحة والخصوصية.",
  },
  valuesTitle: {
    en: "Why Travel With AhlanEgypt",
    es: "Por qué viajar con AhlanEgypt",
    fr: "Pourquoi voyager avec AhlanEgypt",
    it: "Perché viaggiare con AhlanEgypt",
    de: "Warum mit AhlanEgypt reisen",
    pt: "Por que viajar com a AhlanEgypt",
    ru: "Почему выбирают AhlanEgypt",
    "zh-CN": "为什么选择 AhlanEgypt",
    tr: "Neden AhlanEgypt ile Seyahat Etmelisiniz",
    ar: "لماذا تسافر مع أهلاً مصر",
  },
  valuesSubtitle: {
    en: "Every detail is thoughtfully curated so you can focus on wonder",
    es: "Cada detalle está cuidadosamente pensado para que solo disfrutes",
    fr: "Chaque détail est pensé avec soin pour vous laisser profiter pleinement",
    it: "Ogni dettaglio è curato con attenzione per farti vivere la meraviglia",
    de: "Jedes Detail ist sorgfältig geplant, damit Sie staunen und genießen können",
    pt: "Cada detalhe é planejado com cuidado para você aproveitar ao máximo",
    ru: "Мы продумываем каждую деталь, чтобы вы наслаждались путешествием",
    "zh-CN": "精心打磨每一个细节，让您全身心沉浸于奇迹之中",
    tr: "Siz yalnızca keşfetmeye odaklanın diye her ayrıntı özenle planlanır",
    ar: "نهتم بأدق التفاصيل لتستمتع بكل لحظة في رحلتك",
  },
  val1Title: {
    en: "Certified Egyptologist Guides",
    es: "Guías egiptólogos certificados",
    fr: "Guides égyptologues certifiés",
    it: "Guide egittologhe certificate",
    de: "Zertifizierte Ägyptologen",
    pt: "Guias egiptólogos certificados",
    ru: "Сертифицированные гиды-египтологи",
    "zh-CN": "资深持证埃及学导游",
    tr: "Sertifikalı Mısırbilimci Rehberler",
    ar: "مرشدون متخصصون في علم المصريات",
  },
  val1Desc: {
    en: "Gain insider historical context and hidden stories from licensed local scholars fluent in your language.",
    es: "Descubre el contexto histórico y relatos ocultos con expertos locales que hablan tu idioma.",
    fr: "Découvrez les secrets de l'histoire égyptienne avec des spécialistes locaux parlant votre langue.",
    it: "Scopri i segreti della storia egizia con studiosi locali che parlano la tua lingua.",
    de: "Erleben Sie fundierte Geschichte und verborgene Details mit lizenzierten Guides in Ihrer Sprache.",
    pt: "Conheça os segredos da história egípcia com especialistas locais fluentes no seu idioma.",
    ru: "Узнайте тайны древней цивилизации от лицензированных гидов, говорящих на вашем языке.",
    "zh-CN": "由精通您母语的本地持证学者带领，深入解读古埃及文明背后的故事。",
    tr: "Kendi dilinizi akıcı konuşan lisanslı yerel uzmanlardan gizli hikayeleri ve tarihi dinleyin.",
    ar: "اكتشف أسرار الحضارة المصرية وقصصها الخفية مع مرشدين معتمدين يتحدثون لغتك بطلاقة.",
  },
  val2Title: {
    en: "Private Comfort & Safety",
    es: "Comodidad privada y seguridad",
    fr: "Confort privé et sécurité",
    it: "Comfort privato e sicurezza",
    de: "Privater Komfort & Sicherheit",
    pt: "Conforto privado e segurança",
    ru: "Приватный комфорт и безопасность",
    "zh-CN": "私享舒适与安全保障",
    tr: "Özel Konfor ve Güvenlik",
    ar: "راحة وخصوصية وأمان تام",
  },
  val2Desc: {
    en: "Modern air-conditioned private vehicles, vetted drivers, and door-to-door hotel pickups across Egypt.",
    es: "Vehículos privados modernos con aire acondicionado, conductores verificados y recogida en tu hotel.",
    fr: "Véhicules privés climatisés modernes, chauffeurs expérimentés et prise en charge à votre hôtel.",
    it: "Veicoli privati moderni climatizzati, autisti selezionati e transfer diretto dal tuo hotel.",
    de: "Moderne klimatisierte Privatfahrzeuge, geprüfte Fahrer und pünktliche Abholung direkt am Hotel.",
    pt: "Veículos privativos modernos com ar-condicionado, motoristas experientes e traslado do hotel.",
    ru: "Современные кондиционированные автомобили, опытные водители и трансфер от дверей отеля.",
    "zh-CN": "配备现代空调专车、专业司机及酒店门到门接送服务。",
    tr: "Modern klimalı özel araçlar, deneyimli sürücüler ve otelden kapıya transfer hizmeti.",
    ar: "سيارات حديثة مكيفة وسائقون محترفون مع خدمة التوصيل من وإلى الفندق في جميع المدن.",
  },
  val3Title: {
    en: "Authentic Egyptian Hospitality",
    es: "Auténtica hospitalidad egipcia",
    fr: "Authentique hospitalité égyptienne",
    it: "Autentica ospitalità egiziana",
    de: "Echte ägyptische Gastfreundschaft",
    pt: "Autêntica hospitalidade egípcia",
    ru: "Искреннее египетское гостеприимство",
    "zh-CN": "地道热情的埃及待客之道",
    tr: "Gerçek Mısır Misafirperverliği",
    ar: "كرم الضيافة المصرية الأصيلة",
  },
  val3Desc: {
    en: "Transparent pricing with no hidden surprises, flexible itineraries, and warm personal care at every step.",
    es: "Precios transparentes sin sorpresas, itinerarios flexibles y atención cercana en cada etapa.",
    fr: "Tarifs transparents sans frais cachés, itinéraires flexibles et attention personnalisée à chaque étape.",
    it: "Prezzi trasparenti senza sorprese, itinerari flessibili e cura personale in ogni momento.",
    de: "Transparente Preise ohne versteckte Kosten, flexible Routen und persönliche Betreuung.",
    pt: "Preços transparentes sem surpresas, roteiros flexíveis e atenção personalizada em cada etapa.",
    ru: "Прозрачные цены без скрытых доплат, гибкие маршруты и внимательная забота на каждом шаге.",
    "zh-CN": "价格透明无隐形消费，行程灵活定制，全程贴心陪伴。",
    tr: "Gizli ücret olmadan şeffaf fiyatlandırma, esnek rotalar ve her adımda sıcak ilgi.",
    ar: "أسعار واضحة بدون أي تكاليف خفية، وبرامج مرنة تناسب اهتماماتك مع اهتمام شخصي في كل خطوة.",
  },
  ctaTitle: {
    en: "Ready to Experience Egypt With Us?",
    es: "¿Listo para vivir Egipto con nosotros?",
    fr: "Prêt à découvrir l'Égypte avec nous ?",
    it: "Pronto a vivere l'Egitto con noi?",
    de: "Bereit, Ägypten mit uns zu erleben?",
    pt: "Pronto para viver o Egito conosco?",
    ru: "Готовы открыть Египет вместе с нами?",
    "zh-CN": "准备好与我们一起开启埃及之旅了吗？",
    tr: "Mısır'ı Bizimle Keşfetmeye Hazır mısınız?",
    ar: "هل أنت مستعد لاستكشاف مصر معنا؟",
  },
  ctaSubtitle: {
    en: "Browse our signature tours or reach out to tailor your private Egyptian itinerary.",
    es: "Explora nuestros tours destacados o contáctanos para diseñar tu itinerario privado.",
    fr: "Découvrez nos circuits emblématiques ou contactez-nous pour créer votre voyage sur mesure.",
    it: "Esplora i nostri tour o contattaci per creare il tuo itinerario privato in Egitto.",
    de: "Entdecken Sie unsere Touren oder kontaktieren Sie uns für Ihre individuelle Ägypten-Reise.",
    pt: "Explore nossos passeios ou fale conosco para personalizar seu roteiro pelo Egito.",
    ru: "Выберите готовый тур или свяжитесь с нами для составления индивидуального маршрута.",
    "zh-CN": "浏览我们的精选行程，或联系我们为您定制专属埃及之旅。",
    tr: "Öne çıkan turlarımızı inceleyin veya size özel Mısır rotanızı planlamak için bize ulaşın.",
    ar: "تصفح رحلاتنا المميزة أو تواصل معنا لتصميم برنامجك السياحي الخاص في مصر.",
  },
  exploreToursBtn: {
    en: "Explore Tours",
    es: "Explorar tours",
    fr: "Explorer les circuits",
    it: "Esplora i tour",
    de: "Touren entdecken",
    pt: "Explorar passeios",
    ru: "Смотреть туры",
    "zh-CN": "浏览行程",
    tr: "Turları Keşfet",
    ar: "استكشف الرحلات",
  },
  contactUsBtn: {
    en: "Contact Us",
    es: "Contáctanos",
    fr: "Nous contacter",
    it: "Contattaci",
    de: "Kontakt",
    pt: "Fale conosco",
    ru: "Связаться с нами",
    "zh-CN": "联系我们",
    tr: "İletişim",
    ar: "تواصل معنا",
  },
};

function AnkhDividerIcon() {
  return (
    <svg
      viewBox="0 0 24 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-8 text-[#E5B85C] shrink-0"
      aria-hidden="true"
    >
      <path d="M12 2C8.5 2 6.5 5 6.5 8.5C6.5 12.2 12 16.5 12 16.5C12 16.5 17.5 12.2 17.5 8.5C17.5 5 15.5 2 12 2Z" />
      <line x1="4" y1="17" x2="20" y2="17" />
      <line x1="12" y1="16.5" x2="12" y2="34" />
    </svg>
  );
}

export default function AboutPage() {
  const { language } = useLanguage();
  const langCode = resolveLangCode(language.id);
  const isRtl = language.dir === "rtl";

  const tx = (key: string) => pickText(ABOUT_TEXT[key] || { en: key }, language.id);

  const stats = [
    { value: "12,000+", label: tx("statTravelers"), icon: Users },
    { value: "35+", label: tx("statGuides"), icon: Award },
    { value: "15+", label: tx("statDestinations"), icon: Compass },
    { value: "24/7", label: tx("statSupport"), icon: HeartHandshake },
  ];

  const values = [
    {
      icon: Award,
      title: tx("val1Title"),
      desc: tx("val1Desc"),
    },
    {
      icon: ShieldCheck,
      title: tx("val2Title"),
      desc: tx("val2Desc"),
    },
    {
      icon: HeartHandshake,
      title: tx("val3Title"),
      desc: tx("val3Desc"),
    },
  ];

  return (
    <div
      dir={language.dir}
      data-lang={langCode}
      className="relative flex-1 bg-[#120d08] text-white overflow-hidden flex flex-col justify-between"
    >
      <div
        className="fixed inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#120d08]/70 via-[#18110a]/65 to-[#120d08]/85 pointer-events-none" />

      <main className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/45 bg-[#1c140c]/90 px-4 py-1.5 text-xs font-semibold text-[#F5D076] shadow">
            <Sparkles className="w-3.5 h-3.5 text-[#D99B26]" />
            <span>{tx("eyebrow")}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-wide text-amber-50 leading-tight">
            {tx("heroTitlePrefix")}
            <span className="text-white">Ahlan</span>
            <span className="text-[#F5D076]">Egypt</span>
          </h1>

          <p className="text-amber-100/80 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
            {tx("heroSubtitle")}
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl p-5 border border-[#D99B26]/35 bg-gradient-to-b from-[#1e160e]/95 to-[#120c07] shadow-[0_12px_30px_rgba(0,0,0,0.6)] flex flex-col items-center text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-[#D99B26]/15 border border-[#D99B26]/40 text-[#F5D076] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    dir="ltr"
                    className="font-serif text-2xl sm:text-3xl font-extrabold text-[#F5D076]"
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm text-amber-100/80 mt-1">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-[#D99B26]/40 bg-gradient-to-b from-[#1e160e]/95 to-[#130d08]/95 p-6 sm:p-10 shadow-[0_18px_45px_rgba(0,0,0,0.7)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-[#D99B26]/45 shadow-xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&w=1200&q=80"
                  alt="Great Pyramids of Giza"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120d08]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 inset-x-3 flex items-center gap-2 text-xs text-[#F5D076] font-semibold bg-black/65 backdrop-blur-sm border border-[#D99B26]/35 rounded-xl px-3 py-2">
                  <MapPin className="w-4 h-4 text-[#D99B26] shrink-0" />
                  <span>Giza • Cairo • Fayoum • Alexandria • Nile</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <AnkhDividerIcon />
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5D076]">
                  {tx("storyTitle")}
                </h2>
              </div>

              <p className="text-amber-100/85 text-sm sm:text-base leading-relaxed">
                {tx("storyP1")}
              </p>

              <p className="text-amber-100/80 text-sm sm:text-base leading-relaxed">
                {tx("storyP2")}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-10">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 max-w-4xl mx-auto">
              <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D99B26]/80 to-[#D99B26]" />
              <div className="flex items-center gap-2.5">
                <AnkhDividerIcon />
                <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-[#F5D076] drop-shadow">
                  {tx("valuesTitle")}
                </h2>
              </div>
              <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#D99B26]/80 to-[#D99B26]" />
            </div>
            <p className="text-amber-100/80 text-sm md:text-base mt-2">
              {tx("valuesSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl p-6 border border-[#D99B26]/35 bg-gradient-to-b from-[#1c140c]/95 to-[#120c07] shadow-[0_12px_30px_rgba(0,0,0,0.65)] hover:border-[#F5D076]/75 transition space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F5D076]/25 to-[#C88A1E]/20 border border-[#D99B26]/45 text-[#F5D076] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-amber-50">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-100/80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-[#D99B26]/45 bg-gradient-to-r from-[#21170e] via-[#19110a] to-[#21170e] p-8 sm:p-10 text-center space-y-5 shadow-[0_18px_45px_rgba(0,0,0,0.7)]">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5D076]">
            {tx("ctaTitle")}
          </h2>
          <p className="text-amber-100/80 text-sm sm:text-base max-w-2xl mx-auto">
            {tx("ctaSubtitle")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              href="/tours"
              className="relative z-20 touch-manipulation inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#F5D076] to-[#C88A1E] hover:from-[#ffe08a] hover:to-[#e3a52b] text-slate-950 font-bold text-sm px-6 py-3 shadow-[0_8px_24px_rgba(217,155,38,0.35)] transition"
            >
              <span>{tx("exploreToursBtn")}</span>
              <ArrowRight
                className={`w-4 h-4 stroke-[2.5] ${isRtl ? "rotate-180" : ""}`}
              />
            </Link>
            <Link
              href="/contact"
              className="relative z-20 touch-manipulation inline-flex items-center gap-2 rounded-full border border-[#D99B26]/55 bg-[#120d08]/80 hover:border-[#F5D076] text-[#F5D076] font-semibold text-sm px-6 py-3 transition"
            >
              <span>{tx("contactUsBtn")}</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
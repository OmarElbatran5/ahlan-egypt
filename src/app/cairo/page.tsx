"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Clock, Star, ArrowRight, Compass, ArrowLeft } from "lucide-react";
import { FALLBACK_IMAGE } from "../../lib/tours";
import { useLanguage } from "../../context/LanguageContext";
import { LocalizedDict, pickText, resolveLangCode } from "../../lib/i18n";

const CAIRO_WALLPAPER_URL =
  "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1600&q=80";

interface CairoTourCard {
  slug: string;
  rating: number;
  price: number;
  image: string;
  title: LocalizedDict;
  description: LocalizedDict;
  city: LocalizedDict;
  duration: LocalizedDict;
}

const CAIRO_TOURS: CairoTourCard[] = [
  {
    slug: "nile-cruise-night-cairo",
    rating: 4.8,
    price: 55,
    image: "/card%20images/nile/img1.jpeg",
    title: {
      en: "Nile Cruise Night Cairo",
      es: "Crucero nocturno por el Nilo en El Cairo",
      fr: "Croisière nocturne sur le Nil au Caire",
      it: "Crociera notturna sul Nilo al Cairo",
      de: "Nil-Abendkreuzfahrt in Kairo",
      pt: "Cruzeiro noturno pelo Nilo no Cairo",
      ru: "Ночной круиз по Нилу в Каире",
      "zh-CN": "开罗尼罗河夜游船",
      tr: "Kahire Nil Gece Tekne Turu",
      ar: "رحلة نيلية ليلية في القاهرة",
    },
    description: {
      en: "Enjoy an evening sail along the Nile in Cairo with dinner, live entertainment, and illuminated city views from the water.",
      es: "Disfruta de un paseo nocturno por el Nilo en El Cairo con cena, espectáculos en vivo y vistas iluminadas de la ciudad.",
      fr: "Profitez d'une soirée sur le Nil au Caire avec dîner, spectacles en direct et vues illuminées depuis l'eau.",
      it: "Goditi una crociera serale sul Nilo al Cairo con cena, intrattenimento dal vivo e viste illuminate della città.",
      de: "Genießen Sie eine Abendfahrt auf dem Nil in Kairo mit Abendessen, Live-Unterhaltung und beleuchteter Skyline.",
      pt: "Aproveite um passeio noturno pelo Nilo no Cairo com jantar, entretenimento ao vivo e vistas iluminadas da cidade.",
      ru: "Насладитесь вечерним круизом по Нилу в Каире с ужином, живой музыкой и огнями ночного города.",
      "zh-CN": "在开罗享受尼罗河夜游，包含晚餐、现场表演与河畔璀璨夜景。",
      tr: "Akşam yemeği, canlı eğlence ve ışıklı şehir manzarası eşliğinde Kahire'de Nil gecesi turunun tadını çıkarın.",
      ar: "استمتع بجولة مسائية في نهر النيل بالقاهرة مع عشاء وفقرات فنية وإطلالات مضيئة على المدينة.",
    },
    city: {
      en: "Cairo",
      es: "El Cairo",
      fr: "Le Caire",
      it: "Il Cairo",
      de: "Kairo",
      pt: "Cairo",
      ru: "Каир",
      "zh-CN": "开罗",
      tr: "Kahire",
      ar: "القاهرة",
    },
    duration: {
      en: "Evening",
      es: "Noche",
      fr: "Soirée",
      it: "Sera",
      de: "Abend",
      pt: "Noite",
      ru: "Вечер",
      "zh-CN": "夜间",
      tr: "Akşam",
      ar: "مسائي",
    },
  },
  {
    slug: "salah-eldin-citadel-mohamed-ali-mosque",
    rating: 4.9,
    price: 55,
    image: "/cairo/salah_eldin_citadel/card%20wallpaper.png",
    title: {
      en: "Salah El-Din Citadel & Mohamed Ali Mosque",
      es: "Ciudadela de Saladino y Mezquita de Muhammad Alí",
      fr: "Citadelle de Saladin et Mosquée Mohammed Ali",
      it: "Cittadella del Saladino e Moschea di Muhammad Ali",
      de: "Zitadelle von Saladin & Muhammad-Ali-Moschee",
      pt: "Cidadela de Saladino e Mesquita de Muhammad Ali",
      ru: "Цитадель Салах ад-Дина и мечеть Мухаммеда Али",
      "zh-CN": "萨拉丁城堡与穆罕默德·阿里清真寺",
      tr: "Selahaddin Kalesi ve Mehmet Ali Paşa Camii",
      ar: "قلعة صلاح الدين ومسجد محمد علي",
    },
    description: {
      en: "Tour the medieval hilltop fortress and the iconic alabaster Ottoman mosque overlooking Cairo.",
      es: "Recorre la fortaleza medieval en la colina y la emblemática mezquita otomana de alabastro sobre El Cairo.",
      fr: "Visitez la forteresse médiévale et l'emblématique mosquée ottomane en albâtre surplombant Le Caire.",
      it: "Visita la fortezza medievale e l'iconica moschea ottomana in alabastro che domina Il Cairo.",
      de: "Erkunden Sie die mittelalterliche Festung und die berühmte Alabaster-Moschee über Kairo.",
      pt: "Conheça a fortaleza medieval e a icônica mesquita otomana de alabastro com vista para o Cairo.",
      ru: "Осмотрите средневековую крепость и знаменитую алебастровую мечеть с видом на Каир.",
      "zh-CN": "探访俯瞰开罗的中世纪山顶城堡与标志性雪花石膏奥斯曼清真寺。",
      tr: "Kahire'ye bakan ortaçağ kalesini ve ikonik kaymaktaşı Osmanlı camiini gezin.",
      ar: "تجوّل في القلعة التاريخية ومسجد محمد علي المرمر المطل على القاهرة.",
    },
    city: {
      en: "Cairo",
      es: "El Cairo",
      fr: "Le Caire",
      it: "Il Cairo",
      de: "Kairo",
      pt: "Cairo",
      ru: "Каир",
      "zh-CN": "开罗",
      tr: "Kahire",
      ar: "القاهرة",
    },
    duration: {
      en: "Half Day",
      es: "Medio día",
      fr: "Demi-journée",
      it: "Mezza giornata",
      de: "Halber Tag",
      pt: "Meio dia",
      ru: "Полдня",
      "zh-CN": "半天",
      tr: "Yarım Gün",
      ar: "نصف يوم",
    },
  },
  {
    slug: "national-civilization-museum",
    rating: 4.9,
    price: 60,
    image: "/cairo/national%20museum%20of%20egyptian%20civilization/img1.png",
    title: {
      en: "National Museum of Egyptian Civilization",
      es: "Museo Nacional de la Civilización Egipcia",
      fr: "Musée national de la civilisation égyptienne",
      it: "Museo nazionale della civiltà egizia",
      de: "Nationalmuseum der ägyptischen Zivilisation",
      pt: "Museu Nacional da Civilização Egípcia",
      ru: "Национальный музей египетской цивилизации",
      "zh-CN": "埃及文明国家博物馆",
      tr: "Mısır Uygarlığı Ulusal Müzesi",
      ar: "المتحف القومي للحضارة المصرية",
    },
    description: {
      en: "Trace Egypt's story from prehistory to modern times, including the Royal Mummies Hall.",
      es: "Recorre la historia de Egipto desde la prehistoria hasta hoy, incluida la Sala de las Momias Reales.",
      fr: "Suivez l'histoire de l'Égypte de la préhistoire à nos jours, avec la salle des momies royales.",
      it: "Segui la storia dell'Egitto dalla preistoria a oggi, inclusa la Sala delle Mummie Reali.",
      de: "Verfolgen Sie Ägyptens Geschichte von der Frühzeit bis zur Moderne inklusive Königsmumien-Saal.",
      pt: "Acompanhe a história do Egito da pré-história aos dias atuais, incluindo o Salão das Múmias Reais.",
      ru: "Познакомьтесь с историей Египта от древности до наших дней, включая зал царских мумий.",
      "zh-CN": "从史前到现代纵览埃及文明，包含皇家木乃伊展厅。",
      tr: "Kraliyet Mumyaları Salonu dahil tarihöncesinden günümüze Mısır tarihini keşfedin.",
      ar: "تعرّف على تاريخ مصر من عصور ما قبل التاريخ حتى العصر الحديث وقاعة المومياوات الملكية.",
    },
    city: {
      en: "Cairo",
      es: "El Cairo",
      fr: "Le Caire",
      it: "Il Cairo",
      de: "Kairo",
      pt: "Cairo",
      ru: "Каир",
      "zh-CN": "开罗",
      tr: "Kahire",
      ar: "القاهرة",
    },
    duration: {
      en: "Half Day",
      es: "Medio día",
      fr: "Demi-journée",
      it: "Mezza giornata",
      de: "Halber Tag",
      pt: "Meio dia",
      ru: "Полдня",
      "zh-CN": "半天",
      tr: "Yarım Gün",
      ar: "نصف يوم",
    },
  },
  {
    slug: "religious-complex",
    rating: 4.8,
    price: 45,
    image: "/cairo/religion%20complex/img1.png",
    title: {
      en: "Religious Complex",
      es: "Complejo Religioso",
      fr: "Complexe Religieux",
      it: "Complesso Religioso",
      de: "Religiöser Komplex",
      pt: "Complexo Religioso",
      ru: "Религиозный комплекс",
      "zh-CN": "宗教建筑群",
      tr: "Dinler Kompleksi",
      ar: "مجمع الأديان",
    },
    description: {
      en: "Walk through historic Coptic churches, the Ben Ezra Synagogue, and the Mosque of Amr ibn al-As.",
      es: "Recorre iglesias coptas históricas, la sinagoga Ben Ezra y la mezquita de Amr ibn al-As.",
      fr: "Découvrez les églises coptes historiques, la synagogue Ben Ezra et la mosquée Amr ibn al-As.",
      it: "Visita storiche chiese copte, la sinagoga Ben Ezra e la moschea di Amr ibn al-As.",
      de: "Spazieren Sie durch historische koptische Kirchen, die Ben-Esra-Synagoge und die Amr-ibn-al-As-Moschee.",
      pt: "Passeie por igrejas coptas históricas, a sinagoga Ben Ezra e a mesquita de Amr ibn al-As.",
      ru: "Пройдитесь по историческим коптским церквям, синагоге Бен Эзра и мечети Амра ибн аль-Аса.",
      "zh-CN": "漫步历史悠久的科普特教堂、本埃兹拉犹太教堂与阿慕尔清真寺。",
      tr: "Tarihi Kıpti kiliselerini, Ben Ezra Sinagogu'nu ve Amr bin As Camii'ni gezin.",
      ar: "تجوّل بين الكنائس القبطية التاريخية ومعبد بن عزرا وجامع عمرو بن العاص.",
    },
    city: {
      en: "Cairo",
      es: "El Cairo",
      fr: "Le Caire",
      it: "Il Cairo",
      de: "Kairo",
      pt: "Cairo",
      ru: "Каир",
      "zh-CN": "开罗",
      tr: "Kahire",
      ar: "القاهرة",
    },
    duration: {
      en: "Half Day",
      es: "Medio día",
      fr: "Demi-journée",
      it: "Mezza giornata",
      de: "Halber Tag",
      pt: "Meio dia",
      ru: "Полдня",
      "zh-CN": "半天",
      tr: "Yarım Gün",
      ar: "نصف يوم",
    },
  },
  {
    slug: "cave-church",
    rating: 4.9,
    price: 50,
    image: "/cairo/cave_church/img1.png",
    title: {
      en: "Cave Church",
      es: "Iglesia de la Cueva",
      fr: "Église de la Grotte",
      it: "Chiesa della Grotta",
      de: "Höhlenkirche",
      pt: "Igreja da Caverna",
      ru: "Пещерная церковь",
      "zh-CN": "洞穴教堂",
      tr: "Mağara Kilisesi",
      ar: "كنيسة الكهف",
    },
    description: {
      en: "Visit the Monastery of Saint Simon the Tanner carved into the Mokattam cliffs.",
      es: "Visita el Monasterio de San Simón el Curtidor excavado en los acantilados de Mokattam.",
      fr: "Visitez le monastère de Saint-Simon le Tanneur creusé dans les falaises du Mokattam.",
      it: "Visita il Monastero di San Simone il Conciatore scavato nelle falesie del Mokattam.",
      de: "Besuchen Sie das Kloster des Heiligen Simon in den Felsen des Mokattam-Gebirges.",
      pt: "Visite o Mosteiro de São Simão, o Curtidor, esculpido nos penhascos de Mokattam.",
      ru: "Посетите монастырь Святого Симеона, высеченный в скалах Мокаттам.",
      "zh-CN": "探访开凿于穆卡塔姆悬崖中的圣西蒙修道院洞穴教堂。",
      tr: "Mokattam kayalıklarına oyulmuş Aziz Simon Manastırı'nı ziyaret edin.",
      ar: "زر دير القديس سمعان الخراز المنحوت في جبل المقطم.",
    },
    city: {
      en: "Cairo",
      es: "El Cairo",
      fr: "Le Caire",
      it: "Il Cairo",
      de: "Kairo",
      pt: "Cairo",
      ru: "Каир",
      "zh-CN": "开罗",
      tr: "Kahire",
      ar: "القاهرة",
    },
    duration: {
      en: "Half Day",
      es: "Medio día",
      fr: "Demi-journée",
      it: "Mezza giornata",
      de: "Halber Tag",
      pt: "Meio dia",
      ru: "Полдня",
      "zh-CN": "半天",
      tr: "Yarım Gün",
      ar: "نصف يوم",
    },
  },
  {
    slug: "egyptian-museum-tahrir-square",
    rating: 4.8,
    price: 55,
    image: "/cairo/egyptian_museum_tahrir/img1.png",
    title: {
      en: "Egyptian Museum Tahrir Square",
      es: "Museo Egipcio en la Plaza Tahrir",
      fr: "Musée égyptien de la place Tahrir",
      it: "Museo Egizio di Piazza Tahrir",
      de: "Ägyptisches Museum am Tahrir-Platz",
      pt: "Museu Egípcio na Praça Tahrir",
      ru: "Египетский музей на площади Тахрир",
      "zh-CN": "解放广场埃及博物馆",
      tr: "Tahrir Meydanı Mısır Müzesi",
      ar: "المتحف المصري بميدان التحرير",
    },
    description: {
      en: "Explore classic pharaonic statues, papyri, and funerary art in the heart of downtown Cairo.",
      es: "Explora estatuas faraónicas clásicas, papiros y arte funerario en el centro de El Cairo.",
      fr: "Découvrez statues pharaoniques, papyrus et art funéraire au cœur du centre du Caire.",
      it: "Esplora statue faraoniche, papiri e arte funeraria nel cuore del centro del Cairo.",
      de: "Entdecken Sie pharaonische Statuen, Papyri und Grabkunst im Herzen Kairos.",
      pt: "Explore estátuas faraônicas clássicas, papiros e arte funerária no centro do Cairo.",
      ru: "Изучите фараонские статуи, папирусы и погребальное искусство в центре Каира.",
      "zh-CN": "在开罗市中心欣赏经典法老雕像、纸莎草文献与陪葬艺术。",
      tr: "Kahire merkezindeki firavun heykellerini, papirüsleri ve cenaze sanatını keşfedin.",
      ar: "استكشف التماثيل الفرعونية والبرديات والفنون الجنائزية في قلب وسط القاهرة.",
    },
    city: {
      en: "Cairo",
      es: "El Cairo",
      fr: "Le Caire",
      it: "Il Cairo",
      de: "Kairo",
      pt: "Cairo",
      ru: "Каир",
      "zh-CN": "开罗",
      tr: "Kahire",
      ar: "القاهرة",
    },
    duration: {
      en: "Half Day",
      es: "Medio día",
      fr: "Demi-journée",
      it: "Mezza giornata",
      de: "Halber Tag",
      pt: "Meio dia",
      ru: "Полдня",
      "zh-CN": "半天",
      tr: "Yarım Gün",
      ar: "نصف يوم",
    },
  },
  {
    slug: "khan-el-khalili-old-market",
    rating: 4.9,
    price: 40,
    image: "/cairo/khan_elkhalili/img1.png",
    title: {
      en: "Khan El-Khalili Old Market",
      es: "Mercado Antiguo de Khan El-Khalili",
      fr: "Ancien marché de Khan El-Khalili",
      it: "Antico mercato di Khan El-Khalili",
      de: "Historischer Basar Khan El-Khalili",
      pt: "Mercado Antigo de Khan El-Khalili",
      ru: "Старинный рынок Хан эль-Халили",
      "zh-CN": "哈利利老集市",
      tr: "Han el-Halili Tarihi Çarşısı",
      ar: "سوق خان الخليلي القديم",
    },
    description: {
      en: "Wander lantern-lit alleys, brass workshops, spices, and traditional tea houses in Islamic Cairo.",
      es: "Recorre callejones iluminados con faroles, talleres de latón, especias y cafés tradicionales.",
      fr: "Flânez dans les ruelles éclairées aux lanternes, ateliers de cuivre, épices et cafés historiques.",
      it: "Passeggia tra vicoli illuminati da lanterne, botteghe in ottone, spezie e caffè storici.",
      de: "Schlendern Sie durch laternengesäumte Gassen, Werkstätten, Gewürze und traditionelle Cafés.",
      pt: "Passeie por becos iluminados por lanternas, oficinas de latão, especiarias e cafés tradicionais.",
      ru: "Прогуляйтесь по улочкам с фонарями, лавкам со специями и традиционным кофейням.",
      "zh-CN": "漫步灯笼映照的古巷、黄铜作坊、香料摊位与传统茶馆。",
      tr: "Fener aydınlatmalı sokakları, bakır atölyelerini, baharatçıları ve çayevlerini gezin.",
      ar: "تجوّل في الأزقة المضاءة بالفوانيس وورش النحاس والتوابل والمقاهي التراثية.",
    },
    city: {
      en: "Cairo",
      es: "El Cairo",
      fr: "Le Caire",
      it: "Il Cairo",
      de: "Kairo",
      pt: "Cairo",
      ru: "Каир",
      "zh-CN": "开罗",
      tr: "Kahire",
      ar: "القاهرة",
    },
    duration: {
      en: "Evening",
      es: "Noche",
      fr: "Soirée",
      it: "Sera",
      de: "Abend",
      pt: "Noite",
      ru: "Вечер",
      "zh-CN": "夜间",
      tr: "Akşam",
      ar: "مسائي",
    },
  },
];

const CAIRO_COPY: Record<string, LocalizedDict> = {
  backHome: {
    en: "Back to Home",
    es: "Volver al inicio",
    fr: "Retour à l'accueil",
    it: "Torna alla home",
    de: "Zurück zur Startseite",
    pt: "Voltar ao início",
    ru: "На главную",
    "zh-CN": "返回首页",
    tr: "Ana Sayfaya Dön",
    ar: "العودة إلى الرئيسية",
  },
  eyebrow: {
    en: "CAIRO GOVERNORATE",
    es: "GOBERNACIÓN DE EL CAIRO",
    fr: "GOUVERNORAT DU CAIRE",
    it: "GOVERNATORATO DEL CAIRO",
    de: "GOUVERNEMENT KAIRO",
    pt: "PROVÍNCIA DO CAIRO",
    ru: "МУХАФАЗА КАИР",
    "zh-CN": "开罗省",
    tr: "KAHİRE VALİLİĞİ",
    ar: "محافظة القاهرة",
  },
  heading: {
    en: "Explore Cairo's Timeless Wonders",
    es: "Explora las maravillas eternas de El Cairo",
    fr: "Explorez les merveilles intemporelles du Caire",
    it: "Esplora le meraviglie senza tempo del Cairo",
    de: "Entdecken Sie Kairos zeitlose Wunder",
    pt: "Explore as maravilhas atemporais do Cairo",
    ru: "Откройте для себя вечные чудеса Каира",
    "zh-CN": "探索开罗的永恒奇观",
    tr: "Kahire'nin Zamansız Harikalarını Keşfedin",
    ar: "استكشف روائع القاهرة الخالدة",
  },
  subtitle: {
    en: "Journey across centuries of living heritage—from royal citadels and cliff-carved sanctuaries to historic bazaars.",
    es: "Viaja a través de siglos de patrimonio vivo: desde ciudadelas reales y santuarios en la roca hasta bazares históricos.",
    fr: "Traversez des siècles de patrimoine vivant : citadelles royales, sanctuaires rupestres et bazars historiques.",
    it: "Un viaggio tra secoli di patrimonio vivo: cittadelle reali, santuari nella roccia e bazar storici.",
    de: "Reisen Sie durch Jahrhunderte lebendigen Erbes – von Zitadellen und Felsheiligtümern bis zu historischen Basaren.",
    pt: "Viaje por séculos de patrimônio vivo: cidadelas reais, santuários na rocha e bazares históricos.",
    ru: "Путешествие сквозь века живого наследия — от цитаделей и скальных святынь до старинных базаров.",
    "zh-CN": "穿越数百年鲜活遗产——从皇家城堡、岩壁圣殿到历史集市。",
    tr: "Kraliyet kalelerinden kayalara oyulmuş mabetlere ve tarihi çarşılara uzanan yolculuk.",
    ar: "رحلة عبر قرون من التراث الحي من القلاع والكهوف المنحوتة إلى الأسواق التاريخية.",
  },
  perPerson: {
    en: "/ person",
    es: "/ persona",
    fr: "/ personne",
    it: "/ persona",
    de: "/ Person",
    pt: "/ pessoa",
    ru: "/ чел.",
    "zh-CN": "/ 人",
    tr: "/ kişi",
    ar: "/ للفرد",
  },
  moreDetails: {
    en: "More Details",
    es: "Más detalles",
    fr: "Plus de détails",
    it: "Più dettagli",
    de: "Mehr Details",
    pt: "Mais detalhes",
    ru: "Подробнее",
    "zh-CN": "查看详情",
    tr: "Detaylar",
    ar: "المزيد من التفاصيل",
  },
};

export default function CairoPage() {
  const { language } = useLanguage();
  const langCode = resolveLangCode(language.id);
  const isRtl = language.dir === "rtl";
  const [imgFallbacks, setImgFallbacks] = useState<Record<string, boolean>>({});

  const tx = (key: string) =>
    pickText(CAIRO_COPY[key] || { en: key }, language.id);

  return (
    <div
      dir={language.dir}
      data-lang={langCode}
      className="relative min-h-screen bg-[#120d08] text-amber-50 overflow-x-clip"
    >
      <div
        className="fixed inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: `url('${CAIRO_WALLPAPER_URL}')` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#120d08]/70 via-[#18110a]/65 to-[#120d08]/90 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-amber-100/80 hover:text-[#F5D076] transition"
          >
            <ArrowLeft className={`w-4 h-4 ${isRtl ? "rotate-180" : ""}`} />
            <span>{tx("backHome")}</span>
          </Link>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#D99B26] uppercase">
            <Compass className="w-4 h-4 text-[#F5D076]" />
            <span>{tx("eyebrow")}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            {tx("heading")}
          </h1>
          <p className="text-sm sm:text-base text-amber-100/75 leading-relaxed">
            {tx("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAIRO_TOURS.map((tour) => {
            const title = pickText(tour.title, language.id);
            const description = pickText(tour.description, language.id);
            const city = pickText(tour.city, language.id);
            const duration = pickText(tour.duration, language.id);
            const src = imgFallbacks[tour.slug] ? FALLBACK_IMAGE : tour.image;

            return (
              <Link
                key={tour.slug}
                href={`/tours/${tour.slug}`}
                className="group relative h-[360px] rounded-2xl overflow-hidden border border-[#D99B26]/30 bg-[#18110a] shadow-[0_14px_38px_rgba(0,0,0,0.65)] hover:border-[#F5D076]/75 transition"
              >
                <img
                  src={src}
                  alt={title}
                  onError={() =>
                    setImgFallbacks((prev) => ({ ...prev, [tour.slug]: true }))
                  }
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0905] via-[#140e08]/75 to-black/20" />

                <div className="absolute top-3.5 end-3.5 inline-flex items-center gap-1 rounded-full bg-black/75 border border-[#D99B26]/35 px-2.5 py-1 text-xs font-semibold text-[#F5D076]">
                  <Star className="w-3.5 h-3.5 fill-[#F5D076] text-[#F5D076]" />
                  <span>{tour.rating.toFixed(1)}</span>
                </div>

                <div className="relative z-10 h-full p-5 flex flex-col justify-end space-y-3">
                  <div className="space-y-1.5">
                    <h2 className="font-serif text-xl font-bold text-white group-hover:text-[#F5D076] transition">
                      {title}
                    </h2>
                    <p className="text-xs text-amber-100/75 line-clamp-2 leading-relaxed">
                      {description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-amber-100/75">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D99B26]" />
                      {city}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D99B26]" />
                      {duration}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#D99B26]/20">
                    <div>
                      <span className="font-serif text-xl font-extrabold text-[#F5D076]">
                        ${tour.price}
                      </span>
                      <span className="text-[11px] text-amber-100/65 ms-1">
                        {tx("perPerson")}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F5D076] to-[#C88A1E] px-3.5 py-1.5 text-xs font-bold text-slate-950">
                      <span>{tx("moreDetails")}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  Star,
} from "lucide-react";
import { ALL_TOURS, FALLBACK_IMAGE, TourItem } from "../../lib/tours";
import { useLanguage } from "../../context/LanguageContext";
import { LocalizedDict, pickText, resolveLangCode } from "../../lib/i18n";

const TOURS_WALLPAPER_URL =
  "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1600&q=80";

interface DestinationCard {
  slug: "fayoum" | "alexandria";
  href: "/fayoum" | "/alexandria";
  rating: number;
  price: number;
  image: string;
  tag: LocalizedDict;
  title: LocalizedDict;
  description: LocalizedDict;
  city: LocalizedDict;
  duration: LocalizedDict;
}

const EXTRA_DESTINATION_CARDS: DestinationCard[] = [
  {
    slug: "fayoum",
    href: "/fayoum",
    rating: 4.9,
    price: 65,
    image: "/fayoum/img12.jpeg",
    tag: { en: "Oasis & Lakes", ar: "واحة وبحيرات" },
    title: { en: "Fayoum", ar: "الفيوم" },
    description: {
      en: "Explore Wadi El Rayan waterfalls, Magic Lake, Tunis village pottery, and desert dunes.",
      ar: "استكشف شلالات وادي الريان والبحيرة السحرية وقرية تونس والكثبان الرملية.",
    },
    city: { en: "Fayoum", ar: "الفيوم" },
    duration: { en: "Full Day", ar: "يوم كامل" },
  },
  {
    slug: "alexandria",
    href: "/alexandria",
    rating: 4.8,
    price: 65,
    image: "/alex/img10.png",
    tag: { en: "Mediterranean", ar: "المتوسط" },
    title: { en: "Alexandria", ar: "الإسكندرية" },
    description: {
      en: "Discover the Citadel of Qaitbay, Bibliotheca Alexandrina, Roman amphitheater, and coastal corniche.",
      ar: "اكتشف قلعة قايتباي ومكتبة الإسكندرية والمسرح الروماني والكورنيش الساحلي.",
    },
    city: { en: "Alexandria", ar: "الإسكندرية" },
    duration: { en: "Full Day", ar: "يوم كامل" },
  },
];

const TOUR_LOCALIZED: Record<
  string,
  { title: LocalizedDict; description: LocalizedDict; tag: LocalizedDict }
> = {
  "pyramids-of-giza": {
    title: { en: "Pyramids of Giza", ar: "أهرامات الجيزة" },
    description: {
      en: "Explore the Great Pyramids of Cheops, Khafre, and Menkaure along with the Great Sphinx.",
      ar: "استكشف أهرامات خوفو وخفرع ومنقرع العظيمة مع تمثال أبو الهول.",
    },
    tag: { en: "Iconic", ar: "الأشهر" },
  },
  "grand-egyptian-museum": {
    title: { en: "Grand Egyptian Museum", ar: "المتحف المصري الكبير" },
    description: {
      en: "Discover thousands of ancient Egyptian artifacts, royal galleries, and monumental treasures.",
      ar: "اكتشف آلاف القطع الأثرية المصرية القديمة والقاعات الملكية والكنوز الضخمة.",
    },
    tag: { en: "New", ar: "جديد" },
  },
  "saqqara-step-pyramids": {
    title: { en: "Saqqara Step Pyramids", ar: "هرم سقارة المدرج" },
    description: {
      en: "Visit Djoser's iconic Step Pyramid at Saqqara—the earliest colossal stone building in Egypt.",
      ar: "زر هرم زوسر المدرج الشهير في سقارة، أقدم بناء حجري ضخم في تاريخ مصر.",
    },
    tag: { en: "Heritage", ar: "تراثي" },
  },
  "memphis-old-capital": {
    title: { en: "Memphis Old Capital", ar: "منف العاصمة القديمة" },
    description: {
      en: "Step into the ancient capital of Old Kingdom Egypt, featuring the open-air museum and colossal statue of Ramesses II.",
      ar: "تعرّف على عاصمة الدولة القديمة في مصر، بما تضمه من متحف مفتوح وتمثال رمسيس الثاني الضخم.",
    },
    tag: { en: "Ancient", ar: "عريق" },
  },
  "dahshur-countryside": {
    title: { en: "Dahshur Countryside", ar: "ريف دهشور" },
    description: {
      en: "Experience authentic Egyptian village life, lush palm groves, and tranquil rural landscapes bordering the desert edge.",
      ar: "عِش أجواء الريف المصري الأصيل وبساتين النخيل الوارفة والمناظر الهادئة على حافة الصحراء.",
    },
    tag: { en: "Village", ar: "ريفي" },
  },
  "pyramids-of-dahshur": {
    title: { en: "Pyramids of Dahshur", ar: "أهرامات دهشور" },
    description: {
      en: "Explore the Bent Pyramid and Red Pyramid of Sneferu at Dahshur with fewer crowds and sweeping desert views.",
      ar: "استكشف الهرم المنحني والهرم الأحمر للملك سنفرو في دهشور وسط إطلالات صحراوية واسعة.",
    },
    tag: { en: "Desert", ar: "صحراوي" },
  },
  "nile-cruise-night-cairo": {
    title: { en: "Nile Cruise Night Cairo", ar: "رحلة نيلية ليلية في القاهرة" },
    description: {
      en: "Enjoy an evening sail along the Nile in Cairo with dinner, live entertainment, and illuminated city views.",
      ar: "استمتع بجولة مسائية في نهر النيل بالقاهرة مع عشاء وفقرات فنية وإطلالات مضيئة.",
    },
    tag: { en: "Evening", ar: "مسائي" },
  },
  "salah-eldin-citadel-mohamed-ali-mosque": {
    title: {
      en: "Salah El-Din Citadel & Mohamed Ali Mosque",
      ar: "قلعة صلاح الدين ومسجد محمد علي",
    },
    description: {
      en: "Tour the medieval hilltop fortress and the iconic alabaster Ottoman mosque overlooking Cairo.",
      ar: "تجوّل في القلعة التاريخية ومسجد محمد علي المرمر المطل على القاهرة.",
    },
    tag: { en: "Iconic", ar: "الأشهر" },
  },
  "national-civilization-museum": {
    title: {
      en: "National Museum of Egyptian Civilization",
      ar: "المتحف القومي للحضارة المصرية",
    },
    description: {
      en: "Trace Egypt's story from prehistory to modern times, including the Royal Mummies Hall.",
      ar: "تعرّف على تاريخ مصر من عصور ما قبل التاريخ حتى العصر الحديث وقاعة المومياوات الملكية.",
    },
    tag: { en: "Museum", ar: "متحف" },
  },
  "religious-complex": {
    title: { en: "Religious Complex", ar: "مجمع الأديان" },
    description: {
      en: "Walk through historic Coptic churches, the Ben Ezra Synagogue, and the Mosque of Amr ibn al-As.",
      ar: "تجوّل بين الكنائس القبطية التاريخية ومعبد بن عزرا وجامع عمرو بن العاص.",
    },
    tag: { en: "Heritage", ar: "تراثي" },
  },
  "cave-church": {
    title: { en: "Cave Church", ar: "كنيسة الكهف" },
    description: {
      en: "Visit the Monastery of Saint Simon the Tanner carved into the Mokattam cliffs.",
      ar: "زر دير القديس سمعان الخراز المنحوت في جبل المقطم.",
    },
    tag: { en: "Unique", ar: "مميز" },
  },
  "khan-el-khalili-old-market": {
    title: { en: "Khan El-Khalili Old Market", ar: "سوق خان الخليلي القديم" },
    description: {
      en: "Wander lantern-lit alleys, brass workshops, spices, and traditional tea houses in Islamic Cairo.",
      ar: "تجوّل في الأزقة المضاءة بالفوانيس وورش النحاس والتوابل والمقاهي التراثية.",
    },
    tag: { en: "Bazaar", ar: "سوق" },
  },
  "egyptian-museum-tahrir-square": {
    title: {
      en: "Egyptian Museum Tahrir Square",
      ar: "المتحف المصري بميدان التحرير",
    },
    description: {
      en: "Explore classic pharaonic statues, papyri, and funerary art in the heart of downtown Cairo.",
      ar: "استكشف التماثيل الفرعونية والبرديات والفنون الجنائزية في قلب وسط القاهرة.",
    },
    tag: { en: "Classic", ar: "كلاسيكي" },
  },
};

const CITY_LABELS: Record<string, LocalizedDict> = {
  Giza: { en: "Giza", ar: "الجيزة" },
  Cairo: { en: "Cairo", ar: "القاهرة" },
  Fayoum: { en: "Fayoum", ar: "الفيوم" },
  Alexandria: { en: "Alexandria", ar: "الإسكندرية" },
};

const UI_COPY: Record<string, LocalizedDict> = {
  backHome: { en: "Back to Home", ar: "العودة للرئيسية" },
  eyebrow: { en: "ALL EGYPT EXPERIENCES", ar: "جميع رحلات مصر" },
  heading: { en: "Explore All Tours", ar: "استكشف جميع الرحلات" },
  subtitle: {
    en: "Browse every Giza and Cairo tour plus our Fayoum and Alexandria destinations.",
    ar: "تصفح جميع رحلات الجيزة والقاهرة بالإضافة إلى وجهتي الفيوم والإسكندرية.",
  },
  filterAll: { en: "All", ar: "الكل" },
  filterGiza: { en: "Giza", ar: "الجيزة" },
  filterCairo: { en: "Cairo", ar: "القاهرة" },
  filterDestinations: { en: "Fayoum & Alexandria", ar: "الفيوم والإسكندرية" },
  perPerson: { en: "/ person", ar: "/ للفرد" },
  viewDetails: { en: "More Details", ar: "المزيد من التفاصيل" },
  exploreCity: { en: "Explore", ar: "استكشف" },
};

type FilterTab = "all" | "giza" | "cairo" | "destinations";

export default function ToursPage() {
  const { language } = useLanguage();
  const langCode = resolveLangCode(language.id);
  const isRtl = language.dir === "rtl";

  const [filter, setFilter] = useState<FilterTab>("all");
  const [imgFallbacks, setImgFallbacks] = useState<Record<string, boolean>>({});

  const tPick = (dict: LocalizedDict | undefined, fallback: string) =>
    pickText(dict, langCode) || fallback;

  const gizaAndCairoTours = useMemo<TourItem[]>(
    () => ALL_TOURS.filter((t) => t.city === "Giza" || t.city === "Cairo"),
    []
  );

  const visibleTours = useMemo(() => {
    if (filter === "giza") {
      return gizaAndCairoTours.filter((t) => t.city === "Giza");
    }
    if (filter === "cairo") {
      return gizaAndCairoTours.filter((t) => t.city === "Cairo");
    }
    if (filter === "destinations") {
      return [];
    }
    return gizaAndCairoTours;
  }, [filter, gizaAndCairoTours]);

  const visibleDestinations = useMemo(() => {
    if (filter === "giza" || filter === "cairo") {
      return [];
    }
    return EXTRA_DESTINATION_CARDS;
  }, [filter]);

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="relative min-h-screen bg-[#120d08] text-amber-50 overflow-x-clip"
    >
      <div
        className="fixed inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: `url('${TOURS_WALLPAPER_URL}')` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#120d08]/75 via-[#18110a]/65 to-[#120d08]/95 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/40 bg-[#181109]/90 px-4 py-2 text-xs font-semibold text-[#F5D076] hover:border-[#F5D076] transition"
          >
            <ArrowLeft className={`h-3.5 w-3.5 ${isRtl ? "rotate-180" : ""}`} />
            <span>{tPick(UI_COPY.backHome, "Back to Home")}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "all", label: tPick(UI_COPY.filterAll, "All") },
                { key: "giza", label: tPick(UI_COPY.filterGiza, "Giza") },
                { key: "cairo", label: tPick(UI_COPY.filterCairo, "Cairo") },
                {
                  key: "destinations",
                  label: tPick(UI_COPY.filterDestinations, "Fayoum & Alexandria"),
                },
              ] as { key: FilterTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  filter === tab.key
                    ? "bg-[#F5D076] text-slate-950"
                    : "bg-[#181109]/90 text-amber-100/80 border border-[#D99B26]/30 hover:border-[#F5D076]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <header className="rounded-3xl border border-[#D99B26]/35 bg-[#181109]/90 p-6 sm:p-8 shadow-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D99B26]">
            <Compass className="h-4 w-4 text-[#F5D076]" />
            <span>{tPick(UI_COPY.eyebrow, "ALL EGYPT EXPERIENCES")}</span>
          </div>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white">
            {tPick(UI_COPY.heading, "Explore All Tours")}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-amber-100/75">
            {tPick(
              UI_COPY.subtitle,
              "Browse every Giza and Cairo tour plus our Fayoum and Alexandria destinations."
            )}
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTours.map((tour) => {
            const loc = TOUR_LOCALIZED[tour.slug];
            const title = tPick(loc?.title, tour.title);
            const description = tPick(loc?.description, tour.description);
            const tag = tPick(loc?.tag, tour.duration);
            const cityLabel = tPick(CITY_LABELS[tour.city], tour.city);
            const src = imgFallbacks[tour.slug]
              ? FALLBACK_IMAGE
              : tour.image || FALLBACK_IMAGE;

            return (
              <Link
                key={tour.slug}
                href={`/tours/${tour.slug}`}
                className="group rounded-3xl overflow-hidden border border-[#D99B26]/35 bg-[#181109]/95 shadow-xl hover:border-[#F5D076] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#0e0905]">
                  <img
                    src={src}
                    alt={title}
                    onError={() =>
                      setImgFallbacks((prev) => ({ ...prev, [tour.slug]: true }))
                    }
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181109] via-transparent to-transparent" />

                  <span className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-full border border-[#D99B26]/45 bg-black/75 px-3 py-1 text-[11px] font-semibold text-[#F5D076]">
                    <Sparkles className="h-3 w-3" />
                    {tag}
                  </span>

                  <span className="absolute top-3 end-3 inline-flex items-center gap-1 rounded-full border border-[#D99B26]/45 bg-black/75 px-2.5 py-1 text-xs font-bold text-[#F5D076]">
                    <Star className="h-3.5 w-3.5 fill-[#F5D076] text-[#F5D076]" />
                    {tour.rating.toFixed(1)}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-4 text-xs text-amber-200/75">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#D99B26]" />
                        {cityLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#D99B26]" />
                        {tour.duration}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-white group-hover:text-[#F5D076] transition">
                      {title}
                    </h2>
                    <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed line-clamp-2">
                      {description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D99B26]/20 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-serif text-2xl font-extrabold text-[#F5D076]">
                        ${tour.price}
                      </span>
                      <span className="ms-1 text-xs text-amber-100/65">
                        {tPick(UI_COPY.perPerson, "/ person")}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F5D076] to-[#D99B26] px-4 py-2 text-xs font-bold text-slate-950 group-hover:brightness-105 transition">
                      <span>{tPick(UI_COPY.viewDetails, "More Details")}</span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 ${isRtl ? "rotate-180" : ""}`}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}

          {visibleDestinations.map((dest) => {
            const title = tPick(dest.title, dest.slug);
            const description = tPick(dest.description, "");
            const tag = tPick(dest.tag, "Destination");
            const cityLabel = tPick(dest.city, title);
            const duration = tPick(dest.duration, "Full Day");
            const src = imgFallbacks[dest.slug] ? FALLBACK_IMAGE : dest.image;

            return (
              <Link
                key={dest.slug}
                href={dest.href}
                className="group rounded-3xl overflow-hidden border border-[#D99B26]/45 bg-[#181109]/95 shadow-xl hover:border-[#F5D076] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#0e0905]">
                  <img
                    src={src}
                    alt={title}
                    onError={() =>
                      setImgFallbacks((prev) => ({ ...prev, [dest.slug]: true }))
                    }
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181109] via-transparent to-transparent" />

                  <span className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-full border border-[#D99B26]/45 bg-black/75 px-3 py-1 text-[11px] font-semibold text-[#F5D076]">
                    <Sparkles className="h-3 w-3" />
                    {tag}
                  </span>

                  <span className="absolute top-3 end-3 inline-flex items-center gap-1 rounded-full border border-[#D99B26]/45 bg-black/75 px-2.5 py-1 text-xs font-bold text-[#F5D076]">
                    <Star className="h-3.5 w-3.5 fill-[#F5D076] text-[#F5D076]" />
                    {dest.rating.toFixed(1)}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-4 text-xs text-amber-200/75">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#D99B26]" />
                        {cityLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#D99B26]" />
                        {duration}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-white group-hover:text-[#F5D076] transition">
                      {title}
                    </h2>
                    <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed line-clamp-2">
                      {description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D99B26]/20 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-serif text-2xl font-extrabold text-[#F5D076]">
                        ${dest.price}
                      </span>
                      <span className="ms-1 text-xs text-amber-100/65">
                        {tPick(UI_COPY.perPerson, "/ person")}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F5D076] to-[#D99B26] px-4 py-2 text-xs font-bold text-slate-950 group-hover:brightness-105 transition">
                      <span>{tPick(UI_COPY.exploreCity, "Explore")}</span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 ${isRtl ? "rotate-180" : ""}`}
                      />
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
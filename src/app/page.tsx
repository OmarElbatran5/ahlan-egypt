'use client';

import Link from 'next/link';
import { TOURS, DESTINATIONS, FALLBACK_IMAGE } from '../lib/tours';
import { useLanguage } from '../context/LanguageContext';
import { resolveLangCode } from '../lib/i18n';
import ReviewsSection from '../components/ReviewsSection';
import { Star, MapPin, Clock, ArrowRight, Package } from 'lucide-react';

const NILE_CRUISE_IMAGE = '/card%20images/nile/img1.jpeg';
const SAQQARA_CARD_IMAGE = '/card%20images/saqqara/saq4.png';

const BUNDLE_BTN_LABELS: Record<string, string> = {
  en: 'Bundles',
  es: 'Paquetes',
  fr: 'Offres groupées',
  it: 'Pacchetti',
  de: 'Pakete',
  pt: 'Pacotes',
  ru: 'Пакеты',
  'zh-CN': '套餐组合',
  tr: 'Paketler',
  ar: 'الباقات',
};

function AnkhIcon() {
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

const TOUR_TITLE_KEYS: Record<string, string> = {
  'pyramids-of-giza': 'cardGizaTitle',
  'grand-egyptian-museum': 'cardGemTitle',
  'nile-cruise-night-cairo': 'cardNileTitle',
  'saqqara-step-pyramids': 'cardSaqqaraTitle',
};

const TOUR_DESC_KEYS: Record<string, string> = {
  'pyramids-of-giza': 'cardGizaDesc',
  'grand-egyptian-museum': 'cardGemDesc',
  'nile-cruise-night-cairo': 'cardNileDesc',
  'saqqara-step-pyramids': 'cardSaqqaraDesc',
};

const CITY_KEYS: Record<string, string> = {
  Giza: 'locGiza',
  Cairo: 'locCairo',
  Alexandria: 'locAlexandria',
  Fayoum: 'locFayoum',
};

const LANDMARK_KEYS: Record<string, string> = {
  'Citadel of Qaitbay': 'landmarkQaitbay',
  'Wadi El Rayan': 'landmarkWadiElRayan',
  'Cairo Tower': 'landmarkCairoTower',
  'Great Pyramids of Giza': 'landmarkGizaPyramids',
};

const DURATION_KEYS: Record<string, string> = {
  'Half Day': 'halfDay',
  'Full Day': 'fullDay',
  Evening: 'evening',
};

export default function HomePage() {
  const { t, language } = useLanguage();
  const isRtl = language.dir === 'rtl';
  const langCode = resolveLangCode(language.id);

  const translatedBundles = t('bundles');
  const bundleLabel =
    translatedBundles && translatedBundles !== 'bundles'
      ? translatedBundles
      : BUNDLE_BTN_LABELS[langCode] ?? BUNDLE_BTN_LABELS.en;

  const getTourTitle = (slug: string, fallback: string) => {
    const key = TOUR_TITLE_KEYS[slug];
    return key ? t(key) : fallback;
  };

  const getTourDesc = (slug: string, fallback: string) => {
    const key = TOUR_DESC_KEYS[slug];
    return key ? t(key) : fallback;
  };

  const getCityLabel = (city: string) => {
    const key = CITY_KEYS[city];
    return key ? t(key) : city;
  };

  const getLandmarkLabel = (landmark: string) => {
    const key = LANDMARK_KEYS[landmark];
    return key ? t(key) : landmark;
  };

  const getDurationLabel = (duration: string) => {
    const key = DURATION_KEYS[duration];
    return key ? t(key) : duration;
  };

  const getTourImage = (slug: string, fallbackImage: string) => {
    if (slug === 'nile-cruise-night-cairo') {
      return NILE_CRUISE_IMAGE;
    }
    if (slug === 'saqqara-step-pyramids') {
      return SAQQARA_CARD_IMAGE;
    }
    return fallbackImage || FALLBACK_IMAGE;
  };

  const getDestinationHref = (dest: { slug?: string; name: string }) => {
    const normalizedSlug = (dest.slug ?? '').trim().toLowerCase();
    const normalizedName = dest.name.trim().toLowerCase();

    if (normalizedSlug === 'giza' || normalizedName === 'giza' || normalizedName === 'الجيزة') {
      return '/giza';
    }
    if (normalizedSlug === 'cairo' || normalizedName === 'cairo' || normalizedName === 'القاهرة') {
      return '/cairo';
    }
    if (normalizedSlug === 'fayoum' || normalizedName === 'fayoum' || normalizedName === 'الفيوم') {
      return '/fayoum';
    }
    if (
      normalizedSlug === 'alexandria' ||
      normalizedSlug === 'alex' ||
      normalizedName === 'alexandria' ||
      normalizedName === 'الإسكندرية'
    ) {
      return '/alexandria';
    }
    return `/tours?city=${encodeURIComponent(dest.name)}`;
  };

  return (
    <div
      dir={language.dir}
      data-lang={langCode}
      className="relative min-h-screen bg-[#120d08] text-white overflow-x-clip flex flex-col justify-between"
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

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* SECTION 1: Popular Tours */}
        <section>
          <div className="relative mb-10">
            <div className="flex justify-center md:justify-end mb-4 md:mb-0 md:absolute md:end-0 md:top-1/2 md:-translate-y-1/2 z-20">
              <Link
                href="/bundles"
                className="touch-manipulation group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl border border-[#D99B26]/80 bg-[#1b140d]/95 text-[#F5D076] font-serif text-base md:text-lg font-bold shadow-[0_12px_32px_rgba(0,0,0,0.65)] hover:border-[#F5D076] hover:bg-gradient-to-br hover:from-[#F5D076] hover:to-[#C88A1E] hover:text-slate-950 hover:scale-105 transition-all duration-200"
              >
                <Package className="w-5 h-5" />
                <span>{bundleLabel}</span>
              </Link>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-4 max-w-3xl mx-auto">
                <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D99B26]/80 to-[#D99B26]" />
                <div className="flex items-center gap-2.5">
                  <AnkhIcon />
                  <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-[#F5D076] drop-shadow">
                    {t('popularToursTitle')}
                  </h2>
                </div>
                <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#D99B26]/80 to-[#D99B26]" />
              </div>
              <p className="text-amber-100/80 text-sm md:text-base mt-2">
                {t('popularToursSubtitle')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOURS.map((tour) => {
              const title = getTourTitle(tour.slug, tour.title);
              const description = getTourDesc(tour.slug, tour.description);
              const cardImage = getTourImage(tour.slug, tour.image);

              return (
                <Link
                  key={tour.slug}
                  href={`/tours/${tour.slug}`}
                  className="relative z-20 touch-manipulation group rounded-2xl overflow-hidden border border-[#D99B26]/35 bg-[#1b140d]/90 shadow-[0_12px_35px_rgba(0,0,0,0.65)] hover:border-[#F5D076] hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-52 w-full overflow-hidden">
                    <img
                      src={cardImage}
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
                      <h3 className="font-serif text-xl font-bold text-amber-50 group-hover:text-[#F5D076] transition">
                        {title}
                      </h3>

                      <p className="text-xs text-amber-100/75 mt-1.5 line-clamp-2 leading-relaxed">
                        {description}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-amber-100/75 mt-3">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#D99B26]" />
                          {getCityLabel(tour.city)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#D99B26]" />
                          {getDurationLabel(tour.duration)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#D99B26]/20 flex items-center justify-between gap-2">
                      <div>
                        <span className="font-serif text-2xl font-extrabold text-[#F5D076]">
                          ${tour.price}
                        </span>
                        <span className="text-xs text-amber-100/70 mx-1">
                          {t('perPerson')}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-br from-[#F5D076] to-[#C88A1E] text-slate-950 text-xs font-bold shadow-md group-hover:from-[#ffe08a] group-hover:to-[#e3a52b] group-hover:scale-105 transition shrink-0">
                        <span>{t('moreDetails')}</span>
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
          </div>
        </section>

        {/* SECTION 2: Discover Egypt's Treasures */}
        <section id="destinations">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-4 max-w-4xl mx-auto">
              <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D99B26]/80 to-[#D99B26]" />
              <div className="flex items-center gap-2.5">
                <AnkhIcon />
                <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-[#F5D076] drop-shadow">
                  {t('discoverEgyptTreasures')}
                </h2>
              </div>
              <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#D99B26]/80 to-[#D99B26]" />
            </div>
            <p className="text-amber-100/80 text-sm md:text-base mt-2">
              {t('destinationsSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESTINATIONS.map((dest) => (
              <Link
                key={dest.slug}
                href={getDestinationHref(dest)}
                className="relative z-20 touch-manipulation group rounded-2xl p-6 border border-[#D99B26]/35 bg-gradient-to-b from-[#1b140d]/95 to-[#120c07] shadow-[0_12px_30px_rgba(0,0,0,0.65)] hover:border-[#F5D076] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center text-center min-h-44"
              >
                <MapPin className="w-6 h-6 text-[#D99B26] mb-3 group-hover:text-[#F5D076] transition" />
                <h3 className="font-serif text-2xl font-bold text-amber-50 group-hover:text-[#F5D076] transition tracking-wide">
                  {getCityLabel(dest.name)}
                </h3>
                <p className="text-xs text-amber-200/80 mt-1">
                  {getLandmarkLabel(dest.landmark)}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* SECTION 3: Traveler Reviews */}
        <ReviewsSection />

        {/* SECTION 4: Our Guests' Highlights */}
      </div>
    </div>
  );
}
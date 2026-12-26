'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { LANGUAGES, useLanguage } from '../context/LanguageContext';

const ABOUT_NAV_LABELS: Record<string, string> = {
  en: 'About Us',
  ar: 'من نحن',
  es: 'Sobre nosotros',
  fr: 'À propos',
  it: 'Chi siamo',
  de: 'Über uns',
  pt: 'Sobre nós',
  ru: 'О нас',
  'zh-CN': '关于我们',
  tr: 'Hakkımızda',
};

export function LanguageFlag({ countryId }: { countryId: string }) {
  switch (countryId) {
    case 'en':
    case 'en-US':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <rect width="28" height="2.85" y="0" fill="#B22234" />
          <rect width="28" height="2.85" y="5.7" fill="#B22234" />
          <rect width="28" height="2.85" y="11.4" fill="#B22234" />
          <rect width="28" height="2.85" y="17.1" fill="#B22234" />
          <rect width="12" height="11.4" fill="#3C3B6E" />
        </svg>
      );
    case 'en-GB':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="20" fill="#012169" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#C8102E" strokeWidth="1.8" />
          <path d="M14,0 L14,20 M0,10 L28,10" stroke="#FFFFFF" strokeWidth="5.5" />
          <path d="M14,0 L14,20 M0,10 L28,10" stroke="#C8102E" strokeWidth="3.2" />
        </svg>
      );
    case 'en-AU':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="20" fill="#00008B" />
          <rect width="14" height="10" fill="#012169" />
          <path d="M0,0 L14,10 M14,0 L0,10" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M7,0 L7,10 M0,5 L14,5" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M7,0 L7,10 M0,5 L14,5" stroke="#C8102E" strokeWidth="1.6" />
          <circle cx="20.5" cy="6" r="1.3" fill="#FFFFFF" />
          <circle cx="20.5" cy="14.5" r="1.3" fill="#FFFFFF" />
          <circle cx="17.5" cy="10.5" r="1.1" fill="#FFFFFF" />
          <circle cx="23.5" cy="10.5" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case 'en-CA':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="7" height="20" x="0" fill="#FF0000" />
          <rect width="14" height="20" x="7" fill="#FFFFFF" />
          <rect width="7" height="20" x="21" fill="#FF0000" />
          <polygon points="14,5 15.4,9 18,8.5 16.5,11 18.5,12.5 15,13 15,16 13,16 13,13 9.5,12.5 11.5,11 10,8.5 12.6,9" fill="#FF0000" />
        </svg>
      );
    case 'en-ZA':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="7" y="0" fill="#E03C31" />
          <rect width="28" height="7" y="13" fill="#001489" />
          <rect width="28" height="6" y="7" fill="#FFFFFF" />
          <polygon points="0,2 10,10 0,18" fill="#007749" />
          <polygon points="0,4 7.5,10 0,16" fill="#FFB81C" />
          <polygon points="0,6 5,10 0,14" fill="#000000" />
        </svg>
      );
    case 'es':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="5" y="0" fill="#AA151B" />
          <rect width="28" height="10" y="5" fill="#F1BF00" />
          <rect width="28" height="5" y="15" fill="#AA151B" />
          <circle cx="8" cy="10" r="2.2" fill="#AA151B" />
        </svg>
      );
    case 'fr':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="9.33" height="20" x="0" fill="#0055A4" />
          <rect width="9.34" height="20" x="9.33" fill="#FFFFFF" />
          <rect width="9.33" height="20" x="18.67" fill="#EF4135" />
        </svg>
      );
    case 'it':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="9.33" height="20" x="0" fill="#009246" />
          <rect width="9.34" height="20" x="9.33" fill="#FFFFFF" />
          <rect width="9.33" height="20" x="18.67" fill="#CE2B37" />
        </svg>
      );
    case 'de':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="6.67" y="0" fill="#000000" />
          <rect width="28" height="6.67" y="6.67" fill="#DD0000" />
          <rect width="28" height="6.67" y="13.33" fill="#FFCE00" />
        </svg>
      );
    case 'pt':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="11" height="20" x="0" fill="#006600" />
          <rect width="17" height="20" x="11" fill="#FF0000" />
          <circle cx="11" cy="10" r="3.5" fill="#FFCC00" />
        </svg>
      );
    case 'ru':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="6.67" y="0" fill="#FFFFFF" />
          <rect width="28" height="6.67" y="6.67" fill="#0039A6" />
          <rect width="28" height="6.67" y="13.33" fill="#D52B1E" />
        </svg>
      );
    case 'zh-CN':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="20" fill="#DE2910" />
          <polygon points="7,4.5 8.1,7.8 11.5,7.8 8.7,9.8 9.8,13 7,11 4.2,13 5.3,9.8 2.5,7.8 5.9,7.8" fill="#FFDE00" />
          <circle cx="13" cy="3.5" r="1" fill="#FFDE00" />
          <circle cx="15" cy="6" r="1" fill="#FFDE00" />
          <circle cx="15" cy="9.5" r="1" fill="#FFDE00" />
          <circle cx="13" cy="12" r="1" fill="#FFDE00" />
        </svg>
      );
    case 'tr':
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="20" fill="#E30A17" />
          <circle cx="11.5" cy="10" r="4.8" fill="#FFFFFF" />
          <circle cx="12.8" cy="10" r="3.8" fill="#E30A17" />
          <polygon points="16.8,10 18.8,10.6 17.6,8.9 17.6,11.1 18.8,9.4" fill="#FFFFFF" />
        </svg>
      );
    case 'ar':
    default:
      return (
        <svg viewBox="0 0 28 20" className="w-6 h-4 rounded-[4px] shrink-0 shadow-sm" aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <rect width="28" height="6.67" y="0" fill="#CE1126" />
          <rect width="28" height="6.67" y="13.33" fill="#000000" />
          <circle cx="14" cy="10" r="2.2" fill="#C09300" />
        </svg>
      );
  }
}

export default function Navbar() {
  const { language, setLanguageById, t } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('touchstart', onClickOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('touchstart', onClickOutside);
    };
  }, []);

  const langKey = language.id.startsWith('en') ? 'en' : language.id;
  const homeLabel = t('home') || 'Home';
  const toursLabel = t('tours') || 'Tours';
  const aboutLabel = ABOUT_NAV_LABELS[langKey] || 'About Us';
  const contactLabel = t('contactUs') || 'Contact Us';

  return (
    <header className="sticky top-0 z-50 border-b border-[#D99B26]/30 bg-[#120d08]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="AhlanEgypt Home"
          className="inline-flex touch-manipulation items-center gap-2 font-serif text-lg sm:text-xl font-bold tracking-wide transition shrink-0 group"
        >
          {!logoError ? (
            <img
              src="/logo/logo.jpeg"
              alt="AhlanEgypt"
              onError={() => setLogoError(true)}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-[#D99B26]/75 group-hover:ring-[#F5D076] shadow-md transition pointer-events-none"
            />
          ) : (
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full ring-2 ring-[#D99B26]/75 bg-[#1b140d] text-[#F5D076] font-serif text-xs font-bold flex items-center justify-center pointer-events-none">
              AE
            </span>
          )}
          <span className="pointer-events-none">
            <span className="text-white group-hover:text-amber-50 transition">Ahlan</span>
            <span className="text-[#F5D076] group-hover:text-[#ffe08a] transition">Egypt</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-amber-100/85">
          <Link href="/" className="hover:text-[#F5D076] transition">
            {homeLabel}
          </Link>
          <Link href="/tours" className="hover:text-[#F5D076] transition">
            {toursLabel}
          </Link>
          <Link href="/about" className="hover:text-[#F5D076] transition">
            {aboutLabel}
          </Link>
          <Link href="/contact" className="hover:text-[#F5D076] transition">
            {contactLabel}
          </Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div ref={dropdownRef} className="relative z-50">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-label="Select website language"
              aria-expanded={dropdownOpen}
              className="h-10 px-2.5 sm:px-3.5 rounded-xl touch-manipulation bg-white text-slate-900 border border-slate-200 hover:border-[#D99B26] shadow-sm flex items-center gap-2 text-xs sm:text-sm font-medium transition cursor-pointer"
            >
              <LanguageFlag countryId={language.id} />
              <span className="max-w-[78px] sm:max-w-[130px] truncate">{language.label}</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-slate-500 transition-transform ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] max-h-96 overflow-y-auto rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl py-1.5 z-50">
                {LANGUAGES.map((item) => {
                  const active = item.id === language.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setLanguageById(item.id);
                        setDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 touch-manipulation flex items-center gap-3 text-left text-sm transition cursor-pointer ${
                        active
                          ? 'bg-sky-50 text-sky-700 font-semibold'
                          : 'text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <LanguageFlag countryId={item.id} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-10 w-10 shrink-0 touch-manipulation rounded-xl border border-[#D99B26]/35 bg-[#1b140d] text-[#F5D076] flex items-center justify-center hover:bg-[#261c12] active:scale-95 transition cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 pointer-events-none" />
            ) : (
              <Menu className="w-5 h-5 pointer-events-none" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D99B26]/25 bg-[#16100a] px-4 py-3 space-y-1.5">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block touch-manipulation rounded-xl px-3.5 py-2.5 text-sm font-medium text-amber-100/90 hover:bg-[#24190e] hover:text-[#F5D076] transition"
          >
            {homeLabel}
          </Link>
          <Link
            href="/tours"
            onClick={() => setMobileMenuOpen(false)}
            className="block touch-manipulation rounded-xl px-3.5 py-2.5 text-sm font-medium text-amber-100/90 hover:bg-[#24190e] hover:text-[#F5D076] transition"
          >
            {toursLabel}
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block touch-manipulation rounded-xl px-3.5 py-2.5 text-sm font-medium text-amber-100/90 hover:bg-[#24190e] hover:text-[#F5D076] transition"
          >
            {aboutLabel}
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block touch-manipulation rounded-xl px-3.5 py-2.5 text-sm font-medium text-amber-100/90 hover:bg-[#24190e] hover:text-[#F5D076] transition"
          >
            {contactLabel}
          </Link>
        </div>
      )}
    </header>
  );
}
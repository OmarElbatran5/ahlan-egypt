'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FOOTER_BG_COLOR = '#0d0906';

const FOOTER_TEXT: Record<string, Record<string, string>> = {
  tagline: {
    en: 'Curated journeys across the Pyramids, the Nile, and timeless Egyptian wonders with local experts.',
    ar: 'رحلات مختارة بعناية بين الأهرامات والنيل وروائع مصر الخالدة مع خبراء محليين.',
    es: 'Viajes curados por las Pirámides, el Nilo y las maravillas eternas de Egipto con expertos locales.',
    fr: 'Voyages soignés entre les Pyramides, le Nil et les merveilles d’Égypte avec des experts locaux.',
    it: 'Viaggi curati tra Piramidi, Nilo e meraviglie dell’Egitto con esperti locali.',
    de: 'Ausgewählte Reisen zu den Pyramiden, dem Nil und zeitlosen Wundern Ägyptens mit lokalen Experten.',
    pt: 'Jornadas exclusivas pelas Pirâmides, pelo Nilo e pelas maravilhas do Egito com especialistas locais.',
    ru: 'Продуманные путешествия к пирамидам, Нилу и вечным чудесам Египта с местными экспертами.',
    'zh-CN': '与本地专家一起探索金字塔、尼罗河与永恒的埃及奇迹。',
    tr: 'Yerel uzmanlarla Piramitler, Nil ve zamansız Mısır harikaları boyunca özenli yolculuklar.',
  },
  quickLinks: {
    en: 'Quick Links',
    ar: 'روابط سريعة',
    es: 'Enlaces rápidos',
    fr: 'Liens rapides',
    it: 'Link rapidi',
    de: 'Schnellzugriff',
    pt: 'Links rápidos',
    ru: 'Навигация',
    'zh-CN': '快捷导航',
    tr: 'Hızlı Bağlantılar',
  },
  home: {
    en: 'Home',
    ar: 'الرئيسية',
    es: 'Inicio',
    fr: 'Accueil',
    it: 'Home',
    de: 'Startseite',
    pt: 'Início',
    ru: 'Главная',
    'zh-CN': '首页',
    tr: 'Ana Sayfa',
  },
  tours: {
    en: 'Tours',
    ar: 'الرحلات',
    es: 'Tours',
    fr: 'Circuits',
    it: 'Tour',
    de: 'Touren',
    pt: 'Passeios',
    ru: 'Туры',
    'zh-CN': '行程',
    tr: 'Turlar',
  },
  destinations: {
    en: 'Top Destinations',
    ar: 'أشهر الوجهات',
    es: 'Destinos principales',
    fr: 'Destinations phares',
    it: 'Destinazioni principali',
    de: 'Top-Reiseziele',
    pt: 'Principais destinos',
    ru: 'Популярные направления',
    'zh-CN': '热门目的地',
    tr: 'Öne Çıkan Rotalar',
  },
  contactHeading: {
    en: 'Get in Touch',
    ar: 'تواصل مباشرة',
    es: 'Contacto',
    fr: 'Coordonnées',
    it: 'Contatti',
    de: 'Kontakt aufnehmen',
    pt: 'Contato',
    ru: 'Связь с нами',
    'zh-CN': '联系方式',
    tr: 'İletişim Bilgileri',
  },
  contactUs: {
    en: 'Contact Us',
    ar: 'تواصل معنا',
    es: 'Contáctanos',
    fr: 'Contactez-nous',
    it: 'Contattaci',
    de: 'Kontakt',
    pt: 'Fale conosco',
    ru: 'Контакты',
    'zh-CN': '联系我们',
    tr: 'İletişim',
  },
  followUs: {
    en: 'Follow Us',
    ar: 'تابعنا',
    es: 'Síguenos',
    fr: 'Suivez-nous',
    it: 'Seguici',
    de: 'Folgen Sie uns',
    pt: 'Siga-nos',
    ru: 'Мы в соцсетях',
    'zh-CN': '关注我们',
    tr: 'Bizi Takip Edin',
  },
  location: {
    en: 'Giza & Cairo, Egypt',
    ar: 'الجيزة والقاهرة، مصر',
    es: 'Guiza y El Cairo, Egipto',
    fr: 'Gizeh et Le Caire, Égypte',
    it: 'Giza e Il Cairo, Egitto',
    de: 'Gizeh & Kairo, Ägypten',
    pt: 'Gizé e Cairo, Egito',
    ru: 'Гиза и Каир, Египет',
    'zh-CN': '吉萨与开罗，埃及',
    tr: 'Gize ve Kahire, Mısır',
  },
  rights: {
    en: 'All rights reserved.',
    ar: 'جميع الحقوق محفوظة.',
    es: 'Todos los derechos reservados.',
    fr: 'Tous droits réservés.',
    it: 'Tutti i diritti riservati.',
    de: 'Alle Rechte vorbehalten.',
    pt: 'Todos os direitos reservados.',
    ru: 'Все права защищены.',
    'zh-CN': '版权所有。',
    tr: 'Tüm hakları saklıdır.',
  },
};

const SOCIAL_ITEMS = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 pointer-events-none" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V22h3.2z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 pointer-events-none"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 pointer-events-none" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 pointer-events-none" aria-hidden="true">
        <path d="M21.6 7.2a2.75 2.75 0 0 0-1.94-1.95C17.95 4.8 12 4.8 12 4.8s-5.95 0-7.66.45A2.75 2.75 0 0 0 2.4 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .4 4.8 2.75 2.75 0 0 0 1.94 1.95c1.71.45 7.66.45 7.66.45s5.95 0 7.66-.45a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1L10 15.1z" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://tiktok.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 pointer-events-none" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { t, language } = useLanguage();
  const [logoError, setLogoError] = useState(false);

  const langKey = language.id.startsWith('en') ? 'en' : language.id;

  const tr = (key: string, fallback: string) => {
    const ctxVal = t(key);
    if (ctxVal && ctxVal !== key) return ctxVal;
    return FOOTER_TEXT[key]?.[langKey] ?? FOOTER_TEXT[key]?.en ?? fallback;
  };

  const cityLabel = (city: string, key: string) => {
    const ctxVal = t(key);
    return ctxVal && ctxVal !== key ? ctxVal : city;
  };

  return (
    <footer
      dir={language.dir}
      style={{ backgroundColor: FOOTER_BG_COLOR }}
      className="relative z-20 w-full bg-[#0d0906] border-t border-[#D99B26]/40 text-amber-100/90 shadow-[0_-10px_30px_rgba(0,0,0,0.85)]"
    >
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D99B26] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#D99B26]/25">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-serif text-xl font-bold tracking-wide group"
            >
              {!logoError ? (
                <img
                  src="/logo/logo.jpeg"
                  alt="AhlanEgypt"
                  onError={() => setLogoError(true)}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#D99B26]/80 group-hover:ring-[#F5D076] shadow-md transition"
                />
              ) : (
                <span className="w-11 h-11 rounded-full ring-2 ring-[#D99B26]/80 bg-[#1b140d] text-[#F5D076] font-serif text-sm font-bold flex items-center justify-center">
                  AE
                </span>
              )}
              <span>
                <span className="text-white">Ahlan</span>
                <span className="text-[#F5D076]">Egypt</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed max-w-xs">
              {tr(
                'tagline',
                'Curated journeys across the Pyramids, the Nile, and timeless Egyptian wonders with local experts.'
              )}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-bold text-[#F5D076]">
              {tr('quickLinks', 'Quick Links')}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-100/80">
              <li>
                <Link href="/" className="hover:text-[#F5D076] transition">
                  {tr('home', 'Home')}
                </Link>
              </li>
              <li>
                <Link href="/tours" className="hover:text-[#F5D076] transition">
                  {tr('tours', 'Tours')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5D076] transition">
                  {tr('contactUs', 'Contact Us')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Top Destinations */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-bold text-[#F5D076]">
              {tr('destinations', 'Top Destinations')}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-100/80">
              <li>
                <Link href="/tours?city=Giza" className="inline-flex items-center gap-1.5 hover:text-[#F5D076] transition">
                  <Compass className="w-3.5 h-3.5 text-[#D99B26]" />
                  <span>{cityLabel('Giza', 'locGiza')}</span>
                </Link>
              </li>
              <li>
                <Link href="/tours?city=Cairo" className="inline-flex items-center gap-1.5 hover:text-[#F5D076] transition">
                  <Compass className="w-3.5 h-3.5 text-[#D99B26]" />
                  <span>{cityLabel('Cairo', 'locCairo')}</span>
                </Link>
              </li>
              <li>
                <Link href="/tours?city=Fayoum" className="inline-flex items-center gap-1.5 hover:text-[#F5D076] transition">
                  <Compass className="w-3.5 h-3.5 text-[#D99B26]" />
                  <span>{cityLabel('Fayoum', 'locFayoum')}</span>
                </Link>
              </li>
              <li>
                <Link href="/tours?city=Alexandria" className="inline-flex items-center gap-1.5 hover:text-[#F5D076] transition">
                  <Compass className="w-3.5 h-3.5 text-[#D99B26]" />
                  <span>{cityLabel('Alexandria', 'locAlexandria')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Get in Touch & Socials */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-bold text-[#F5D076]">
              {tr('contactHeading', 'Get in Touch')}
            </h3>

            <div className="space-y-2.5 text-xs sm:text-sm text-amber-100/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D99B26] shrink-0" />
                <span>{tr('location', 'Giza & Cairo, Egypt')}</span>
              </div>

              <a
                dir="ltr"
                href="mailto:ahlanegypt1@gmail.com"
                className="flex items-center gap-2 hover:text-[#F5D076] transition w-fit"
              >
                <Mail className="w-4 h-4 text-[#D99B26] shrink-0" />
                <span>ahlanegypt1@gmail.com</span>
              </a>

              <a
                dir="ltr"
                href="tel:+20200000000"
                className="flex items-center gap-2 hover:text-[#F5D076] transition w-fit"
              >
                <Phone className="w-4 h-4 text-[#D99B26] shrink-0" />
                <span>+20 2 0000 0000</span>
              </a>
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-amber-100/70">
                {tr('followUs', 'Follow Us')}
              </p>
              <div className="flex items-center gap-2">
                {SOCIAL_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="w-8 h-8 rounded-full bg-amber-50 text-[#120e0a] border border-[#D99B26]/55 hover:bg-gradient-to-br hover:from-[#F5D076] hover:to-[#C88A1E] text-slate-950 flex items-center justify-center shadow transition"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-amber-100/65">
          <p dir="ltr">
            © {new Date().getFullYear()}{' '}
            <span className="text-white font-semibold">Ahlan</span>
            <span className="text-[#F5D076] font-semibold">Egypt</span>. {tr('rights', 'All rights reserved.')}
          </p>

          <div className="flex items-center gap-4">
            <Link href="/tours" className="hover:text-[#F5D076] transition">
              {tr('tours', 'Tours')}
            </Link>
            <Link href="/contact" className="hover:text-[#F5D076] transition">
              {tr('contactUs', 'Contact Us')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
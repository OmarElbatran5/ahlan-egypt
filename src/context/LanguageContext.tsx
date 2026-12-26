'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export interface LanguageOption {
  id: string;
  code: string;
  label: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageOption[] = [
  { id: 'en', code: 'en', label: 'English', dir: 'ltr' },
  { id: 'en-US', code: 'en-US', label: 'U.S. English', dir: 'ltr' },
  { id: 'en-GB', code: 'en-GB', label: 'British English', dir: 'ltr' },
  { id: 'en-AU', code: 'en-AU', label: 'Australian English', dir: 'ltr' },
  { id: 'en-CA', code: 'en-CA', label: 'Canada English', dir: 'ltr' },
  { id: 'en-ZA', code: 'en-ZA', label: 'South Africa English', dir: 'ltr' },
  { id: 'es', code: 'es', label: 'español', dir: 'ltr' },
  { id: 'fr', code: 'fr', label: 'français', dir: 'ltr' },
  { id: 'it', code: 'it', label: 'italiano', dir: 'ltr' },
  { id: 'de', code: 'de', label: 'Deutsch', dir: 'ltr' },
  { id: 'pt', code: 'pt', label: 'português', dir: 'ltr' },
  { id: 'ru', code: 'ru', label: 'русский', dir: 'ltr' },
  { id: 'zh-CN', code: 'zh-CN', label: '简体中文', dir: 'ltr' },
  { id: 'tr', code: 'tr', label: 'Türkçe', dir: 'ltr' },
  { id: 'ar', code: 'ar', label: 'العربية', dir: 'rtl' },
];

type Dictionary = Record<string, string>;

const BASE_EN: Dictionary = {
  home: 'Home',
  tours: 'Tours',
  backHome: 'Back to Home',
  contactUs: 'Contact Us',
  popularToursTitle: 'Popular Tours',
  popularToursSubtitle: 'Explore the most unforgettable journeys in Egypt',
  discoverEgyptTreasures: "Discover Egypt's Treasures",
  destinationsSubtitle: 'From the greatness of the pyramids to the beauty of the Nile',
  perPerson: '/ person',
  moreDetails: 'More Details',
  halfDay: 'Half Day',
  fullDay: 'Full Day',
  evening: 'Evening',
  locGiza: 'Giza',
  locCairo: 'Cairo',
  locAlexandria: 'Alexandria',
  locFayoum: 'Fayoum',
  landmarkQaitbay: 'Citadel of Qaitbay',
  landmarkWadiElRayan: 'Wadi El Rayan',
  landmarkCairoTower: 'Cairo Tower',
  landmarkGizaPyramids: 'Great Pyramids of Giza',
  cardGizaTitle: 'Pyramids of Giza',
  cardGizaDesc:
    'Explore the Great Pyramids of Cheops, Khafre, and Menkaure along with the Great Sphinx.',
  cardGemTitle: 'Grand Egyptian Museum',
  cardGemDesc:
    'Discover thousands of ancient Egyptian artifacts, royal galleries, and monumental treasures.',
  cardNileTitle: 'Nile Cruise Night Cairo',
  cardNileDesc:
    'Enjoy an evening sail along the Nile in Cairo with dinner, live entertainment, and city views.',
  cardSaqqaraTitle: 'Saqqara Step Pyramids',
  cardSaqqaraDesc:
    "Visit Djoser's iconic Step Pyramid at Saqqara—the earliest colossal stone building in Egypt.",
  bookYourTour: 'Book Your Tour',
  selectDate: 'Select Date',
  numberOfGuests: 'Number of Guests',
  guestsLabel: 'Guests',
  totalPrice: 'Total Price',
  payOnArrival: 'Pay on Arrival — No online payment required',
  confirmBooking: 'Confirm Booking',
  whatsIncluded: "What's Included",
  itinerary: 'Itinerary',
  overview: 'Overview',
  tourOverview: 'Tour Overview',
  itineraryDetails:
    'Hotel pickup, guided visit with licensed Egyptologist, and comfortable return transfer.',
  includedDetails:
    'Private air-conditioned transport, professional guide, bottled water, and assistance throughout.',
  bookingConfirmedTitle: 'Booking Request Received',
  bookingConfirmedDesc:
    'We have recorded your booking details and our team will confirm shortly.',
  bookAnother: 'Book Another',
  contactSubtitle:
    'Have questions about custom itineraries, private Egyptologist guides, or group bookings? Reach out to our travel team anytime.',
  getInTouch: 'Get in Touch',
  responsePromise:
    'Our local travel specialists respond within 1 hour on WhatsApp and email to help tailor your Egyptian adventure.',
  phoneAndWhatsapp: 'Phone & WhatsApp',
  available247: 'Available 24/7 for active travelers',
  emailAddress: 'Email Address',
  workingHours: 'Working Hours',
  hoursValue: 'Daily: 07:00 AM – 11:00 PM (EET)',
  flexibleTitle: 'Flexible Booking & Free Consultation',
  flexibleDesc:
    'No deposit is required when inquiring or reserving standard day tours—pay on arrival directly to your guide.',
  sendMessageHeading: 'Send Us a Message',
  fullName: 'Full Name',
  fullNamePlaceholder: 'Alex Morgan',
  emailPlaceholder: 'traveler@example.com',
  whatsappOrPhone: 'WhatsApp / Phone Number',
  phonePlaceholder: '100 123 4567',
  tourOrTopic: 'Tour or Topic',
  tourPyramids: 'Pyramids of Giza',
  tourGem: 'Grand Egyptian Museum',
  tourNileCruise: 'Nile Cruise Night Cairo',
  tourSaqqara: 'Saqqara Step Pyramids',
  tourCustom: 'Custom Multi-Day Itinerary',
  yourMessage: 'Your Message',
  messagePlaceholder:
    'Tell us your preferred dates, hotel location, number of travelers, or any special requests...',
  sendMessageBtn: 'Send Message',
  sendingBtn: 'Sending...',
  whatsappTooltip: 'Click here to contact on WhatsApp',
  messageReadyTitle: 'Message Ready to Send',
  messageReadyBodyStart: 'Thank you,',
  messageReadyBodyMiddle: 'Your message regarding',
  messageReadyBodyEnd: 'has been prepared for',
  openEmailApp: 'Open Email App',
  sendAnotherMessage: 'Send Another Message',
  errSendFailed: 'Could not send message. Please try again.',
  errNetwork: 'Network error while sending message. Please try again.',
};

const TRANSLATIONS: Record<string, Dictionary> = {
  en: BASE_EN,
  'en-US': BASE_EN,
  'en-GB': BASE_EN,
  'en-AU': BASE_EN,
  'en-CA': BASE_EN,
  'en-ZA': BASE_EN,
  es: {
    ...BASE_EN,
    home: 'Inicio',
    tours: 'Tours',
    backHome: 'Volver al inicio',
    contactUs: 'Contáctanos',
    popularToursTitle: 'Tours populares',
    popularToursSubtitle: 'Explora los viajes más inolvidables de Egipto',
    discoverEgyptTreasures: 'Descubre los tesoros de Egipto',
    destinationsSubtitle: 'Desde la grandeza de las pirámides hasta la belleza del Nilo',
    perPerson: '/ persona',
    moreDetails: 'Más detalles',
    halfDay: 'Medio día',
    fullDay: 'Día completo',
    evening: 'Noche',
    locGiza: 'Guiza',
    locCairo: 'El Cairo',
    locAlexandria: 'Alejandría',
    locFayoum: 'Fayum',
    landmarkQaitbay: 'Ciudadela de Qaitbay',
    landmarkWadiElRayan: 'Wadi El Rayan',
    landmarkCairoTower: 'Torre de El Cairo',
    landmarkGizaPyramids: 'Grandes Pirámides de Guiza',
    cardGizaTitle: 'Pirámides de Guiza',
    cardGizaDesc:
      'Explora las Grandes Pirámides de Keops, Kefrén y Micerinos junto con la Gran Esfinge.',
    cardGemTitle: 'Gran Museo Egipcio',
    cardGemDesc:
      'Descubre miles de artefactos del antiguo Egipto, galerías reales y piezas monumentales.',
    cardNileTitle: 'Crucero nocturno por el Nilo en El Cairo',
    cardNileDesc:
      'Disfruta de un paseo nocturno por el Nilo en El Cairo con cena, espectáculo en vivo y vistas.',
    cardSaqqaraTitle: 'Pirámides escalonadas de Saqqara',
    cardSaqqaraDesc:
      'Visita la emblemática Pirámide Escalonada de Zoser en Saqqara, la primera gran obra en piedra.',
    bookYourTour: 'Reserva tu tour',
    selectDate: 'Selecciona la fecha',
    numberOfGuests: 'Número de viajeros',
    guestsLabel: 'Viajeros',
    totalPrice: 'Precio total',
    payOnArrival: 'Pago a la llegada — No se requiere pago en línea',
    confirmBooking: 'Confirmar reserva',
    whatsIncluded: 'Qué incluye',
    itinerary: 'Itinerario',
    overview: 'Resumen',
    tourOverview: 'Resumen del tour',
  },
  fr: {
    ...BASE_EN,
    home: 'Accueil',
    tours: 'Excursions',
    backHome: 'Retour à l’accueil',
    contactUs: 'Contactez-nous',
    popularToursTitle: 'Excursions populaires',
    popularToursSubtitle: 'Découvrez les voyages les plus inoubliables en Égypte',
    discoverEgyptTreasures: 'Découvrez les trésors de l’Égypte',
    destinationsSubtitle: 'De la grandeur des pyramides à la beauté du Nil',
    perPerson: '/ personne',
    moreDetails: 'Plus de détails',
    halfDay: 'Demi-journée',
    fullDay: 'Journée complète',
    evening: 'Soirée',
    locGiza: 'Gizeh',
    locCairo: 'Le Caire',
    locAlexandria: 'Alexandrie',
    locFayoum: 'Fayoum',
    landmarkQaitbay: 'Citadelle de Qaïtbay',
    landmarkWadiElRayan: 'Wadi El Rayan',
    landmarkCairoTower: 'Tour du Caire',
    landmarkGizaPyramids: 'Grandes Pyramides de Gizeh',
    cardGizaTitle: 'Pyramides de Gizeh',
    cardGizaDesc:
      'Explorez les grandes pyramides de Khéops, Khéphren et Mykérinos ainsi que le Grand Sphinx.',
    cardGemTitle: 'Grand Musée égyptien',
    cardGemDesc:
      'Découvrez des milliers d’objets de l’Égypte antique, des galeries royales et des trésors.',
    cardNileTitle: 'Croisière nocturne sur le Nil au Caire',
    cardNileDesc:
      'Profitez d’une soirée sur le Nil au Caire avec dîner, animation en direct et vue sur la ville.',
    cardSaqqaraTitle: 'Pyramides à degrés de Saqqarah',
    cardSaqqaraDesc:
      'Visitez la célèbre pyramide à degrés de Djéser à Saqqarah, premier grand édifice en pierre.',
    bookYourTour: 'Réserver votre excursion',
    selectDate: 'Choisir la date',
    numberOfGuests: 'Nombre de voyageurs',
    guestsLabel: 'Voyageurs',
    totalPrice: 'Prix total',
    payOnArrival: 'Paiement sur place — Aucun paiement en ligne requis',
    confirmBooking: 'Confirmer la réservation',
    whatsIncluded: 'Ce qui est inclus',
    itinerary: 'Itinéraire',
    overview: 'Aperçu',
    tourOverview: 'Aperçu de l’excursion',
  },
  it: {
    ...BASE_EN,
    home: 'Home',
    tours: 'Tour',
    backHome: 'Torna alla home',
    contactUs: 'Contattaci',
    popularToursTitle: 'Tour popolari',
    popularToursSubtitle: 'Esplora i viaggi più indimenticabili in Egitto',
    discoverEgyptTreasures: 'Scopri i tesori dell’Egitto',
    destinationsSubtitle: 'Dalla grandezza delle piramidi alla bellezza del Nilo',
    perPerson: '/ persona',
    moreDetails: 'Più dettagli',
    halfDay: 'Mezza giornata',
    fullDay: 'Giornata intera',
    evening: 'Sera',
    locGiza: 'Giza',
    locCairo: 'Il Cairo',
    locAlexandria: 'Alessandria',
    locFayoum: 'Fayyum',
    landmarkQaitbay: 'Cittadella di Qaitbay',
    landmarkWadiElRayan: 'Wadi El Rayan',
    landmarkCairoTower: 'Torre del Cairo',
    landmarkGizaPyramids: 'Grandi Piramidi di Giza',
    cardGizaTitle: 'Piramidi di Giza',
    cardGizaDesc:
      'Esplora le grandi piramidi di Cheope, Chefren e Micerino insieme alla Grande Sfinge.',
    cardGemTitle: 'Grande Museo Egizio',
    cardGemDesc:
      'Scopri migliaia di reperti dell’antico Egitto, gallerie reali e tesori monumentali.',
    cardNileTitle: 'Crociera serale sul Nilo al Cairo',
    cardNileDesc:
      'Goditi una crociera serale sul Nilo al Cairo con cena, intrattenimento dal vivo e panorami.',
    cardSaqqaraTitle: 'Piramidi a gradoni di Saqqara',
    cardSaqqaraDesc:
      'Visita l’iconica piramide a gradoni di Djoser a Saqqara, prima grande costruzione in pietra.',
    bookYourTour: 'Prenota il tuo tour',
    selectDate: 'Seleziona data',
    numberOfGuests: 'Numero di ospiti',
    guestsLabel: 'Ospiti',
    totalPrice: 'Prezzo totale',
    payOnArrival: 'Pagamento all’arrivo — Nessun pagamento online richiesto',
    confirmBooking: 'Conferma prenotazione',
    whatsIncluded: 'Cosa è incluso',
    itinerary: 'Itinerario',
    overview: 'Panoramica',
    tourOverview: 'Panoramica del tour',
  },
  de: {
    ...BASE_EN,
    home: 'Startseite',
    tours: 'Touren',
    backHome: 'Zurück zur Startseite',
    contactUs: 'Kontakt',
    popularToursTitle: 'Beliebte Touren',
    popularToursSubtitle: 'Erlebe die unvergesslichsten Reisen in Ägypten',
    discoverEgyptTreasures: 'Entdecke die Schätze Ägyptens',
    destinationsSubtitle: 'Von der Größe der Pyramiden bis zur Schönheit des Nils',
    perPerson: '/ Person',
    moreDetails: 'Mehr Details',
    halfDay: 'Halber Tag',
    fullDay: 'Ganzer Tag',
    evening: 'Abend',
    locGiza: 'Gizeh',
    locCairo: 'Kairo',
    locAlexandria: 'Alexandria',
    locFayoum: 'Fayum',
    landmarkQaitbay: 'Zitadelle von Qaitbay',
    landmarkWadiElRayan: 'Wadi El Rayan',
    landmarkCairoTower: 'Kairo-Turm',
    landmarkGizaPyramids: 'Große Pyramiden von Gizeh',
    cardGizaTitle: 'Pyramiden von Gizeh',
    cardGizaDesc:
      'Erkunde die großen Pyramiden von Cheops, Chephren und Mykerinos sowie die Große Sphinx.',
    cardGemTitle: 'Großes Ägyptisches Museum',
    cardGemDesc:
      'Entdecke tausende altägyptische Artefakte, königliche Galerien und monumentale Schätze.',
    cardNileTitle: 'Abendliche Nilkreuzfahrt in Kairo',
    cardNileDesc:
      'Genieße eine Abendfahrt auf dem Nil in Kairo mit Abendessen, Live-Programm und Ausblick.',
    cardSaqqaraTitle: 'Stufenpyramiden von Sakkara',
    cardSaqqaraDesc:
      'Besuche die berühmte Stufenpyramide des Djoser in Sakkara, den ältesten Steinbau Ägyptens.',
    bookYourTour: 'Tour buchen',
    selectDate: 'Datum wählen',
    numberOfGuests: 'Anzahl der Gäste',
    guestsLabel: 'Gäste',
    totalPrice: 'Gesamtpreis',
    payOnArrival: 'Zahlung vor Ort — Keine Online-Zahlung erforderlich',
    confirmBooking: 'Buchung bestätigen',
    whatsIncluded: 'Inklusivleistungen',
    itinerary: 'Reiseverlauf',
    overview: 'Überblick',
    tourOverview: 'Tour-Überblick',
  },
  pt: {
    ...BASE_EN,
    home: 'Início',
    tours: 'Passeios',
    backHome: 'Voltar ao início',
    contactUs: 'Fale conosco',
    popularToursTitle: 'Passeios populares',
    popularToursSubtitle: 'Explore as jornadas mais inesquecíveis do Egito',
    discoverEgyptTreasures: 'Descubra os tesouros do Egito',
    destinationsSubtitle: 'Da grandeza das pirâmides à beleza do Nilo',
    perPerson: '/ pessoa',
    moreDetails: 'Mais detalhes',
    halfDay: 'Meio dia',
    fullDay: 'Dia inteiro',
    evening: 'Noite',
    locGiza: 'Gizé',
    locCairo: 'Cairo',
    locAlexandria: 'Alexandria',
    locFayoum: 'Faium',
    landmarkQaitbay: 'Cidadela de Qaitbay',
    landmarkWadiElRayan: 'Wadi El Rayan',
    landmarkCairoTower: 'Torre do Cairo',
    landmarkGizaPyramids: 'Grandes Pirâmides de Gizé',
    cardGizaTitle: 'Pirâmides de Gizé',
    cardGizaDesc:
      'Explore as grandes pirâmides de Quéops, Quéfren e Miquerinos junto com a Grande Esfinge.',
    cardGemTitle: 'Grande Museu Egípcio',
    cardGemDesc:
      'Descubra milhares de artefatos do antigo Egito, galerias reais e tesouros monumentais.',
    cardNileTitle: 'Cruzeiro noturno no Nilo no Cairo',
    cardNileDesc:
      'Aproveite um passeio noturno pelo Nilo no Cairo com jantar, entretenimento ao vivo e vistas.',
    cardSaqqaraTitle: 'Pirâmides de degraus de Saqqara',
    cardSaqqaraDesc:
      'Visite a icônica pirâmide de degraus de Djoser em Saqqara, marco da arquitetura em pedra.',
    bookYourTour: 'Reservar passeio',
    selectDate: 'Selecionar data',
    numberOfGuests: 'Número de hóspedes',
    guestsLabel: 'Hóspedes',
    totalPrice: 'Preço total',
    payOnArrival: 'Pague na chegada — Sem pagamento online',
    confirmBooking: 'Confirmar reserva',
    whatsIncluded: 'O que está incluído',
    itinerary: 'Roteiro',
    overview: 'Visão geral',
    tourOverview: 'Visão geral do passeio',
  },
  ru: {
    ...BASE_EN,
    home: 'Главная',
    tours: 'Туры',
    backHome: 'На главную',
    contactUs: 'Связаться с нами',
    popularToursTitle: 'Популярные туры',
    popularToursSubtitle: 'Откройте самые незабываемые путешествия по Египту',
    discoverEgyptTreasures: 'Откройте сокровища Египта',
    destinationsSubtitle: 'От величия пирамид до красоты Нила',
    perPerson: '/ чел.',
    moreDetails: 'Подробнее',
    halfDay: 'Полдня',
    fullDay: 'Весь день',
    evening: 'Вечер',
    locGiza: 'Гиза',
    locCairo: 'Каир',
    locAlexandria: 'Александрия',
    locFayoum: 'Файюм',
    landmarkQaitbay: 'Цитадель Кайт-Бея',
    landmarkWadiElRayan: 'Вади-эль-Райян',
    landmarkCairoTower: 'Каирская телебашня',
    landmarkGizaPyramids: 'Великие пирамиды Гизы',
    cardGizaTitle: 'Пирамиды Гизы',
    cardGizaDesc:
      'Осмотрите великие пирамиды Хеопса, Хефрена и Микерина, а также Большого Сфинкса.',
    cardGemTitle: 'Большой Египетский музей',
    cardGemDesc:
      'Узнайте о тысячах древнеегипетских артефактов, царских залах и уникальных экспонатах.',
    cardNileTitle: 'Вечерний круиз по Нилу в Каире',
    cardNileDesc:
      'Насладитесь вечерней прогулкой по Нилу в Каире с ужином, живой программой и огнями города.',
    cardSaqqaraTitle: 'Ступенчатые пирамиды Саккары',
    cardSaqqaraDesc:
      'Посетите знаменитую ступенчатую пирамиду Джосера в Саккаре — древнейшее каменное сооружение.',
    bookYourTour: 'Забронировать тур',
    selectDate: 'Выберите дату',
    numberOfGuests: 'Количество гостей',
    guestsLabel: 'Гостей',
    totalPrice: 'Итоговая цена',
    payOnArrival: 'Оплата на месте — Онлайн-оплата не требуется',
    confirmBooking: 'Подтвердить бронь',
    whatsIncluded: 'Что включено',
    itinerary: 'Маршрут',
    overview: 'Обзор',
    tourOverview: 'Обзор тура',
  },
  'zh-CN': {
    ...BASE_EN,
    home: '首页',
    tours: '行程',
    backHome: '返回首页',
    contactUs: '联系我们',
    popularToursTitle: '热门行程',
    popularToursSubtitle: '探索埃及最令人难忘的旅程',
    discoverEgyptTreasures: '探索埃及瑰宝',
    destinationsSubtitle: '从宏伟的金字塔到迷人的尼罗河',
    perPerson: '/ 人',
    moreDetails: '查看详情',
    halfDay: '半日游',
    fullDay: '全天游',
    evening: '夜游',
    locGiza: '吉萨',
    locCairo: '开罗',
    locAlexandria: '亚历山大',
    locFayoum: '法尤姆',
    landmarkQaitbay: '凯特贝城堡',
    landmarkWadiElRayan: '瓦迪拉扬',
    landmarkCairoTower: '开罗塔',
    landmarkGizaPyramids: '吉萨大金字塔',
    cardGizaTitle: '吉萨金字塔',
    cardGizaDesc: '探访胡夫、卡夫拉和门卡乌拉三大金字塔以及宏伟的狮身人面像。',
    cardGemTitle: '大埃及博物馆',
    cardGemDesc: '欣赏数千件古埃及文物、皇家展厅与震撼人心的历史珍宝。',
    cardNileTitle: '开罗尼罗河夜游',
    cardNileDesc: '在开罗体验尼罗河晚间游船，尽享晚餐、现场演出与河岸夜景。',
    cardSaqqaraTitle: '萨卡拉阶梯金字塔',
    cardSaqqaraDesc: '参观萨卡拉标志性的左塞尔阶梯金字塔，感受早期巨型石砌建筑的魅力。',
    bookYourTour: '预订行程',
    selectDate: '选择日期',
    numberOfGuests: '出行人数',
    guestsLabel: '位客人',
    totalPrice: '总价',
    payOnArrival: '到店支付 — 无需在线付款',
    confirmBooking: '确认预订',
    whatsIncluded: '包含内容',
    itinerary: '行程安排',
    overview: '概览',
    tourOverview: '行程概览',
  },
  tr: {
    ...BASE_EN,
    home: 'Ana Sayfa',
    tours: 'Turlar',
    backHome: 'Ana Sayfaya Dön',
    contactUs: 'İletişim',
    popularToursTitle: 'Popüler Turlar',
    popularToursSubtitle: 'Mısır’daki en unutulmaz rotaları keşfedin',
    discoverEgyptTreasures: 'Mısır’ın Hazinelerini Keşfedin',
    destinationsSubtitle: 'Piramitlerin görkeminden Nil’in güzelliğine',
    perPerson: '/ kişi',
    moreDetails: 'Detaylar',
    halfDay: 'Yarım Gün',
    fullDay: 'Tam Gün',
    evening: 'Akşam',
    locGiza: 'Giza',
    locCairo: 'Kahire',
    locAlexandria: 'İskenderiye',
    locFayoum: 'Feyyum',
    landmarkQaitbay: 'Kayıtbay Kalesi',
    landmarkWadiElRayan: 'Vadi El Rayan',
    landmarkCairoTower: 'Kahire Kulesi',
    landmarkGizaPyramids: 'Büyük Giza Piramitleri',
    cardGizaTitle: 'Giza Piramitleri',
    cardGizaDesc:
      'Keops, Kefren ve Mikerinos piramitleri ile Büyük Sfenks’i yakından keşfedin.',
    cardGemTitle: 'Büyük Mısır Müzesi',
    cardGemDesc:
      'Binlerce antik Mısır eserini, kraliyet galerilerini ve eşsiz hazineleri görün.',
    cardNileTitle: 'Kahire’de Akşam Nil Tekne Turu',
    cardNileDesc:
      'Akşam yemeği, canlı gösteriler ve şehir manzarası eşliğinde Nil’de gece turu yapın.',
    cardSaqqaraTitle: 'Sakkara Basamaklı Piramitleri',
    cardSaqqaraDesc:
      'Mısır’daki ilk anıtsal taş yapılardan biri olan Sakkara’daki Zoser Piramidi’ni gezin.',
    bookYourTour: 'Tur Rezervasyonu',
    selectDate: 'Tarih Seçin',
    numberOfGuests: 'Misafir Sayısı',
    guestsLabel: 'Misafir',
    totalPrice: 'Toplam Tutar',
    payOnArrival: 'Varışta Ödeme — Online ödeme gerekmez',
    confirmBooking: 'Rezervasyonu Onayla',
    whatsIncluded: 'Neler Dahil',
    itinerary: 'Gezi Programı',
    overview: 'Genel Bakış',
    tourOverview: 'Tur Genel Bakışı',
  },
  ar: {
    ...BASE_EN,
    home: 'الرئيسية',
    tours: 'الرحلات',
    backHome: 'العودة إلى الرئيسية',
    contactUs: 'تواصل معنا',
    popularToursTitle: 'الرحلات الأكثر طلباً',
    popularToursSubtitle: 'استكشف أروع الرحلات التي لا تُنسى في مصر',
    discoverEgyptTreasures: 'اكتشف كنوز مصر',
    destinationsSubtitle: 'من عظمة الأهرامات إلى جمال النيل',
    perPerson: '/ للفرد',
    moreDetails: 'المزيد من التفاصيل',
    halfDay: 'نصف يوم',
    fullDay: 'يوم كامل',
    evening: 'مسائية',
    locGiza: 'الجيزة',
    locCairo: 'القاهرة',
    locAlexandria: 'الإسكندرية',
    locFayoum: 'الفيوم',
    landmarkQaitbay: 'قلعة قايتباي',
    landmarkWadiElRayan: 'وادي الريان',
    landmarkCairoTower: 'برج القاهرة',
    landmarkGizaPyramids: 'أهرامات الجيزة الكبرى',
    cardGizaTitle: 'أهرامات الجيزة',
    cardGizaDesc:
      'استكشف أهرامات خوفو وخفرع ومنقرع الكبرى مع تمثال أبو الهول العظيم.',
    cardGemTitle: 'المتحف المصري الكبير',
    cardGemDesc:
      'اكتشف آلاف القطع الأثرية المصرية القديمة والقاعات الملكية والكنوز الخالدة.',
    cardNileTitle: 'رحلة النيل الليلية في القاهرة',
    cardNileDesc:
      'استمتع بجولة مسائية في نهر النيل بالقاهرة مع العشاء والعروض الحية وإطلالات المدينة.',
    cardSaqqaraTitle: 'أهرامات سقارة المدرجة',
    cardSaqqaraDesc:
      'قم بزيارة هرم زوسر المدرج الشهير في سقارة، أقدم بناء حجري ضخم في مصر.',
    bookYourTour: 'احجز رحلتك',
    selectDate: 'اختر التاريخ',
    numberOfGuests: 'عدد الضيوف',
    guestsLabel: 'الضيوف',
    totalPrice: 'السعر الإجمالي',
    payOnArrival: 'الدفع عند الوصول — لا يلزم الدفع عبر الإنترنت',
    confirmBooking: 'تأكيد الحجز',
    whatsIncluded: 'ما الذي يشمله العرض',
    itinerary: 'برنامج الرحلة',
    overview: 'نظرة عامة',
    tourOverview: 'نظرة عامة على الرحلة',
    itineraryDetails:
      'الاستقبال من الفندق، جولة برفقة مرشد سياحي معتمد، وتوصيل مريح للعودة.',
    includedDetails:
      'انتقالات خاصة مكيفة، مرشد متخصص، مياه معدنية، ومتابعة مستمرة طوال الرحلة.',
    bookingConfirmedTitle: 'تم استلام طلب الحجز',
    bookingConfirmedDesc:
      'تم تسجيل بيانات حجزك وسيتواصل معك فريقنا قريباً للتأكيد.',
    bookAnother: 'حجز آخر',
    contactSubtitle:
      'هل لديك أسئلة حول البرامج السياحية المخصصة أو المرشدين أو الحجوزات الجماعية؟ تواصل مع فريقنا في أي وقت.',
    getInTouch: 'بيانات التواصل',
    responsePromise:
      'يرد متخصصو السفر لدينا خلال أقل من ساعة عبر واتساب والبريد الإلكتروني لمساعدتك في تنسيق رحلتك في مصر.',
    phoneAndWhatsapp: 'الهاتف وواتساب',
    available247: 'متاح على مدار الساعة للمسافرين',
    emailAddress: 'البريد الإلكتروني',
    workingHours: 'ساعات العمل',
    hoursValue: 'يومياً: 07:00 صباحاً – 11:00 مساءً (توقيت مصر)',
    flexibleTitle: 'حجز مرن واستشارة مجانية',
    flexibleDesc:
      'لا يُشترط دفع عربون عند الاستفسار أو حجز الرحلات اليومية القياسية — الدفع عند الوصول مباشرة للمرشد.',
    sendMessageHeading: 'أرسل لنا رسالة',
    fullName: 'الاسم الكامل',
    fullNamePlaceholder: 'أحمد محمود',
    emailPlaceholder: 'traveler@example.com',
    whatsappOrPhone: 'رقم واتساب / الهاتف',
    phonePlaceholder: '100 123 4567',
    tourOrTopic: 'الرحلة أو الموضوع',
    tourPyramids: 'أهرامات الجيزة',
    tourGem: 'المتحف المصري الكبير',
    tourNileCruise: 'رحلة النيل الليلية في القاهرة',
    tourSaqqara: 'أهرامات سقارة المدرجة',
    tourCustom: 'برنامج سياحي مخصص لعدة أيام',
    yourMessage: 'رسالتك',
    messagePlaceholder:
      'أخبرنا بالتواريخ المفضلة وموقع الفندق وعدد المسافرين أو أي طلبات خاصة...',
    sendMessageBtn: 'إرسال الرسالة',
    sendingBtn: 'جارٍ الإرسال...',
    whatsappTooltip: 'اضغط هنا للتواصل عبر واتساب',
    messageReadyTitle: 'الرسالة جاهزة للإرسال',
    messageReadyBodyStart: 'شكراً لك،',
    messageReadyBodyMiddle: 'تم تجهيز رسالتك بخصوص',
    messageReadyBodyEnd: 'وإرسالها إلى',
    openEmailApp: 'فتح تطبيق البريد',
    sendAnotherMessage: 'إرسال رسالة أخرى',
    errSendFailed: 'تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى.',
    errNetwork:
      'حدث خطأ في الشبكة أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.',
  },
};

interface LanguageContextValue {
  language: LanguageOption;
  setLanguageById: (id: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: LANGUAGES[0],
  setLanguageById: () => {},
  t: (key) => BASE_EN[key] || '',
});

const STORAGE_KEY = 'site_language_id';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [languageId, setLanguageId] = useState<string>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && LANGUAGES.some((item) => item.id === saved)) {
        setLanguageId(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const currentLang =
    LANGUAGES.find((item) => item.id === languageId) || LANGUAGES[0];

  useEffect(() => {
    document.documentElement.lang = currentLang.code;
    document.documentElement.dir = currentLang.dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, currentLang.id);
    } catch {
      // Ignore storage errors
    }
  }, [currentLang]);

  const setLanguageById = (id: string) => {
    if (LANGUAGES.some((item) => item.id === id)) {
      setLanguageId(id);
    }
  };

  const t = (key: string) => {
    const langDict = TRANSLATIONS[currentLang.id] || BASE_EN;
    return langDict[key] ?? BASE_EN[key] ?? '';
  };

  return (
    <LanguageContext.Provider
      value={{ language: currentLang, setLanguageById, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
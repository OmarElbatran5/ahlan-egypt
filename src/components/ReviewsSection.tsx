'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MessageSquarePlus,
  Quote,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface ReviewItem {
  id: string;
  name: string;
  country: string;
  rating: number;
  comment: string;
  date: string;
}

type LangKey =
  | 'en'
  | 'es'
  | 'fr'
  | 'it'
  | 'de'
  | 'pt'
  | 'ru'
  | 'zh'
  | 'tr'
  | 'ar';

interface ReviewsCopy {
  badge: string;
  titlePrefix: string;
  titleGold: string;
  subtitle: string;
  submittedToast: string;
  emptyTitle: string;
  emptySubtitle: string;
  exceptional: string;
  excellent: string;
  rated: string;
  reviewSingular: string;
  reviewPlural: string;
  writeReview: string;
  verifiedTraveler: string;
  more: string;
  moreReviews: (count: number) => string;
  showLess: string;
  modalTitle: string;
  modalSubtitle: string;
  closeModal: string;
  closeFullReview: string;
  yourName: string;
  namePlaceholder: string;
  countryCity: string;
  countryPlaceholder: string;
  ratingLabel: string;
  ratingLabels: Record<number, string>;
  yourReview: string;
  chars: string;
  reviewPlaceholder: string;
  cancel: string;
  submit: string;
  errMissing: string;
  errCountry: string;
  defaultCountryFallback: string;
}

const COPY_BY_LANG: Record<LangKey, ReviewsCopy> = {
  en: {
    badge: 'Verified Reviews',
    titlePrefix: 'Loved Across',
    titleGold: 'Egypt',
    subtitle: 'Real stories from travelers exploring Egypt with AhlanEgypt.',
    submittedToast: 'Thank you — your review is now live.',
    emptyTitle: 'No reviews yet',
    emptySubtitle: 'Be the first traveler to share your AhlanEgypt experience.',
    exceptional: 'Exceptional',
    excellent: 'Excellent',
    rated: 'Rated',
    reviewSingular: 'review',
    reviewPlural: 'reviews',
    writeReview: 'Write a review',
    verifiedTraveler: 'Verified Traveler',
    more: 'More',
    moreReviews: (count) => `More (${count} more)`,
    showLess: 'Show less',
    modalTitle: 'Write a Review',
    modalSubtitle: 'Your feedback helps future travelers plan their trip.',
    closeModal: 'Close review modal',
    closeFullReview: 'Close full review',
    yourName: 'Your Name *',
    namePlaceholder: 'e.g. Omar H.',
    countryCity: 'Country / City',
    countryPlaceholder: 'United States, Egypt...',
    ratingLabel: 'Rating',
    ratingLabels: { 5: 'Outstanding', 4: 'Great', 3: 'Good', 2: 'Fair', 1: 'Needs work' },
    yourReview: 'Your Review *',
    chars: 'chars',
    reviewPlaceholder: 'Share highlights from your guide, transfers, or Nile cruise...',
    cancel: 'Cancel',
    submit: 'Submit Review',
    errMissing: 'Please enter your name and review.',
    errCountry: 'Please enter a valid country or city name (letters only, no numbers).',
    defaultCountryFallback: 'Egypt',
  },
  es: {
    badge: 'Reseñas verificadas',
    titlePrefix: 'Amado en todo',
    titleGold: 'Egipto',
    subtitle: 'Historias reales de viajeros que exploran Egipto con AhlanEgypt.',
    submittedToast: 'Gracias — tu reseña ya está publicada.',
    emptyTitle: 'Aún no hay reseñas',
    emptySubtitle: 'Sé el primero en compartir tu experiencia con AhlanEgypt.',
    exceptional: 'Excepcional',
    excellent: 'Excelente',
    rated: 'Valorado',
    reviewSingular: 'reseña',
    reviewPlural: 'reseñas',
    writeReview: 'Escribir reseña',
    verifiedTraveler: 'Viajero verificado',
    more: 'Más',
    moreReviews: (count) => `Más (${count} más)`,
    showLess: 'Mostrar menos',
    modalTitle: 'Escribir una reseña',
    modalSubtitle: 'Tu opinión ayuda a futuros viajeros a planificar su viaje.',
    closeModal: 'Cerrar ventana de reseña',
    closeFullReview: 'Cerrar reseña completa',
    yourName: 'Tu nombre *',
    namePlaceholder: 'ej. Omar H.',
    countryCity: 'País / Ciudad',
    countryPlaceholder: 'Estados Unidos, Egipto...',
    ratingLabel: 'Calificación',
    ratingLabels: { 5: 'Sobresaliente', 4: 'Genial', 3: 'Bueno', 2: 'Regular', 1: 'Bajo' },
    yourReview: 'Tu reseña *',
    chars: 'caracteres',
    reviewPlaceholder: 'Comparte lo mejor de tu guía, traslados o crucero por el Nilo...',
    cancel: 'Cancelar',
    submit: 'Enviar reseña',
    errMissing: 'Por favor ingresa tu nombre y reseña.',
    errCountry: 'Ingresa un país o ciudad válido (solo letras, sin números).',
    defaultCountryFallback: 'Egipto',
  },
  fr: {
    badge: 'Avis vérifiés',
    titlePrefix: 'Apprécié dans toute',
    titleGold: "l'Égypte",
    subtitle: "Témoignages réels de voyageurs découvrant l'Égypte avec AhlanEgypt.",
    submittedToast: 'Merci — votre avis est maintenant en ligne.',
    emptyTitle: 'Aucun avis pour le moment',
    emptySubtitle: 'Soyez le premier voyageur à partager votre expérience AhlanEgypt.',
    exceptional: 'Exceptionnel',
    excellent: 'Excellent',
    rated: 'Noté',
    reviewSingular: 'avis',
    reviewPlural: 'avis',
    writeReview: 'Écrire un avis',
    verifiedTraveler: 'Voyageur vérifié',
    more: 'Plus',
    moreReviews: (count) => `Plus (${count} de plus)`,
    showLess: 'Voir moins',
    modalTitle: 'Écrire un avis',
    modalSubtitle: 'Votre retour aide les futurs voyageurs à préparer leur séjour.',
    closeModal: "Fermer la fenêtre d'avis",
    closeFullReview: "Fermer l'avis complet",
    yourName: 'Votre nom *',
    namePlaceholder: 'ex. Omar H.',
    countryCity: 'Pays / Ville',
    countryPlaceholder: 'États-Unis, Égypte...',
    ratingLabel: 'Note',
    ratingLabels: { 5: 'Remarquable', 4: 'Très bien', 3: 'Bien', 2: 'Correct', 1: 'À améliorer' },
    yourReview: 'Votre avis *',
    chars: 'caract.',
    reviewPlaceholder: 'Partagez vos impressions sur le guide, les transferts ou la croisière...',
    cancel: 'Annuler',
    submit: "Publier l'avis",
    errMissing: 'Veuillez saisir votre nom et votre avis.',
    errCountry: 'Veuillez saisir un pays ou une ville valide (lettres uniquement).',
    defaultCountryFallback: 'Égypte',
  },
  it: {
    badge: 'Recensioni verificate',
    titlePrefix: 'Amato in tutto',
    titleGold: "l'Egitto",
    subtitle: "Storie reali di viaggiatori che scoprono l'Egitto con AhlanEgypt.",
    submittedToast: 'Grazie — la tua recensione è ora online.',
    emptyTitle: 'Nessuna recensione ancora',
    emptySubtitle: 'Condividi per primo la tua esperienza con AhlanEgypt.',
    exceptional: 'Eccezionale',
    excellent: 'Eccellente',
    rated: 'Valutato',
    reviewSingular: 'recensione',
    reviewPlural: 'recensioni',
    writeReview: 'Scrivi recensione',
    verifiedTraveler: 'Viaggiatore verificato',
    more: 'Altro',
    moreReviews: (count) => `Altro (${count} in più)`,
    showLess: 'Mostra meno',
    modalTitle: 'Scrivi una recensione',
    modalSubtitle: 'Il tuo feedback aiuta altri viaggiatori a organizzare il viaggio.',
    closeModal: 'Chiudi modale recensione',
    closeFullReview: 'Chiudi recensione completa',
    yourName: 'Il tuo nome *',
    namePlaceholder: 'es. Omar H.',
    countryCity: 'Paese / Città',
    countryPlaceholder: 'Stati Uniti, Egitto...',
    ratingLabel: 'Valutazione',
    ratingLabels: { 5: 'Straordinario', 4: 'Ottimo', 3: 'Buono', 2: 'Discreto', 1: 'Scarso' },
    yourReview: 'La tua recensione *',
    chars: 'caratteri',
    reviewPlaceholder: 'Racconta la tua esperienza con guida, trasferimenti o crociera...',
    cancel: 'Annulla',
    submit: 'Invia recensione',
    errMissing: 'Inserisci nome e recensione.',
    errCountry: 'Inserisci un paese o una città valido (solo lettere).',
    defaultCountryFallback: 'Egitto',
  },
  de: {
    badge: 'Verifizierte Bewertungen',
    titlePrefix: 'Beliebt in ganz',
    titleGold: 'Ägypten',
    subtitle: 'Echte Berichte von Reisenden, die Ägypten mit AhlanEgypt entdecken.',
    submittedToast: 'Danke — deine Bewertung ist jetzt live.',
    emptyTitle: 'Noch keine Bewertungen',
    emptySubtitle: 'Teile als Erster deine Erfahrungen mit AhlanEgypt.',
    exceptional: 'Hervorragend',
    excellent: 'Ausgezeichnet',
    rated: 'Bewertet',
    reviewSingular: 'Bewertung',
    reviewPlural: 'Bewertungen',
    writeReview: 'Bewertung schreiben',
    verifiedTraveler: 'Verifizierter Gast',
    more: 'Mehr',
    moreReviews: (count) => `Mehr (${count} weitere)`,
    showLess: 'Weniger anzeigen',
    modalTitle: 'Bewertung schreiben',
    modalSubtitle: 'Dein Feedback hilft anderen Reisenden bei der Planung.',
    closeModal: 'Bewertungsfenster schließen',
    closeFullReview: 'Vollständige Bewertung schließen',
    yourName: 'Dein Name *',
    namePlaceholder: 'z. B. Omar H.',
    countryCity: 'Land / Stadt',
    countryPlaceholder: 'USA, Ägypten...',
    ratingLabel: 'Bewertung',
    ratingLabels: { 5: 'Herausragend', 4: 'Sehr gut', 3: 'Gut', 2: 'Geht so', 1: 'Schwach' },
    yourReview: 'Deine Bewertung *',
    chars: 'Zeichen',
    reviewPlaceholder: 'Teile deine Eindrücke zu Guide, Transfers oder Nilkreuzfahrt...',
    cancel: 'Abbrechen',
    submit: 'Absenden',
    errMissing: 'Bitte Name und Bewertung eingeben.',
    errCountry: 'Bitte ein gültiges Land oder eine Stadt angeben (nur Buchstaben).',
    defaultCountryFallback: 'Ägypten',
  },
  pt: {
    badge: 'Avaliações verificadas',
    titlePrefix: 'Amado em todo o',
    titleGold: 'Egito',
    subtitle: 'Relatos reais de viajantes explorando o Egito com a AhlanEgypt.',
    submittedToast: 'Obrigado — sua avaliação já está no ar.',
    emptyTitle: 'Ainda não há avaliações',
    emptySubtitle: 'Seja o primeiro a compartilhar sua experiência com a AhlanEgypt.',
    exceptional: 'Excepcional',
    excellent: 'Excelente',
    rated: 'Avaliado',
    reviewSingular: 'avaliação',
    reviewPlural: 'avaliações',
    writeReview: 'Escrever avaliação',
    verifiedTraveler: 'Viajante verificado',
    more: 'Mais',
    moreReviews: (count) => `Mais (${count} restantes)`,
    showLess: 'Mostrar menos',
    modalTitle: 'Escrever uma avaliação',
    modalSubtitle: 'Seu comentário ajuda outros viajantes a planejar a viagem.',
    closeModal: 'Fechar janela de avaliação',
    closeFullReview: 'Fechar avaliação completa',
    yourName: 'Seu nome *',
    namePlaceholder: 'ex. Omar H.',
    countryCity: 'País / Cidade',
    countryPlaceholder: 'Estados Unidos, Egito...',
    ratingLabel: 'Nota',
    ratingLabels: { 5: 'Excepcional', 4: 'Ótimo', 3: 'Bom', 2: 'Regular', 1: 'Ruim' },
    yourReview: 'Sua avaliação *',
    chars: 'caract.',
    reviewPlaceholder: 'Compartilhe destaques do guia, traslados ou cruzeiro no Nilo...',
    cancel: 'Cancelar',
    submit: 'Enviar avaliação',
    errMissing: 'Preencha seu nome e avaliação.',
    errCountry: 'Digite um país ou cidade válido (apenas letras).',
    defaultCountryFallback: 'Egito',
  },
  ru: {
    badge: 'Проверенные отзывы',
    titlePrefix: 'Выбирают по всему',
    titleGold: 'Египту',
    subtitle: 'Реальные истории путешественников, открывающих Египет с AhlanEgypt.',
    submittedToast: 'Спасибо — ваш отзыв опубликован.',
    emptyTitle: 'Отзывов пока нет',
    emptySubtitle: 'Будьте первым, кто поделится впечатлением об AhlanEgypt.',
    exceptional: 'Исключительно',
    excellent: 'Отлично',
    rated: 'Оценка',
    reviewSingular: 'отзыв',
    reviewPlural: 'отзывов',
    writeReview: 'Написать отзыв',
    verifiedTraveler: 'Проверенный гость',
    more: 'Ещё',
    moreReviews: (count) => `Ещё (${count})`,
    showLess: 'Свернуть',
    modalTitle: 'Написать отзыв',
    modalSubtitle: 'Ваш отзыв поможет другим путешественникам спланировать поездку.',
    closeModal: 'Закрыть окно отзыва',
    closeFullReview: 'Закрыть полный отзыв',
    yourName: 'Ваше имя *',
    namePlaceholder: 'напр. Омар Х.',
    countryCity: 'Страна / Город',
    countryPlaceholder: 'США, Египет...',
    ratingLabel: 'Оценка',
    ratingLabels: { 5: 'Великолепно', 4: 'Отлично', 3: 'Хорошо', 2: 'Нормально', 1: 'Слабо' },
    yourReview: 'Ваш отзыв *',
    chars: 'симв.',
    reviewPlaceholder: 'Поделитесь впечатлениями о гиде, трансфере или круизе по Нилу...',
    cancel: 'Отмена',
    submit: 'Отправить',
    errMissing: 'Введите имя и текст отзыва.',
    errCountry: 'Укажите корректную страну или город (только буквы).',
    defaultCountryFallback: 'Египет',
  },
  zh: {
    badge: '已验证评价',
    titlePrefix: '畅游',
    titleGold: '埃及',
    subtitle: '来自与 AhlanEgypt 一同探索埃及的旅行者真实评价。',
    submittedToast: '感谢您的评价，现已发布。',
    emptyTitle: '暂无评价',
    emptySubtitle: '成为第一位分享 AhlanEgypt 体验的旅行者。',
    exceptional: '卓越',
    excellent: '极佳',
    rated: '评分',
    reviewSingular: '条评价',
    reviewPlural: '条评价',
    writeReview: '写评价',
    verifiedTraveler: '已验证旅行者',
    more: '更多',
    moreReviews: (count) => `更多（还有 ${count} 条）`,
    showLess: '收起评价',
    modalTitle: '撰写评价',
    modalSubtitle: '您的反馈将帮助其他旅行者规划行程。',
    closeModal: '关闭评价弹窗',
    closeFullReview: '关闭完整评价',
    yourName: '您的姓名 *',
    namePlaceholder: '例如 Omar H.',
    countryCity: '国家 / 城市',
    countryPlaceholder: '美国、埃及...',
    ratingLabel: '评分',
    ratingLabels: { 5: '非常棒', 4: '很好', 3: '不错', 2: '一般', 1: '需改进' },
    yourReview: '您的评价 *',
    chars: '字',
    reviewPlaceholder: '分享导游、接送或尼罗河游轮体验...',
    cancel: '取消',
    submit: '提交评价',
    errMissing: '请填写姓名和评价内容。',
    errCountry: '请输入有效的国家或城市名称（仅限字母）。',
    defaultCountryFallback: '埃及',
  },
  tr: {
    badge: 'Doğrulanmış Yorumlar',
    titlePrefix: 'Tüm',
    titleGold: "Mısır'da Sevilen",
    subtitle: "AhlanEgypt ile Mısır'ı keşfeden gezginlerden gerçek hikayeler.",
    submittedToast: 'Teşekkürler — yorumunuz yayında.',
    emptyTitle: 'Henüz yorum yok',
    emptySubtitle: "AhlanEgypt deneyiminizi paylaşan ilk gezgin siz olun.",
    exceptional: 'Olağanüstü',
    excellent: 'Mükemmel',
    rated: 'Puanlandı',
    reviewSingular: 'yorum',
    reviewPlural: 'yorum',
    writeReview: 'Yorum yaz',
    verifiedTraveler: 'Doğrulanmış Gezgin',
    more: 'Daha fazla',
    moreReviews: (count) => `Daha fazla (${count} yorum daha)`,
    showLess: 'Daha az göster',
    modalTitle: 'Yorum Yaz',
    modalSubtitle: 'Geri bildiriminiz diğer gezginlere yardımcı olur.',
    closeModal: 'Yorum penceresini kapat',
    closeFullReview: 'Tam yorumu kapat',
    yourName: 'Adınız *',
    namePlaceholder: 'ör. Omar H.',
    countryCity: 'Ülke / Şehir',
    countryPlaceholder: 'ABD, Mısır...',
    ratingLabel: 'Puan',
    ratingLabels: { 5: 'Harika', 4: 'Çok iyi', 3: 'İyi', 2: 'Orta', 1: 'Zayıf' },
    yourReview: 'Yorumunuz *',
    chars: 'karakter',
    reviewPlaceholder: 'Rehber, transfer veya Nil tekne turu deneyiminizi paylaşın...',
    cancel: 'İptal',
    submit: 'Yorumu Gönder',
    errMissing: 'Lütfen adınızı ve yorumunuzu girin.',
    errCountry: 'Geçerli bir ülke veya şehir adı girin (yalnızca harf).',
    defaultCountryFallback: 'Mısır',
  },
  ar: {
    badge: 'آراء موثقة',
    titlePrefix: 'محبوب في كل',
    titleGold: 'مصر',
    subtitle: 'قصص حقيقية لمسافرين استكشفوا مصر مع أهلاً إيجيبت.',
    submittedToast: 'شكرًا لك — تم نشر تقييمك الآن.',
    emptyTitle: 'لا توجد تقييمات بعد',
    emptySubtitle: 'كن أول مسافر يشارك تجربته مع أهلاً إيجيبت.',
    exceptional: 'استثنائي',
    excellent: 'ممتاز',
    rated: 'مُقيّم',
    reviewSingular: 'تقييم',
    reviewPlural: 'تقييمات',
    writeReview: 'اكتب تقييمًا',
    verifiedTraveler: 'مسافر موثق',
    more: 'المزيد',
    moreReviews: (count) => `المزيد (${count} إضافية)`,
    showLess: 'عرض أقل',
    modalTitle: 'اكتب تقييمًا',
    modalSubtitle: 'رأيك يساعد المسافرين القادمين على التخطيط لرحلتهم.',
    closeModal: 'إغلاق نافذة التقييم',
    closeFullReview: 'إغلاق التقييم الكامل',
    yourName: 'الاسم *',
    namePlaceholder: 'مثال: عمر ح.',
    countryCity: 'الدولة / المدينة',
    countryPlaceholder: 'الولايات المتحدة، مصر...',
    ratingLabel: 'التقييم',
    ratingLabels: { 5: 'رائع جدًا', 4: 'جيد جدًا', 3: 'جيد', 2: 'مقبول', 1: 'ضعيف' },
    yourReview: 'تقييمك *',
    chars: 'حرف',
    reviewPlaceholder: 'شاركنا تجربتك مع المرشد أو الانتقالات أو رحلة النيل...',
    cancel: 'إلغاء',
    submit: 'إرسال التقييم',
    errMissing: 'يرجى إدخال الاسم والتقييم.',
    errCountry: 'يرجى إدخال اسم دولة أو مدينة صحيح (حروف فقط).',
    defaultCountryFallback: 'مصر',
  },
};

function resolveLangKey(rawId?: string, rawCode?: string): LangKey {
  const value = `${rawCode ?? ''} ${rawId ?? ''}`.toLowerCase();
  if (value.includes('ar') || value.includes('arabic')) return 'ar';
  if (value.includes('es') || value.includes('spanish') || value.includes('espanol')) return 'es';
  if (value.includes('fr') || value.includes('french') || value.includes('francais')) return 'fr';
  if (value.includes('it') || value.includes('italian') || value.includes('italiano')) return 'it';
  if (value.includes('de') || value.includes('german') || value.includes('deutsch')) return 'de';
  if (value.includes('pt') || value.includes('portuguese') || value.includes('portugues')) return 'pt';
  if (value.includes('ru') || value.includes('russian')) return 'ru';
  if (value.includes('zh') || value.includes('chinese')) return 'zh';
  if (value.includes('tr') || value.includes('turkish') || value.includes('turkce')) return 'tr';
  return 'en';
}

const STORAGE_KEY = 'ahlanegypt_reviews_v1';
const TRANSLATION_CACHE_KEY = 'ahlanegypt_review_translations_v1';
const INITIAL_VISIBLE_COUNT = 3;
const COMMENT_PREVIEW_LIMIT = 65;
const COUNTRY_NAME_REGEX = /^[\p{L}\s.'-]+$/u;

function sanitizeCountryInput(value: string): string {
  return value.replace(/[^\p{L}\s.'-]/gu, '');
}

export default function ReviewsSection() {
  const { language } = useLanguage();
  const langKey = useMemo(
    () => resolveLangKey(language?.id, language?.code),
    [language?.id, language?.code]
  );
  const t = COPY_BY_LANG[langKey];
  const isRtl = language?.dir === 'rtl' || langKey === 'ar';

  const [mounted, setMounted] = useState(false);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [activeReview, setActiveReview] = useState<ReviewItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  const lastTouchTsRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(TRANSLATION_CACHE_KEY);
    } catch {
      // Ignore storage restrictions
    }
    setReviews([]);
  }, []);

  useEffect(() => {
    if (!isOpen && !activeReview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setActiveReview(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeReview]);

  const openModal = () => {
    setError('');
    setIsOpen(true);
  };

  const handleTouchOrPointerOpen = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    const now = Date.now();
    if (now - lastTouchTsRef.current < 350) return;
    lastTouchTsRef.current = now;
    openModal();
  };

  const handleClickOpen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const now = Date.now();
    if (now - lastTouchTsRef.current < 350) return;
    openModal();
  };

  const closeModal = (e?: React.SyntheticEvent) => {
    if (e) e.stopPropagation();
    setIsOpen(false);
    setError('');
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = sanitizeCountryInput(e.target.value);
    setCountry(cleaned);
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const trimmedName = name.trim();
    const trimmedCountry = country.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName || !trimmedComment) {
      setError(t.errMissing);
      return;
    }

    if (trimmedCountry && !COUNTRY_NAME_REGEX.test(trimmedCountry)) {
      setError(t.errCountry);
      return;
    }

    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(
      now.getMonth() + 1
    ).padStart(2, '0')}/${now.getFullYear()}`;

    const newReview: ReviewItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      country: trimmedCountry || t.defaultCountryFallback,
      rating,
      comment: trimmedComment,
      date: formattedDate,
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Keep in-memory state if localStorage is unavailable
    }

    setName('');
    setCountry('');
    setRating(5);
    setComment('');
    setError('');
    setIsOpen(false);
    setJustSubmitted(true);
    window.setTimeout(() => setJustSubmitted(false), 3500);
  };

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return '0.0';
    const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const hasExtraReviews = reviews.length > INITIAL_VISIBLE_COUNT;
  const visibleReviews = showAll ? reviews : reviews.slice(0, INITIAL_VISIBLE_COUNT);

  const headlineLabel =
    reviews.length === 0
      ? t.rated
      : Number(averageRating) >= 4.7
        ? t.exceptional
        : Number(averageRating) >= 4.0
          ? t.excellent
          : t.rated;

  const renderCard = (item: ReviewItem) => {
    const initials = item.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('');

    const isLong = item.comment.length > COMMENT_PREVIEW_LIMIT;

    return (
      <article
        key={item.id}
        dir={isRtl ? 'rtl' : 'ltr'}
        className={`group relative h-[196px] rounded-2xl border border-[#D99B26]/25 bg-gradient-to-b from-[#20170e]/95 via-[#18110b]/95 to-[#120d08]/95 p-4 flex flex-col justify-between gap-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.4)] hover:border-[#F5D076]/65 transition-all duration-200 overflow-hidden ${
          isRtl ? 'text-right' : 'text-left'
        }`}
      >
        <Quote
          className={`w-5 h-5 text-[#D99B26]/15 absolute top-3.5 ${
            isRtl ? 'left-3.5' : 'right-3.5'
          } pointer-events-none`}
        />

        <div className="space-y-2 min-w-0">
          <div className={`flex items-center gap-2.5 min-w-0 ${isRtl ? 'pl-5' : 'pr-5'}`}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#352514] to-[#171009] border border-[#F5D076]/45 text-[#F5D076] font-bold text-[11px] flex items-center justify-center shrink-0">
              {initials || 'AE'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate leading-tight">
                {item.name}
              </p>
              <p className="text-[11px] text-amber-100/60 truncate leading-tight mt-0.5">
                {item.country}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-0.5 text-[#F5D076]">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-3.5 h-3.5 ${
                    star <= item.rating
                      ? 'fill-[#F5D076] text-[#F5D076]'
                      : 'text-amber-100/20'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-amber-100/50 tabular-nums">
              {item.date}
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-xs sm:text-[13px] text-amber-50/90 leading-snug line-clamp-2 break-words">
              &ldquo;{item.comment}&rdquo;
            </p>
            {isLong && (
              <button
                type="button"
                onClick={() => setActiveReview(item)}
                className="text-[11px] font-semibold text-[#F5D076] hover:underline cursor-pointer"
              >
                {t.more}
              </button>
            )}
          </div>
        </div>

        <div className="pt-2 border-t border-[#D99B26]/15 flex items-center gap-1.5 text-[10px] text-amber-200/70 shrink-0">
          <CheckCircle2 className="w-3 h-3 text-emerald-400/90 shrink-0" />
          <span>{t.verifiedTraveler}</span>
        </div>
      </article>
    );
  };

  return (
    <section
      id="reviews"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative z-30 py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto"
    >
      <div className="text-center mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/35 bg-[#1c140c]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5D076]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.badge}</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          {t.titlePrefix} <span className="text-[#F5D076]">{t.titleGold}</span>
        </h2>
        <p className="text-sm sm:text-base text-amber-100/75">{t.subtitle}</p>
      </div>

      {justSubmitted && (
        <div className="mb-5 rounded-2xl border border-emerald-400/35 bg-emerald-950/50 px-4 py-3 text-sm text-emerald-200 flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{t.submittedToast}</span>
        </div>
      )}

      {/* Styled Summary Bar */}
      <div className="relative z-30 rounded-2xl border border-[#D99B26]/40 bg-gradient-to-r from-[#22180e]/95 via-[#18110b]/95 to-[#140e08]/95 px-5 py-4 mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 shadow-[0_14px_36px_rgba(0,0,0,0.45)] backdrop-blur-md pointer-events-auto">
        <div className="flex flex-wrap items-center gap-3.5">
          <span className="font-serif text-3xl font-bold text-[#F5D076] leading-none">
            {averageRating}
          </span>
          <div className="flex items-center gap-1" aria-label={`${averageRating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="w-4 h-4 fill-[#F5D076] text-[#F5D076] pointer-events-none"
              />
            ))}
          </div>
          <div className="h-4 w-px bg-[#D99B26]/25 hidden sm:block" />
          <span className="text-sm font-semibold text-white">
            {headlineLabel} · {reviews.length}{' '}
            {reviews.length === 1 ? t.reviewSingular : t.reviewPlural}
          </span>
        </div>

        <button
          type="button"
          onClick={handleClickOpen}
          onTouchEnd={handleTouchOrPointerOpen}
          style={{
            touchAction: 'manipulation',
            WebkitTapHighlightColor: 'rgba(217, 155, 38, 0.35)',
          }}
          className="relative z-40 touch-manipulation inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F5D076] via-[#E6B84C] to-[#D99B26] px-5 py-2.5 text-sm font-bold text-[#140e08] shadow-[0_8px_24px_rgba(217,155,38,0.28)] hover:brightness-110 active:scale-[0.98] transition cursor-pointer select-none"
        >
          <Star className="w-4 h-4 fill-[#140e08] text-[#140e08] pointer-events-none" />
          <span className="pointer-events-none">{t.writeReview}</span>
        </button>
      </div>

      {/* Full Review Reader Modal */}
      {mounted &&
        activeReview &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto pointer-events-auto"
            role="dialog"
            aria-modal="true"
            onClick={() => setActiveReview(null)}
          >
            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              className={`w-full max-w-md rounded-3xl border border-[#D99B26]/45 bg-gradient-to-b from-[#23190f] to-[#130d08] p-6 text-white shadow-[0_28px_90px_rgba(0,0,0,0.85)] my-auto pointer-events-auto space-y-4 ${
                isRtl ? 'text-right' : 'text-left'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#D99B26]/20">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#F5D076]">
                    {activeReview.name}
                  </h3>
                  <p className="text-xs text-amber-100/65">
                    {activeReview.country} · {activeReview.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReview(null)}
                  aria-label={t.closeFullReview}
                  className="touch-manipulation w-9 h-9 rounded-xl border border-[#D99B26]/25 bg-[#120d08] text-amber-100 hover:text-[#F5D076] flex items-center justify-center transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1 text-[#F5D076]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= activeReview.rating
                        ? 'fill-[#F5D076] text-[#F5D076]'
                        : 'text-amber-100/20'
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm text-amber-50/95 leading-relaxed break-words">
                &ldquo;{activeReview.comment}&rdquo;
              </p>
            </div>
          </div>,
          document.body
        )}

      {/* Write Review Modal */}
      {mounted &&
        isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto pointer-events-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="write-review-title"
            onClick={closeModal}
          >
            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              className={`w-full max-w-lg rounded-3xl border border-[#D99B26]/45 bg-gradient-to-b from-[#23190f] to-[#130d08] p-6 sm:p-7 text-white shadow-[0_28px_90px_rgba(0,0,0,0.85)] my-auto pointer-events-auto ${
                isRtl ? 'text-right' : 'text-left'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#D99B26]/20">
                <div>
                  <h3
                    id="write-review-title"
                    className="font-serif text-2xl font-bold text-[#F5D076]"
                  >
                    {t.modalTitle}
                  </h3>
                  <p className="text-xs text-amber-100/65 mt-0.5">{t.modalSubtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label={t.closeModal}
                  className="touch-manipulation w-10 h-10 rounded-xl border border-[#D99B26]/25 bg-[#120d08] text-amber-100 hover:text-[#F5D076] hover:border-[#F5D076]/50 flex items-center justify-center transition cursor-pointer"
                >
                  <X className="w-5 h-5 pointer-events-none" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-amber-100/75 mb-1.5">
                      {t.yourName}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-xl border border-[#D99B26]/30 bg-[#100b07] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:ring-2 focus:ring-[#F5D076]/20 focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-amber-100/75 mb-1.5">
                      {t.countryCity}
                    </label>
                    <input
                      type="text"
                      inputMode="text"
                      autoComplete="country-name"
                      value={country}
                      onChange={handleCountryChange}
                      placeholder={t.countryPlaceholder}
                      className="w-full rounded-xl border border-[#D99B26]/30 bg-[#100b07] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:ring-2 focus:ring-[#F5D076]/20 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D99B26]/25 bg-[#120d08]/90 px-4 py-3 flex items-center justify-between gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-amber-100/75">
                      {t.ratingLabel}
                    </label>
                    <span className="text-xs font-semibold text-[#F5D076] tabular-nums">
                      {t.ratingLabels[rating]} · {rating}/5
                    </span>
                  </div>
                  <div
                    role="radiogroup"
                    aria-label={t.ratingLabel}
                    className="inline-flex items-center gap-1"
                  >
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= rating;
                      return (
                        <button
                          key={star}
                          type="button"
                          role="radio"
                          aria-checked={rating === star}
                          aria-label={`${star} / 5`}
                          onClick={() => setRating(star)}
                          className="touch-manipulation p-1.5 rounded-xl hover:bg-[#F5D076]/10 transition cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 pointer-events-none ${
                              active
                                ? 'fill-[#F5D076] text-[#F5D076] drop-shadow-[0_0_8px_rgba(245,208,118,0.45)]'
                                : 'fill-transparent text-amber-100/30'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-amber-100/75">
                      {t.yourReview}
                    </label>
                    <span className="text-[11px] text-amber-100/45 tabular-nums">
                      {comment.length} {t.chars}
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t.reviewPlaceholder}
                    className="w-full rounded-xl border border-[#D99B26]/30 bg-[#100b07] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:ring-2 focus:ring-[#F5D076]/20 focus:outline-none transition resize-none"
                  />
                </div>

                {error && (
                  <p className="rounded-xl border border-rose-500/35 bg-rose-950/40 px-3.5 py-2 text-sm text-rose-300">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="touch-manipulation rounded-xl border border-[#D99B26]/30 px-4 py-2.5 text-sm font-medium text-amber-100/85 hover:bg-white/5 transition cursor-pointer"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="touch-manipulation rounded-xl bg-gradient-to-r from-[#F5D076] to-[#D99B26] px-6 py-2.5 text-sm font-bold text-[#140e08] shadow-lg hover:brightness-110 transition cursor-pointer"
                  >
                    {t.submit}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* Cards Grid / Empty State */}
      {reviews.length === 0 ? (
        <div className="rounded-2xl border border-[#D99B26]/25 bg-[#18110b]/90 p-8 text-center space-y-3">
          <div className="mx-auto w-11 h-11 rounded-2xl border border-[#D99B26]/35 bg-[#24190e] flex items-center justify-center text-[#F5D076]">
            <MessageSquarePlus className="w-5 h-5" />
          </div>
          <p className="text-base font-semibold text-white">{t.emptyTitle}</p>
          <p className="text-xs sm:text-sm text-amber-100/65">{t.emptySubtitle}</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {visibleReviews.map((item) => renderCard(item))}
          </div>

          {hasExtraReviews && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D99B26]/45 bg-[#1c140c]/95 px-5 py-2.5 text-sm font-semibold text-[#F5D076] hover:border-[#F5D076] hover:bg-[#281c11] transition cursor-pointer"
              >
                {showAll ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>{t.showLess}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    <span>{t.moreReviews(reviews.length - INITIAL_VISIBLE_COUNT)}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
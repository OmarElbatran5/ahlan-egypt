"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Car,
  Compass,
  Droplets,
  Flame,
  Mountain,
  Sparkles,
  Sun,
  Coffee,
  Tent,
  Utensils,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

interface ItineraryStep {
  text: string;
  icon:
    | "car"
    | "safari"
    | "water"
    | "dunes"
    | "fossils"
    | "board"
    | "mountain"
    | "lake"
    | "camp"
    | "food"
    | "tea"
    | "return";
}

interface AlexandriaTranslation {
  backToHome: string;
  eyebrow: string;
  greeting: string;
  tourTitle: string;
  subtitle: string;
  galleryHeading: string;
  itineraryHeading: string;
  bookHeading: string;
  perPerson: string;
  selectDate: string;
  numberOfGuests: string;
  fullNamePlaceholder: string;
  emailPlaceholder: string;
  whatsappLabel: string;
  whatsappPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  totalPriceLabel: string;
  payOnArrival: string;
  confirmBooking: string;
  confirmedTitle: string;
  confirmedDesc: string;
  referenceLabel: string;
  tourLabel: string;
  dateLabel: string;
  guestsLabel: string;
  emailLabel: string;
  doneButton: string;
  steps: ItineraryStep[];
}

interface ConfirmedReceipt {
  reference: string;
  tour: string;
  date: string;
  guests: number;
  email: string;
  totalPrice: number;
}

const PRICE_PER_PERSON = 65;

const ALEX_IMAGES = [
  { src: "/alex/img1.png", alt: "Alexandria photo 1", label: "1/15" },
  { src: "/alex/img2.png", alt: "Alexandria photo 2", label: "2/15" },
  { src: "/alex/img3.jpeg", alt: "Alexandria photo 3", label: "3/15" },
  { src: "/alex/img4.png", alt: "Alexandria photo 4", label: "4/15" },
  { src: "/alex/img5.jpeg", alt: "Alexandria photo 5", label: "5/15" },
  { src: "/alex/img6.png", alt: "Alexandria photo 6", label: "6/15" },
  { src: "/alex/img7.png", alt: "Alexandria photo 7", label: "7/15" },
  { src: "/alex/img8.png", alt: "Alexandria photo 8", label: "8/15" },
  { src: "/alex/img9.png", alt: "Alexandria photo 9", label: "9/15" },
  { src: "/alex/img10.png", alt: "Alexandria photo 10", label: "10/15" },
  { src: "/alex/img11.png", alt: "Alexandria photo 11", label: "11/15" },
  { src: "/alex/img12.png", alt: "Alexandria photo 12", label: "12/15" },
  { src: "/alex/img13.png", alt: "Alexandria photo 13", label: "13/15" },
  { src: "/alex/img14.png", alt: "Alexandria photo 14", label: "14/15" },
  { src: "/alex/img15.png", alt: "Alexandria photo 15", label: "15/15" },
];

const COUNTRY_CODES = [
  { code: "EG +20", label: "EG +20" },
  { code: "US +1", label: "US +1" },
  { code: "GB +44", label: "GB +44" },
  { code: "SA +966", label: "SA +966" },
  { code: "AE +971", label: "AE +971" },
  { code: "DE +49", label: "DE +49" },
  { code: "FR +33", label: "FR +33" },
  { code: "IT +39", label: "IT +39" },
  { code: "ES +34", label: "ES +34" },
];

const ALEX_TRANSLATIONS: Record<string, AlexandriaTranslation> = {
  en: {
    backToHome: "Back",
    eyebrow: "ALEXANDRIA • MEDITERRANEAN & HERITAGE",
    greeting: "Hello ,",
    tourTitle: "ALEXANDRIA tour",
    subtitle:
      "Mediterranean corniche, Bibliotheca Alexandrina, Qaitbay Citadel, Roman catacombs, and coastal seafood from Cairo.",
    galleryHeading: "Alexandria Photos",
    itineraryHeading: "Tour Itinerary",
    bookHeading: "Book Your Tour",
    perPerson: "/ person",
    selectDate: "Select Date",
    numberOfGuests: "Guests",
    fullNamePlaceholder: "Alex Morgan",
    emailPlaceholder: "traveler@example.com",
    whatsappLabel: "WhatsApp",
    whatsappPlaceholder: "100 123 4567",
    phoneLabel: "Phone",
    phonePlaceholder: "100 123 4567",
    totalPriceLabel: "Total Price",
    payOnArrival: "Pay on Arrival — No online payment required",
    confirmBooking: "Confirm Booking",
    confirmedTitle: "Booking Confirmed",
    confirmedDesc:
      "Your reservation has been recorded. Our team will contact you as soon as possible.",
    referenceLabel: "Reference",
    tourLabel: "Tour",
    dateLabel: "Date",
    guestsLabel: "Guests",
    emailLabel: "Email",
    doneButton: "Done",
    steps: [
      { text: "Private AC car pickup from Cairo.", icon: "car" },
      { text: "Coastal drive along the Mediterranean Corniche.", icon: "safari" },
      { text: "Catacombs of Kom El Shoqafa exploration.", icon: "fossils" },
      { text: "Pompey's Pillar & ancient Roman columns.", icon: "mountain" },
      { text: "Bibliotheca Alexandrina exterior & courtyard.", icon: "board" },
      { text: "Citadel of Qaitbay overlooking the harbor.", icon: "lake" },
      { text: "Stanley Bridge & seafront photo stops.", icon: "water" },
      { text: "Montaza Gardens & royal palace grounds.", icon: "camp" },
      { text: "Fresh seafood lunch by the coast.", icon: "food" },
      { text: "Sunset tea & sea breeze on the promenade.", icon: "tea" },
      { text: "Evening city walk through historic squares.", icon: "dunes" },
      { text: "Final coastal stop before departure.", icon: "return" },
      { text: "Private car return to Cairo.", icon: "car" },
    ],
  },
  ar: {
    backToHome: "رجوع",
    eyebrow: "الإسكندرية • المتوسط والتراث",
    greeting: "مرحباً ،",
    tourTitle: "رحلة الإسكندرية",
    subtitle:
      "كورنيش المتوسط، مكتبة الإسكندرية، قلعة قايتباي، المقابر الرومانية ومأكولات بحرية من القاهرة.",
    galleryHeading: "صور الإسكندرية",
    itineraryHeading: "خط سير الرحلة",
    bookHeading: "احجز رحلتك",
    perPerson: "/ للفرد",
    selectDate: "التاريخ",
    numberOfGuests: "الضيوف",
    fullNamePlaceholder: "أليكس مورغان",
    emailPlaceholder: "traveler@example.com",
    whatsappLabel: "واتساب",
    whatsappPlaceholder: "100 123 4567",
    phoneLabel: "الهاتف",
    phonePlaceholder: "100 123 4567",
    totalPriceLabel: "الإجمالي",
    payOnArrival: "الدفع عند الوصول — بدون دفع إلكتروني",
    confirmBooking: "تأكيد الحجز",
    confirmedTitle: "تم تأكيد الحجز",
    confirmedDesc: "تم تسجيل حجزك وسيتواصل معك فريقنا قريباً.",
    referenceLabel: "المرجع",
    tourLabel: "الرحلة",
    dateLabel: "التاريخ",
    guestsLabel: "الضيوف",
    emailLabel: "البريد",
    doneButton: "تم",
    steps: [
      { text: "تحرك بسيارة خاصة مكيفة من القاهرة.", icon: "car" },
      { text: "جولة ساحلية على طول كورنيش الإسكندرية.", icon: "safari" },
      { text: "زيارة مقابر كوم الشقافة الأثرية.", icon: "fossils" },
      { text: "عمود السواري والآثار الرومانية.", icon: "mountain" },
      { text: "مكتبة الإسكندرية وساحتها الخارجية.", icon: "board" },
      { text: "قلعة قايتباي المطلة على الميناء.", icon: "lake" },
      { text: "كوبري ستانلي وتوقفات تصوير بحرية.", icon: "water" },
      { text: "حدائق المنتزه والقصر الملكي.", icon: "camp" },
      { text: "غداء مأكولات بحرية طازجة على البحر.", icon: "food" },
      { text: "شاي الغروب ونسمات البحر على الكورنيش.", icon: "tea" },
      { text: "جولة مسائية في الميادين التاريخية.", icon: "dunes" },
      { text: "محطة ختامية قبل التحرك.", icon: "return" },
      { text: "العودة بالسيارة الخاصة إلى القاهرة.", icon: "car" },
    ],
  },
  fr: {
    backToHome: "Retour",
    eyebrow: "ALEXANDRIE • MÉDITERRANÉE & HISTOIRE",
    greeting: "Bonjour ,",
    tourTitle: "ALEXANDRIA tour",
    subtitle:
      "Corniche, Citadelle de Qaïtbay, catacombes, bibliothèque et fruits de mer depuis Le Caire.",
    galleryHeading: "Photos d'Alexandrie",
    itineraryHeading: "Itinéraire",
    bookHeading: "Réserver",
    perPerson: "/ pers.",
    selectDate: "Date",
    numberOfGuests: "Voyageurs",
    fullNamePlaceholder: "Alex Morgan",
    emailPlaceholder: "traveler@example.com",
    whatsappLabel: "WhatsApp",
    whatsappPlaceholder: "100 123 4567",
    phoneLabel: "Téléphone",
    phonePlaceholder: "100 123 4567",
    totalPriceLabel: "Prix total",
    payOnArrival: "Paiement à l'arrivée",
    confirmBooking: "Confirmer",
    confirmedTitle: "Confirmé",
    confirmedDesc: "Votre réservation est enregistrée.",
    referenceLabel: "Réf.",
    tourLabel: "Tour",
    dateLabel: "Date",
    guestsLabel: "Voyageurs",
    emailLabel: "E-mail",
    doneButton: "OK",
    steps: [
      { text: "Départ privé du Caire.", icon: "car" },
      { text: "Route le long de la corniche.", icon: "safari" },
      { text: "Catacombes de Kom El Shoqafa.", icon: "fossils" },
      { text: "Colonne de Pompée.", icon: "mountain" },
      { text: "Bibliotheca Alexandrina.", icon: "board" },
      { text: "Citadelle de Qaïtbay.", icon: "lake" },
      { text: "Pont Stanley.", icon: "water" },
      { text: "Jardins de Montaza.", icon: "camp" },
      { text: "Déjeuner fruits de mer.", icon: "food" },
      { text: "Thé au coucher du soleil.", icon: "tea" },
      { text: "Balade en centre-ville.", icon: "dunes" },
      { text: "Dernier arrêt côtier.", icon: "return" },
      { text: "Retour privé au Caire.", icon: "car" },
    ],
  },
  de: {
    backToHome: "Zurück",
    eyebrow: "ALEXANDRIA • MITTELMEER & KULTUR",
    greeting: "Hallo ,",
    tourTitle: "ALEXANDRIA tour",
    subtitle: "Corniche, Zitadelle von Qaitbay, Katakomben, Bibliothek & Meeresfrüchte ab Kairo.",
    galleryHeading: "Alexandria Bilder",
    itineraryHeading: "Reiseverlauf",
    bookHeading: "Buchen",
    perPerson: "/ Pers.",
    selectDate: "Datum",
    numberOfGuests: "Gäste",
    fullNamePlaceholder: "Alex Morgan",
    emailPlaceholder: "traveler@example.com",
    whatsappLabel: "WhatsApp",
    whatsappPlaceholder: "100 123 4567",
    phoneLabel: "Telefon",
    phonePlaceholder: "100 123 4567",
    totalPriceLabel: "Gesamt",
    payOnArrival: "Zahlung bei Ankunft",
    confirmBooking: "Bestätigen",
    confirmedTitle: "Bestätigt",
    confirmedDesc: "Ihre Buchung wurde gespeichert.",
    referenceLabel: "Ref.",
    tourLabel: "Tour",
    dateLabel: "Datum",
    guestsLabel: "Gäste",
    emailLabel: "E-Mail",
    doneButton: "OK",
    steps: [
      { text: "Privattransfer ab Kairo.", icon: "car" },
      { text: "Fahrt entlang der Corniche.", icon: "safari" },
      { text: "Katakomben von Kom El Shoqafa.", icon: "fossils" },
      { text: "Pompeius-Säule.", icon: "mountain" },
      { text: "Bibliotheca Alexandrina.", icon: "board" },
      { text: "Zitadelle von Qaitbay.", icon: "lake" },
      { text: "Stanley-Brücke.", icon: "water" },
      { text: "Montaza-Gärten.", icon: "camp" },
      { text: "Fischmittagessen am Meer.", icon: "food" },
      { text: "Tee zum Sonnenuntergang.", icon: "tea" },
      { text: "Abendspaziergang.", icon: "dunes" },
      { text: "Letzter Küstenstopp.", icon: "return" },
      { text: "Rückfahrt nach Kairo.", icon: "car" },
    ],
  },
  es: {
    backToHome: "Volver",
    eyebrow: "ALEJANDRÍA • MEDITERRÁNEO E HISTORIA",
    greeting: "Hola ,",
    tourTitle: "ALEXANDRIA tour",
    subtitle: "Cornisa, Ciudadela de Qaitbay, catacumbas, biblioteca y mariscos desde El Cairo.",
    galleryHeading: "Fotos de Alejandría",
    itineraryHeading: "Itinerario",
    bookHeading: "Reservar",
    perPerson: "/ pers.",
    selectDate: "Fecha",
    numberOfGuests: "Huéspedes",
    fullNamePlaceholder: "Alex Morgan",
    emailPlaceholder: "traveler@example.com",
    whatsappLabel: "WhatsApp",
    whatsappPlaceholder: "100 123 4567",
    phoneLabel: "Teléfono",
    phonePlaceholder: "100 123 4567",
    totalPriceLabel: "Total",
    payOnArrival: "Pago a la llegada",
    confirmBooking: "Confirmar",
    confirmedTitle: "Confirmada",
    confirmedDesc: "Tu reserva está registrada.",
    referenceLabel: "Ref.",
    tourLabel: "Tour",
    dateLabel: "Fecha",
    guestsLabel: "Huéspedes",
    emailLabel: "Correo",
    doneButton: "OK",
    steps: [
      { text: "Traslado privado desde El Cairo.", icon: "car" },
      { text: "Recorrido por la cornisa.", icon: "safari" },
      { text: "Catacumbas de Kom El Shoqafa.", icon: "fossils" },
      { text: "Columna de Pompeyo.", icon: "mountain" },
      { text: "Biblioteca de Alejandría.", icon: "board" },
      { text: "Ciudadela de Qaitbay.", icon: "lake" },
      { text: "Puente Stanley.", icon: "water" },
      { text: "Jardines de Montaza.", icon: "camp" },
      { text: "Almuerzo de mariscos.", icon: "food" },
      { text: "Té al atardecer.", icon: "tea" },
      { text: "Paseo nocturno.", icon: "dunes" },
      { text: "Última parada costera.", icon: "return" },
      { text: "Regreso privado a El Cairo.", icon: "car" },
    ],
  },
  it: {
    backToHome: "Indietro",
    eyebrow: "ALESSANDRIA • MEDITERRANEO E STORIA",
    greeting: "Ciao ,",
    tourTitle: "ALEXANDRIA tour",
    subtitle: "Corniche, Cittadella di Qaitbay, catacombe, biblioteca e pesce dal Cairo.",
    galleryHeading: "Foto di Alessandria",
    itineraryHeading: "Itinerario",
    bookHeading: "Prenota",
    perPerson: "/ pers.",
    selectDate: "Data",
    numberOfGuests: "Ospiti",
    fullNamePlaceholder: "Alex Morgan",
    emailPlaceholder: "traveler@example.com",
    whatsappLabel: "WhatsApp",
    whatsappPlaceholder: "100 123 4567",
    phoneLabel: "Telefono",
    phonePlaceholder: "100 123 4567",
    totalPriceLabel: "Totale",
    payOnArrival: "Pagamento all'arrivo",
    confirmBooking: "Conferma",
    confirmedTitle: "Confermata",
    confirmedDesc: "Prenotazione registrata.",
    referenceLabel: "Rif.",
    tourLabel: "Tour",
    dateLabel: "Data",
    guestsLabel: "Ospiti",
    emailLabel: "Email",
    doneButton: "OK",
    steps: [
      { text: "Transfer privato dal Cairo.", icon: "car" },
      { text: "Percorso lungo la Corniche.", icon: "safari" },
      { text: "Catacombe di Kom El Shoqafa.", icon: "fossils" },
      { text: "Colonna di Pompeo.", icon: "mountain" },
      { text: "Bibliotheca Alexandrina.", icon: "board" },
      { text: "Cittadella di Qaitbay.", icon: "lake" },
      { text: "Ponte di Stanley.", icon: "water" },
      { text: "Giardini di Montaza.", icon: "camp" },
      { text: "Pranzo di pesce sul mare.", icon: "food" },
      { text: "Tè al tramonto.", icon: "tea" },
      { text: "Passeggiata serale.", icon: "dunes" },
      { text: "Ultima sosta costiera.", icon: "return" },
      { text: "Rientro privato al Cairo.", icon: "car" },
    ],
  },
};

function StepIcon({ type }: { type: ItineraryStep["icon"] }) {
  switch (type) {
    case "car":
    case "return":
      return <Car className="h-3.5 w-3.5 text-[#F5D076]" />;
    case "safari":
      return <Compass className="h-3.5 w-3.5 text-[#F5D076]" />;
    case "water":
    case "lake":
      return <Droplets className="h-3.5 w-3.5 text-[#F5D076]" />;
    case "dunes":
    case "board":
      return <Flame className="h-3.5 w-3.5 text-[#F5D076]" />;
    case "fossils":
      return <Sparkles className="h-3.5 w-3.5 text-[#F5D076]" />;
    case "mountain":
      return <Mountain className="h-3.5 w-3.5 text-[#F5D076]" />;
    case "camp":
      return <Tent className="h-3.5 w-3.5 text-[#F5D076]" />;
    case "food":
      return <Utensils className="h-3.5 w-3.5 text-[#F5D076]" />;
    case "tea":
      return <Coffee className="h-3.5 w-3.5 text-[#F5D076]" />;
    default:
      return <Sun className="h-3.5 w-3.5 text-[#F5D076]" />;
  }
}

function resolveLangCode(language: unknown): string {
  if (typeof language === "string") {
    return language.toLowerCase().split("-")[0] || "en";
  }
  if (language && typeof language === "object") {
    const langObj = language as {
      code?: unknown;
      id?: unknown;
      locale?: unknown;
      lang?: unknown;
    };
    const raw =
      langObj.code ?? langObj.id ?? langObj.locale ?? langObj.lang ?? "en";
    return String(raw).toLowerCase().split("-")[0] || "en";
  }
  return "en";
}

export default function AlexandriaTourPage() {
  const { language } = useLanguage();
  const langCode = resolveLangCode(language);
  const content = ALEX_TRANSLATIONS[langCode] || ALEX_TRANSLATIONS.en;
  const isRtl =
    langCode === "ar" ||
    Boolean(
      language &&
        typeof language === "object" &&
        (language as { dir?: string }).dir === "rtl"
    );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  const [tripDate, setTripDate] = useState("");
  const [guestsInput, setGuestsInput] = useState("1");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [whatsappCode, setWhatsappCode] = useState("EG +20");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [phoneCode, setPhoneCode] = useState("EG +20");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedReceipt, setConfirmedReceipt] =
    useState<ConfirmedReceipt | null>(null);

  const scrollThumbIntoView = (index: number) => {
    const container = thumbStripRef.current;
    if (!container) return;
    const child = container.children[index] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  const handleSelectImage = (index: number) => {
    const normalized =
      ((index % ALEX_IMAGES.length) + ALEX_IMAGES.length) %
      ALEX_IMAGES.length;
    setActiveImageIndex(normalized);
    scrollThumbIntoView(normalized);
  };

  const numericGuests = useMemo(() => {
    const parsed = Number(guestsInput);
    if (!Number.isFinite(parsed) || parsed < 0) return 0;
    return Math.floor(parsed);
  }, [guestsInput]);

  const totalPrice = numericGuests * PRICE_PER_PERSON;

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const finalGuests = Math.max(1, numericGuests || 1);
    const finalTotal = finalGuests * PRICE_PER_PERSON;
    const reference = `AE-${Math.floor(100000 + Math.random() * 900000)}`;
    const resolvedDate = tripDate || new Date().toISOString().slice(0, 10);
    const resolvedEmail = customerEmail.trim() || "guest@example.com";
    const resolvedName =
      customerName.trim() || resolvedEmail.split("@")[0] || "Guest";
    const whatsappFull = whatsappNumber.trim()
      ? `${whatsappCode} ${whatsappNumber.trim()}`
      : "";
    const phoneFull =
      [
        whatsappFull,
        phoneNumber.trim() ? `${phoneCode} ${phoneNumber.trim()}` : "",
      ]
        .filter(Boolean)
        .join(" / ") || "Not provided";

    const isMobile =
      typeof navigator !== "undefined" &&
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          reference,
          tourSlug: "alexandria-tour",
          tourTitle: "ALEXANDRIA tour",
          region: "Alexandria, Egypt",
          customerName: resolvedName,
          customerEmail: resolvedEmail,
          customerPhone: phoneFull,
          customerWhatsapp: whatsappFull,
          tripDate: resolvedDate,
          guests: finalGuests,
          totalPrice: finalTotal,
          status: "booked",
          source: isMobile ? "mobile" : "web",
          emailSent: false,
          emailStatusNote: "Saved via /api/bookings",
        }),
      });

      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(errData.error || `HTTP ${res.status}`);
      }

      setConfirmedReceipt({
        reference,
        tour: "ALEXANDRIA tour",
        date: resolvedDate,
        guests: finalGuests,
        email: resolvedEmail,
        totalPrice: finalTotal,
      });
    } catch (err) {
      console.error("Alexandria Firestore booking error:", err);
      const isTimeout =
        err instanceof DOMException && err.name === "AbortError";
      setSubmitError(
        isTimeout
          ? "Booking request timed out after 10s. Check Firestore rules, database status, and DevTools Console."
          : err instanceof Error
            ? err.message
            : "Could not save booking. Check Console and Firestore rules."
      );
    } finally {
      clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setConfirmedReceipt(null);
    setSubmitError(null);
    setTripDate("");
    setGuestsInput("1");
    setCustomerName("");
    setCustomerEmail("");
    setWhatsappNumber("");
    setPhoneNumber("");
  };

  const currentPhoto = ALEX_IMAGES[activeImageIndex] || ALEX_IMAGES[0];

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#120d08] text-amber-50 p-3 sm:p-4 flex flex-col gap-3"
    >
      {/* Compact Single-Row Top Bar + Hero */}
      <header className="mx-auto w-full max-w-[1440px] flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D99B26]/35 bg-[#181109]/95 px-4 py-2.5 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D99B26]/35 bg-[#120c06] px-3 py-1.5 text-xs font-medium text-amber-100 hover:border-[#F5D076] transition shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#F5D076]" />
            <span>{content.backToHome}</span>
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D99B26]">
              <span>{content.eyebrow}</span>
              <span>•</span>
              <span className="text-[#F5D076]">{content.greeting}</span>
            </div>
            <h1 className="font-serif text-lg sm:text-xl font-bold text-white truncate">
              {content.tourTitle}
            </h1>
          </div>
        </div>
        <p className="hidden xl:block text-xs text-amber-100/75 truncate max-w-md">
          {content.subtitle}
        </p>
      </header>

      {/* One-Screen 3-Column Workspace */}
      <div className="mx-auto w-full max-w-[1440px] flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* LEFT: Scrollable Photo Gallery */}
        <section className="lg:col-span-5 min-h-0 flex flex-col rounded-2xl border border-[#D99B26]/30 bg-[#181109]/95 p-3.5 gap-2.5">
          <div className="flex items-center justify-between shrink-0">
            <h2 className="font-serif text-base font-bold text-white">
              {content.galleryHeading}
            </h2>
            <span className="text-xs font-semibold text-[#F5D076]">
              {currentPhoto.label}
            </span>
          </div>

          <div className="relative flex-1 min-h-[210px] flex items-center justify-center overflow-hidden rounded-xl border border-[#D99B26]/25 bg-[#0e0905] px-10">
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={() => handleSelectImage(activeImageIndex - 1)}
              aria-label="Previous photo"
              className="absolute start-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#D99B26]/45 bg-black/75 text-[#F5D076] hover:border-[#F5D076] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectImage(activeImageIndex + 1)}
              aria-label="Next photo"
              className="absolute end-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#D99B26]/45 bg-black/75 text-[#F5D076] hover:border-[#F5D076] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={thumbStripRef}
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 shrink-0"
          >
            {ALEX_IMAGES.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => handleSelectImage(idx)}
                className={`relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border bg-[#0e0905] cursor-pointer ${
                  idx === activeImageIndex
                    ? "border-[#F5D076] ring-1 ring-[#F5D076]"
                    : "border-[#D99B26]/25 opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </section>

        {/* MIDDLE: Tour Itinerary */}
        <section className="lg:col-span-4 min-h-0 flex flex-col rounded-2xl border border-[#D99B26]/30 bg-[#181109]/95 p-3.5 gap-2.5">
          <h2 className="font-serif text-base font-bold text-white shrink-0">
            {content.itineraryHeading}
          </h2>
          <ul className="flex-1 min-h-0 overflow-y-auto space-y-1.5 pe-1">
            {content.steps.map((step, index) => (
              <li
                key={`${index}-${step.icon}`}
                className="flex items-center gap-2.5 rounded-xl border border-[#D99B26]/20 bg-[#120c06] px-3 py-2 text-xs text-amber-50/90 leading-snug"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#D99B26]/35 bg-[#1b130a]">
                  <StepIcon type={step.icon} />
                </span>
                <span className="flex-1">{step.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* RIGHT: Booking Form / Receipt */}
        <section className="lg:col-span-3 min-h-0 flex flex-col justify-between rounded-2xl border border-[#D99B26]/35 bg-[#181109]/95 p-3.5 overflow-y-auto">
          {confirmedReceipt ? (
            <div className="space-y-3 text-center my-auto">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-950/60 text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-lg font-bold text-white">
                {content.confirmedTitle}
              </h2>
              <p className="text-[11px] text-amber-100/75">
                {content.confirmedDesc}
              </p>
              <div className="rounded-xl border border-[#D99B26]/25 bg-[#120c06] p-3 text-left text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-amber-100/60">
                    {content.referenceLabel}
                  </span>
                  <span className="font-mono text-[#F5D076]">
                    {confirmedReceipt.reference}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-100/60">{content.dateLabel}</span>
                  <span>{confirmedReceipt.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-100/60">
                    {content.guestsLabel}
                  </span>
                  <span>{confirmedReceipt.guests}</span>
                </div>
                <div className="flex justify-between border-t border-[#D99B26]/20 pt-1.5">
                  <span className="text-amber-100/75">
                    {content.totalPriceLabel}
                  </span>
                  <span className="font-bold text-[#F5D076]">
                    ${confirmedReceipt.totalPrice}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleResetForm}
                className="w-full rounded-xl bg-gradient-to-r from-[#F5D076] to-[#D99B26] py-2.5 text-xs font-bold text-[#161008] cursor-pointer"
              >
                {content.doneButton}
              </button>
            </div>
          ) : (
            <form onSubmit={handleConfirmBooking} className="space-y-2.5">
              <div className="flex items-baseline justify-between border-b border-[#D99B26]/20 pb-2">
                <h2 className="font-serif text-base font-bold text-white">
                  {content.bookHeading}
                </h2>
                <div>
                  <span className="font-serif text-lg font-bold text-[#F5D076]">
                    ${PRICE_PER_PERSON}
                  </span>
                  <span className="ms-1 text-[10px] text-amber-100/65">
                    {content.perPerson}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-[10px] text-amber-100/80">
                    {content.selectDate}
                  </label>
                  <input
                    type="date"
                    value={tripDate}
                    onChange={(e) => setTripDate(e.target.value)}
                    className="w-full rounded-lg border border-[#D99B26]/30 bg-[#120c06] px-2.5 py-1.5 text-xs text-white focus:border-[#F5D076] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] text-amber-100/80">
                    {content.numberOfGuests}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={guestsInput}
                    onChange={(e) => setGuestsInput(e.target.value)}
                    className="w-full rounded-lg border border-[#D99B26]/30 bg-[#120c06] px-2.5 py-1.5 text-xs text-white focus:border-[#F5D076] focus:outline-none"
                  />
                </div>
              </div>

              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={content.fullNamePlaceholder}
                className="w-full rounded-lg border border-[#D99B26]/30 bg-[#120c06] px-2.5 py-1.5 text-xs text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none"
              />

              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder={content.emailPlaceholder}
                className="w-full rounded-lg border border-[#D99B26]/30 bg-[#120c06] px-2.5 py-1.5 text-xs text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none"
              />

              <div className="space-y-1">
                <label className="block text-[10px] text-amber-100/80">
                  {content.whatsappLabel}
                </label>
                <div className="flex gap-1.5">
                  <div className="relative w-24 shrink-0">
                    <select
                      value={whatsappCode}
                      onChange={(e) => setWhatsappCode(e.target.value)}
                      className="w-full appearance-none rounded-lg border border-[#D99B26]/30 bg-[#120c06] py-1.5 ps-2 pe-6 text-[11px] text-white focus:border-[#F5D076] focus:outline-none"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute end-1.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#F5D076]" />
                  </div>
                  <input
                    type="tel"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder={content.whatsappPlaceholder}
                    className="flex-1 min-w-0 rounded-lg border border-[#D99B26]/30 bg-[#120c06] px-2.5 py-1.5 text-xs text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] text-amber-100/80">
                  {content.phoneLabel}
                </label>
                <div className="flex gap-1.5">
                  <div className="relative w-24 shrink-0">
                    <select
                      value={phoneCode}
                      onChange={(e) => setPhoneCode(e.target.value)}
                      className="w-full appearance-none rounded-lg border border-[#D99B26]/30 bg-[#120c06] py-1.5 ps-2 pe-6 text-[11px] text-white focus:border-[#F5D076] focus:outline-none"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute end-1.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#F5D076]" />
                  </div>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder={content.phonePlaceholder}
                    className="flex-1 min-w-0 rounded-lg border border-[#D99B26]/30 bg-[#120c06] px-2.5 py-1.5 text-xs text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#D99B26]/25 bg-[#120c06] px-3 py-2">
                <span className="text-xs text-amber-100/80">
                  {content.totalPriceLabel}
                </span>
                <span className="font-serif text-base font-bold text-[#F5D076]">
                  ${totalPrice}
                </span>
              </div>

              <p className="text-center text-[10px] text-amber-100/60">
                {content.payOnArrival}
              </p>

              {submitError && (
                <p className="text-center text-[11px] text-rose-400">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gradient-to-r from-[#F5D076] to-[#D99B26] py-2.5 text-xs font-bold text-[#161008] hover:brightness-105 transition cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? "..." : content.confirmBooking}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
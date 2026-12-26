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

interface FayoumTranslation {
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

const FAYOUM_IMAGES = Array.from({ length: 12 }, (_, idx) => ({
  src: `/fayoum/img${idx + 1}.jpeg`,
  alt: `Fayoum Oasis photo ${idx + 1}`,
  label: `${idx + 1}/12`,
}));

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

const FAYOUM_TRANSLATIONS: Record<string, FayoumTranslation> = {
  en: {
    backToHome: "Back",
    eyebrow: "FAYOUM • DESERT & OASIS",
    greeting: "Hello ,",
    tourTitle: "FAYOUM OISIS tour",
    subtitle:
      "Full desert safari, fossils, magic lake, camping, and sunset hospitality from Cairo.",
    galleryHeading: "Fayoum Photos",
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
      { text: "Private car to 4x4 Land Cruiser safari car.", icon: "car" },
      { text: "Safari car transfer to desert stops.", icon: "safari" },
      { text: "Wadi El Rayan waterfalls (optional felucca).", icon: "water" },
      { text: "Sand dunes driving with 4x4 safari car.", icon: "dunes" },
      { text: "Wadi Hitan fossils (40M-year-old whales & fauna).", icon: "fossils" },
      { text: "Sand boarding.", icon: "board" },
      { text: "Panorama view from mountain top.", icon: "mountain" },
      { text: "Magic Lake (optional horse / camel ride).", icon: "lake" },
      { text: "Camping next to the lake.", icon: "camp" },
      { text: "Lunch preparation by the lake.", icon: "food" },
      { text: "Sunset meal, Egyptian tea & fresh fruits.", icon: "tea" },
      { text: "Safari car return through the mountains.", icon: "return" },
      { text: "Private car return to Cairo.", icon: "car" },
    ],
  },
  ar: {
    backToHome: "رجوع",
    eyebrow: "الفيوم • صحراء وواحة",
    greeting: "مرحباً ،",
    tourTitle: "رحلة واحة الفيوم",
    subtitle:
      "سفاري 4x4، شلالات وادي الريان، وادي الحيتان، البحيرة السحرية، تخييم وغروب الشمس.",
    galleryHeading: "صور الفيوم",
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
      { text: "سيارة خاصة إلى سيارة السفاري 4x4.", icon: "car" },
      { text: "تحرك بسيارة السفاري نحو الصحراء.", icon: "safari" },
      { text: "شلالات وادي الريان (فلوكة اختياري).", icon: "water" },
      { text: "الكثبان الرملية بسيارة السفاري.", icon: "dunes" },
      { text: "وادي الحيتان وحفريات عمرها 40 مليون سنة.", icon: "fossils" },
      { text: "التزحلق على الرمال.", icon: "board" },
      { text: "إطلالة بانورامية من قمة الجبل.", icon: "mountain" },
      { text: "البحيرة السحرية (خيل/جمال اختياري).", icon: "lake" },
      { text: "تخييم بجوار البحيرة.", icon: "camp" },
      { text: "تحضير الغداء بجوار البحيرة.", icon: "food" },
      { text: "غروب الشمس وشاي مصري وفواكه طازجة.", icon: "tea" },
      { text: "العودة عبر الجبال بسيارة السفاري.", icon: "return" },
      { text: "العودة بالسيارة الخاصة إلى القاهرة.", icon: "car" },
    ],
  },
  fr: {
    backToHome: "Retour",
    eyebrow: "FAYOUM • DÉSERT & OASIS",
    greeting: "Bonjour ,",
    tourTitle: "FAYOUM OISIS tour",
    subtitle:
      "Safari 4x4, cascades, Wadi El Hitan, Lac Magique, camping et coucher de soleil.",
    galleryHeading: "Photos de Fayoum",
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
      { text: "Voiture privée vers 4x4 Land Cruiser.", icon: "car" },
      { text: "Transfert safari vers le désert.", icon: "safari" },
      { text: "Cascades de Wadi El Rayan.", icon: "water" },
      { text: "Dunes en 4x4.", icon: "dunes" },
      { text: "Fossiles de Wadi El Hitan.", icon: "fossils" },
      { text: "Sandboard.", icon: "board" },
      { text: "Vue panoramique.", icon: "mountain" },
      { text: "Lac Magique.", icon: "lake" },
      { text: "Camping au bord du lac.", icon: "camp" },
      { text: "Déjeuner au bord du lac.", icon: "food" },
      { text: "Thé égyptien & fruits au coucher du soleil.", icon: "tea" },
      { text: "Retour 4x4 par les montagnes.", icon: "return" },
      { text: "Retour privé au Caire.", icon: "car" },
    ],
  },
  de: {
    backToHome: "Zurück",
    eyebrow: "FAJOUM • WÜSTE & OASE",
    greeting: "Hallo ,",
    tourTitle: "FAYOUM OISIS tour",
    subtitle: "4x4-Safari, Wasserfälle, Wadi El Hitan, Magic Lake, Camping & Sonnenuntergang.",
    galleryHeading: "Fajoum Bilder",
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
      { text: "Privatwagen zum 4x4-Safari.", icon: "car" },
      { text: "Safari-Fahrt in die Wüste.", icon: "safari" },
      { text: "Wadi-El-Rayan-Wasserfälle.", icon: "water" },
      { text: "Dünenfahrt mit 4x4.", icon: "dunes" },
      { text: "Fossilien in Wadi El Hitan.", icon: "fossils" },
      { text: "Sandboarding.", icon: "board" },
      { text: "Panorama vom Gipfel.", icon: "mountain" },
      { text: "Magic Lake.", icon: "lake" },
      { text: "Camping am See.", icon: "camp" },
      { text: "Mittagessen am See.", icon: "food" },
      { text: "Tee & Früchte zum Sonnenuntergang.", icon: "tea" },
      { text: "Rückfahrt durch die Berge.", icon: "return" },
      { text: "Rückfahrt nach Kairo.", icon: "car" },
    ],
  },
  es: {
    backToHome: "Volver",
    eyebrow: "FAYUM • DESIERTO Y OASIS",
    greeting: "Hola ,",
    tourTitle: "FAYOUM OISIS tour",
    subtitle: "Safari 4x4, cascadas, Wadi El Hitan, Lago Mágico, camping y atardecer.",
    galleryHeading: "Fotos de Fayum",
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
      { text: "Auto privado al 4x4.", icon: "car" },
      { text: "Safari hacia el desierto.", icon: "safari" },
      { text: "Cascadas de Wadi El Rayan.", icon: "water" },
      { text: "Dunas en 4x4.", icon: "dunes" },
      { text: "Fósiles de Wadi Hitan.", icon: "fossils" },
      { text: "Sandboarding.", icon: "board" },
      { text: "Vista panorámica.", icon: "mountain" },
      { text: "Lago Mágico.", icon: "lake" },
      { text: "Camping junto al lago.", icon: "camp" },
      { text: "Almuerzo junto al lago.", icon: "food" },
      { text: "Té egipcio y frutas al atardecer.", icon: "tea" },
      { text: "Regreso por las montañas.", icon: "return" },
      { text: "Regreso privado a El Cairo.", icon: "car" },
    ],
  },
  it: {
    backToHome: "Indietro",
    eyebrow: "FAYOUM • DESERTO E OASI",
    greeting: "Ciao ,",
    tourTitle: "FAYOUM OISIS tour",
    subtitle: "Safari 4x4, cascate, Wadi El Hitan, Lago Magico, campeggio e tramonto.",
    galleryHeading: "Foto di Fayoum",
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
      { text: "Auto privata verso 4x4.", icon: "car" },
      { text: "Safari nel deserto.", icon: "safari" },
      { text: "Cascate di Wadi El Rayan.", icon: "water" },
      { text: "Dune in 4x4.", icon: "dunes" },
      { text: "Fossili di Wadi Hitan.", icon: "fossils" },
      { text: "Sandboarding.", icon: "board" },
      { text: "Vista panoramica.", icon: "mountain" },
      { text: "Lago Magico.", icon: "lake" },
      { text: "Campeggio sul lago.", icon: "camp" },
      { text: "Pranzo sul lago.", icon: "food" },
      { text: "Tè egiziano e frutta al tramonto.", icon: "tea" },
      { text: "Rientro tra le montagne.", icon: "return" },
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

export default function FayoumTourPage() {
  const { language } = useLanguage();
  const langCode = resolveLangCode(language);
  const content = FAYOUM_TRANSLATIONS[langCode] || FAYOUM_TRANSLATIONS.en;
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
      ((index % FAYOUM_IMAGES.length) + FAYOUM_IMAGES.length) %
      FAYOUM_IMAGES.length;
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
          tourSlug: "fayoum-oasis-tour",
          tourTitle: "FAYOUM OISIS tour",
          region: "Fayoum, Egypt",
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
        tour: "FAYOUM OISIS tour",
        date: resolvedDate,
        guests: finalGuests,
        email: resolvedEmail,
        totalPrice: finalTotal,
      });
    } catch (err) {
      console.error("Fayoum Firestore booking error:", err);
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

  const currentPhoto = FAYOUM_IMAGES[activeImageIndex] || FAYOUM_IMAGES[0];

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
            {FAYOUM_IMAGES.map((img, idx) => (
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
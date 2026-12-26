"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowLeft,
  Sparkles,
  Copy,
  Calendar,
  Users,
  PhoneCall,
  Mail,
} from "lucide-react";
import { ALL_TOURS, FALLBACK_IMAGE } from "../../../lib/tours";
import { useLanguage } from "../../../context/LanguageContext";
import { LocalizedDict, pickText, resolveLangCode } from "../../../lib/i18n";

const HOME_WALLPAPER_URL =
  "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1600&q=80";

const PRICE_PER_PERSON = 65;

const PYRAMIDS_GALLERY = [
  "/card%20images/pyramids/pyr1.jpeg",
  "/card%20images/pyramids/pyr2.jpeg",
  "/card%20images/pyramids/pyr2.png",
  "/card%20images/pyramids/pyr3.png",
  "/card%20images/pyramids/pyr4.png",
  "/card%20images/pyramids/pyr5.png",
  "/card%20images/pyramids/pyr6.jpeg",
  "/card%20images/pyramids/pyr7.png",
];

const NILE_GALLERY = [
  "/card%20images/nile/img1.jpeg",
  "/card%20images/nile/img2.png",
  "/card%20images/nile/img3.png",
  "/card%20images/nile/img4.png",
  "/card%20images/nile/img5.png",
];

const GEM_GALLERY = [
  "/card%20images/gym/gym1.jpeg",
  "/card%20images/gym/gym2.jpeg",
  "/card%20images/gym/gym3.jpeg",
  "/card%20images/gym/gym4.jpeg",
  "/card%20images/gym/gym5.jpeg",
  "/card%20images/gym/gym6.png",
  "/card%20images/gym/gym7.png",
];

const SAQQARA_GALLERY = [
  "/card%20images/saqqara/saq1.png",
  "/card%20images/saqqara/saq2.png",
  "/card%20images/saqqara/saq3.png",
  "/card%20images/saqqara/saq4.png",
  "/card%20images/saqqara/saq5.png",
  "/card%20images/saqqara/saq6.png",
  "/card%20images/saqqara/saq7.png",
];

const MEMPHIS_OLD_CAPITAL_GALLERY = [
  "/giza/memphis%20old%20capital/img1.jpeg",
  "/giza/memphis%20old%20capital/img2.jpeg",
  "/giza/memphis%20old%20capital/img3.jpeg",
  "/giza/memphis%20old%20capital/img4.jpeg",
];

const DAHSHUR_COUNTRYSIDE_GALLERY = [
  "/giza/dahshur%20countryside/img1.jpeg",
  "/giza/dahshur%20countryside/img2.jpeg",
  "/giza/dahshur%20countryside/img3.jpeg",
  "/giza/dahshur%20countryside/img4.jpeg",
  "/giza/dahshur%20countryside/img5.jpeg",
  "/giza/dahshur%20countryside/img6.jpeg",
  "/giza/dahshur%20countryside/img7.jpeg",
];

const PYRAMIDS_OF_DAHSHUR_GALLERY = [
  "/giza/pyramids%20of%20dahshur/img1.png",
  "/giza/pyramids%20of%20dahshur/img2.jpeg",
  "/giza/pyramids%20of%20dahshur/img3.png",
  "/giza/pyramids%20of%20dahshur/img4.jpeg",
  "/giza/pyramids%20of%20dahshur/img5.png",
  "/giza/pyramids%20of%20dahshur/img6.png",
  "/giza/pyramids%20of%20dahshur/img7.jpeg",
];

const SALAH_ELDIN_CITADEL_GALLERY = [
  "/cairo/salah_eldin_citadel/img1.png",
  "/cairo/salah_eldin_citadel/img2.png",
  "/cairo/salah_eldin_citadel/img3.png",
  "/cairo/salah_eldin_citadel/img4.png",
  "/cairo/salah_eldin_citadel/img5.png",
  "/cairo/salah_eldin_citadel/img6.png",
  "/cairo/salah_eldin_citadel/img7.png",
  "/cairo/salah_eldin_citadel/img8.png",
  "/cairo/salah_eldin_citadel/img9.png",
  "/cairo/salah_eldin_citadel/img10.png",
  "/cairo/salah_eldin_citadel/img11.png",
  "/cairo/salah_eldin_citadel/img12.png",
  "/cairo/salah_eldin_citadel/img13.png",
  "/cairo/salah_eldin_citadel/img14.png",
  "/cairo/salah_eldin_citadel/img15.png",
];

const CAVE_CHURCH_GALLERY = [
  "/cairo/cave_church/img1.png",
  "/cairo/cave_church/img2.png",
  "/cairo/cave_church/img3.png",
  "/cairo/cave_church/img4.png",
  "/cairo/cave_church/img5.png",
  "/cairo/cave_church/img6.png",
];

const KHAN_EL_KHALILI_GALLERY = [
  "/cairo/khan_elkhalili/img1.png",
  "/cairo/khan_elkhalili/img2.png",
  "/cairo/khan_elkhalili/img3.png",
  "/cairo/khan_elkhalili/img4.png",
  "/cairo/khan_elkhalili/img5.png",
  "/cairo/khan_elkhalili/img6.png",
  "/cairo/khan_elkhalili/img7.png",
  "/cairo/khan_elkhalili/img8.png",
  "/cairo/khan_elkhalili/img9.png",
];

const EGYPTIAN_MUSEUM_TAHRIR_GALLERY = [
  "/cairo/egyptian_museum_tahrir/img1.png",
  "/cairo/egyptian_museum_tahrir/img2.png",
  "/cairo/egyptian_museum_tahrir/img3.png",
  "/cairo/egyptian_museum_tahrir/img4.png",
  "/cairo/egyptian_museum_tahrir/img5.png",
  "/cairo/egyptian_museum_tahrir/img6.png",
  "/cairo/egyptian_museum_tahrir/img7.png",
  "/cairo/egyptian_museum_tahrir/img8.png",
  "/cairo/egyptian_museum_tahrir/img9.png",
];

const NATIONAL_MUSEUM_CIVILIZATION_GALLERY = [
  "/cairo/national%20museum%20of%20egyptian%20civilization/img1.png",
  "/cairo/national%20museum%20of%20egyptian%20civilization/img2.png",
  "/cairo/national%20museum%20of%20egyptian%20civilization/img3.png",
  "/cairo/national%20museum%20of%20egyptian%20civilization/img4.png",
  "/cairo/national%20museum%20of%20egyptian%20civilization/img5.png",
  "/cairo/national%20museum%20of%20egyptian%20civilization/img6.png",
  "/cairo/national%20museum%20of%20egyptian%20civilization/img7.png",
  "/cairo/national%20museum%20of%20egyptian%20civilization/img8.png",
  "/cairo/national%20museum%20of%20egyptian%20civilization/img9.png",
  "/cairo/national%20museum%20of%20egyptian%20civilization/img10.png",
];

const RELIGION_COMPLEX_GALLERY = [
  "/cairo/religion%20complex/img1.png",
  "/cairo/religion%20complex/img2.png",
  "/cairo/religion%20complex/img3.png",
  "/cairo/religion%20complex/img4.png",
  "/cairo/religion%20complex/img5.png",
  "/cairo/religion%20complex/img6.png",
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

type TabKey = "overview" | "itinerary" | "included";

interface BookingFormState {
  date: string;
  guests: string;
  fullName: string;
  email: string;
  whatsappCode: string;
  whatsappNumber: string;
  phoneCode: string;
  phoneNumber: string;
}

interface ConfirmedSnapshot {
  refCode: string;
  date: string;
  guests: number;
  totalPrice: number;
  fullName: string;
  email: string;
  whatsapp: string;
  phone: string;
}

interface FormErrors {
  date?: string;
  guests?: string;
  fullName?: string;
  email?: string;
  whatsappNumber?: string;
  phoneNumber?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function countPhoneDigits(value: string): number {
  return value.replace(/\D/g, "").length;
}

function validateBookingForm(state: BookingFormState): FormErrors {
  const errors: FormErrors = {};

  if (!state.date.trim()) {
    errors.date = "Please select a tour date.";
  }

  const parsedGuests = Number.parseInt(state.guests, 10);
  if (!state.guests.trim() || !/^\d+$/.test(state.guests) || parsedGuests < 1) {
    errors.guests = "Enter a valid number of guests (1 or more).";
  }

  if (state.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const trimmedEmail = state.email.trim();
  if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  const whatsappDigits = countPhoneDigits(state.whatsappNumber);
  if (whatsappDigits < 6 || whatsappDigits > 15) {
    errors.whatsappNumber = "Enter a valid WhatsApp phone number (6–15 digits).";
  }

  const phoneDigits = countPhoneDigits(state.phoneNumber);
  if (phoneDigits < 6 || phoneDigits > 15) {
    errors.phoneNumber = "Enter a valid phone number (6–15 digits).";
  }

  return errors;
}

const TOUR_LOCALIZED: Record<
  string,
  {
    title: LocalizedDict;
    description: LocalizedDict;
    city: LocalizedDict;
    duration: LocalizedDict;
  }
> = {
  "pyramids-of-giza": {
    title: { en: "Pyramids of Giza", ar: "أهرامات الجيزة" },
    description: {
      en: "Explore the Great Pyramids of Cheops, Khafre, and Menkaure along with the Great Sphinx.",
      ar: "استكشف أهرامات خوفو وخفرع ومنقرع العظيمة مع تمثال أبو الهول.",
    },
    city: { en: "Giza", ar: "الجيزة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
  "grand-egyptian-museum": {
    title: { en: "Grand Egyptian Museum", ar: "المتحف المصري الكبير" },
    description: {
      en: "Discover thousands of ancient Egyptian artifacts, royal galleries, and monumental treasures.",
      ar: "اكتشف آلاف القطع الأثرية المصرية القديمة والقاعات الملكية والكنوز الضخمة.",
    },
    city: { en: "Giza", ar: "الجيزة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
  "nile-cruise-night-cairo": {
    title: { en: "Nile Cruise Night Cairo", ar: "رحلة نيلية ليلية في القاهرة" },
    description: {
      en: "Enjoy an evening sail along the Nile in Cairo with dinner, live entertainment, and illuminated city views from the water.",
      ar: "استمتع بجولة مسائية في نهر النيل بالقاهرة مع عشاء وفقرات فنية وإطلالات مضيئة على المدينة.",
    },
    city: { en: "Cairo", ar: "القاهرة" },
    duration: { en: "Evening", ar: "مسائي" },
  },
  "saqqara-step-pyramids": {
    title: { en: "Saqqara Step Pyramids", ar: "هرم سقارة المدرج" },
    description: {
      en: "Visit Djoser's iconic Step Pyramid at Saqqara—the earliest colossal stone building in Egypt.",
      ar: "زر هرم زوسر المدرج الشهير في سقارة، أقدم بناء حجري ضخم في تاريخ مصر.",
    },
    city: { en: "Giza", ar: "الجيزة" },
    duration: { en: "Full Day", ar: "يوم كامل" },
  },
  "memphis-old-capital": {
    title: { en: "Memphis Old Capital", ar: "منف العاصمة القديمة" },
    description: {
      en: "Step into the ancient capital of Old Kingdom Egypt, featuring the open-air museum and colossal statue of Ramesses II.",
      ar: "تعرّف على عاصمة الدولة القديمة في مصر، بما تضمه من متحف مفتوح وتمثال رمسيس الثاني الضخم.",
    },
    city: { en: "Giza", ar: "الجيزة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
  "dahshur-countryside": {
    title: { en: "Dahshur Countryside", ar: "ريف دهشور" },
    description: {
      en: "Experience authentic Egyptian village life, lush palm groves, and tranquil rural landscapes bordering the desert edge.",
      ar: "عِش أجواء الريف المصري الأصيل وبساتين النخيل الوارفة والمناظر الهادئة على حافة الصحراء.",
    },
    city: { en: "Giza", ar: "الجيزة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
  "pyramids-of-dahshur": {
    title: { en: "Pyramids of Dahshur", ar: "أهرامات دهشور" },
    description: {
      en: "Explore the Bent Pyramid and Red Pyramid of Sneferu at Dahshur with fewer crowds and sweeping desert views.",
      ar: "استكشف الهرم المنحني والهرم الأحمر للملك سنفرو في دهشور وسط أجواء هادئة وإطلالات صحراوية واسعة.",
    },
    city: { en: "Giza", ar: "الجيزة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
  "salah-eldin-citadel-mohamed-ali-mosque": {
    title: { en: "Salah El-Din Citadel & Mohamed Ali Mosque", ar: "قلعة صلاح الدين ومسجد محمد علي" },
    description: {
      en: "Tour the medieval hilltop fortress and the iconic alabaster Ottoman mosque overlooking Cairo.",
      ar: "تجوّل في القلعة التاريخية ومسجد محمد علي المرمر المطل على القاهرة.",
    },
    city: { en: "Cairo", ar: "القاهرة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
  "national-civilization-museum": {
    title: { en: "National Museum of Egyptian Civilization", ar: "المتحف القومي للحضارة المصرية" },
    description: {
      en: "Trace Egypt's story from prehistory to modern times, including the Royal Mummies Hall.",
      ar: "تعرّف على تاريخ مصر من عصور ما قبل التاريخ حتى العصر الحديث وقاعة المومياوات الملكية.",
    },
    city: { en: "Cairo", ar: "القاهرة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
  "religious-complex": {
    title: { en: "Religious Complex", ar: "مجمع الأديان" },
    description: {
      en: "Walk through historic Coptic churches, the Ben Ezra Synagogue, and the Mosque of Amr ibn al-As.",
      ar: "تجوّل بين الكنائس القبطية التاريخية ومعبد بن عزرا وجامع عمرو بن العاص.",
    },
    city: { en: "Cairo", ar: "القاهرة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
  "cave-church": {
    title: { en: "Cave Church", ar: "كنيسة الكهف" },
    description: {
      en: "Visit the Monastery of Saint Simon the Tanner carved into the Mokattam cliffs.",
      ar: "زر دير القديس سمعان الخراز المنحوت في جبل المقطم.",
    },
    city: { en: "Cairo", ar: "القاهرة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
  "khan-el-khalili-old-market": {
    title: { en: "Khan El-Khalili Old Market", ar: "سوق خان الخليلي القديم" },
    description: {
      en: "Wander lantern-lit alleys, brass workshops, spices, and traditional tea houses in Islamic Cairo.",
      ar: "تجوّل في الأزقة المضاءة بالفوانيس وورش النحاس والتوابل والمقاهي التراثية.",
    },
    city: { en: "Cairo", ar: "القاهرة" },
    duration: { en: "Evening", ar: "مسائي" },
  },
  "egyptian-museum-tahrir-square": {
    title: { en: "Egyptian Museum Tahrir Square", ar: "المتحف المصري بميدان التحرير" },
    description: {
      en: "Explore classic pharaonic statues, papyri, and funerary art in the heart of downtown Cairo.",
      ar: "استكشف التماثيل الفرعونية والبرديات والفنون الجنائزية في قلب وسط القاهرة.",
    },
    city: { en: "Cairo", ar: "القاهرة" },
    duration: { en: "Half Day", ar: "نصف يوم" },
  },
};

const UI_COPY: Record<string, LocalizedDict> = {
  backToTours: { en: "Back to Tours", ar: "العودة إلى الرحلات" },
  egyptSuffix: { en: "Egypt", ar: "مصر" },
  overviewTab: { en: "Overview", ar: "نظرة عامة" },
  itineraryTab: { en: "Itinerary", ar: "خط السير" },
  includedTab: { en: "What's Included", ar: "ما تشمله الرحلة" },
  highlightsHeading: { en: "Tour Highlights", ar: "أبرز المحطات" },
  itineraryHeading: { en: "Sample Itinerary", ar: "جدول الرحلة المقترح" },
  includedHeading: { en: "Included in Your Tour", ar: "المشمول في الرحلة" },
  perPerson: { en: "/ person", ar: "/ للفرد" },
  bookTitle: { en: "Book Your Tour", ar: "احجز رحلتك" },
  selectDate: { en: "Select Date", ar: "اختر التاريخ" },
  guestsLabel: { en: "Number of Guests", ar: "عدد الضيوف" },
  guestsPlaceholder: { en: "Enter number of guests", ar: "أدخل عدد الضيوف" },
  fullNamePlaceholder: { en: "Full Name (e.g. Alex Morgan)", ar: "الاسم الكامل" },
  emailPlaceholder: { en: "Email Address (traveler@example.com)", ar: "البريد الإلكتروني" },
  whatsappLabel: { en: "WhatsApp Number", ar: "رقم واتساب" },
  phoneLabel: { en: "Phone Number", ar: "رقم الهاتف" },
  totalPrice: { en: "Total Price", ar: "السعر الإجمالي" },
  payOnArrival: { en: "Pay on Arrival — No online payment required", ar: "الدفع عند الوصول — لا يتطلب دفعًا إلكترونيًا" },
  confirmBooking: { en: "Confirm Booking", ar: "تأكيد الحجز" },
  confirmedTitle: { en: "Booking Confirmed", ar: "تم تأكيد الحجز" },
  contactSoon: {
    en: "We have received your request and will contact you as soon as possible via WhatsApp or email to finalize pickup details.",
    ar: "تم استلام طلبك وسنتواصل معك في أقرب وقت ممكن عبر واتساب أو البريد الإلكتروني لتأكيد تفاصيل الاستقبال.",
  },
  referenceLabel: { en: "Reference", ar: "رقم المرجع" },
  copiedLabel: { en: "Copied", ar: "تم النسخ" },
  copyLabel: { en: "Copy", ar: "نسخ" },
  guestSummary: { en: "Guest", ar: "الضيف" },
  dateSummary: { en: "Date", ar: "التاريخ" },
  guestsSummary: { en: "Guests", ar: "الضيوف" },
  totalSummary: { en: "Total (Pay on Arrival)", ar: "الإجمالي (الدفع عند الوصول)" },
  doneButton: { en: "Book Another / Done", ar: "حجز آخر / تم" },
};

function getGalleryForSlug(slug: string, fallbackImage: string): string[] {
  switch (slug) {
    case "pyramids-of-giza": return PYRAMIDS_GALLERY;
    case "nile-cruise-night-cairo": return NILE_GALLERY;
    case "grand-egyptian-museum": return GEM_GALLERY;
    case "saqqara-step-pyramids": return SAQQARA_GALLERY;
    case "memphis-old-capital": return MEMPHIS_OLD_CAPITAL_GALLERY;
    case "dahshur-countryside": return DAHSHUR_COUNTRYSIDE_GALLERY;
    case "pyramids-of-dahshur": return PYRAMIDS_OF_DAHSHUR_GALLERY;
    case "salah-eldin-citadel-mohamed-ali-mosque": return SALAH_ELDIN_CITADEL_GALLERY;
    case "cave-church": return CAVE_CHURCH_GALLERY;
    case "khan-el-khalili-old-market": return KHAN_EL_KHALILI_GALLERY;
    case "egyptian-museum-tahrir-square": return EGYPTIAN_MUSEUM_TAHRIR_GALLERY;
    case "national-civilization-museum": return NATIONAL_MUSEUM_CIVILIZATION_GALLERY;
    case "religious-complex": return RELIGION_COMPLEX_GALLERY;
    default: return [fallbackImage || FALLBACK_IMAGE];
  }
}

function readStringArray(tour: unknown, key: string): string[] {
  if (!tour || typeof tour !== "object") return [];
  const value = (tour as Record<string, unknown>)[key];
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

export default function TourDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const { language } = useLanguage();
  const langCode = resolveLangCode(language.id);
  const isRtl = language.dir === "rtl";

  const tour = useMemo(
    () => ALL_TOURS.find((item) => item.slug === slug) ?? ALL_TOURS[0],
    [slug]
  );

  const gallery = useMemo(
    () => getGalleryForSlug(tour.slug, tour.image),
    [tour.slug, tour.image]
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<ConfirmedSnapshot | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [formState, setFormState] = useState<BookingFormState>({
    date: "",
    guests: "",
    fullName: "",
    email: "",
    whatsappCode: "EG +20",
    whatsappNumber: "",
    phoneCode: "EG +20",
    phoneNumber: "",
  });

  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [tour.slug]);

  useEffect(() => {
    const container = thumbStripRef.current;
    if (!container) return;
    const activeThumb = container.children[activeImageIndex] as HTMLElement | undefined;
    activeThumb?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeImageIndex, gallery.length]);

  useEffect(() => {
    if (gallery.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      } else if (e.key === "ArrowRight") {
        setActiveImageIndex((prev) => (prev + 1) % gallery.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [gallery.length]);

  const tPick = (dict: LocalizedDict | undefined, fallback: string) =>
    pickText(dict, langCode) || fallback;

  const localizedTour = TOUR_LOCALIZED[tour.slug];
  const title = tPick(localizedTour?.title, tour.title);
  const description = tPick(localizedTour?.description, tour.description);
  const cityLabel = tPick(localizedTour?.city, tour.city);
  const durationLabel = tPick(localizedTour?.duration, tour.duration);

  const tUi = (key: keyof typeof UI_COPY, fallback: string) =>
    tPick(UI_COPY[key], fallback);

  const highlights = useMemo(() => readStringArray(tour, "highlights"), [tour]);
  const itinerary = useMemo(() => readStringArray(tour, "itinerary"), [tour]);
  const included = useMemo(() => readStringArray(tour, "included"), [tour]);

  const guestCount = useMemo(() => {
    const parsed = Number.parseInt(formState.guests, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [formState.guests]);

  const totalPrice = guestCount * PRICE_PER_PERSON;

  const errors = useMemo(() => validateBookingForm(formState), [formState]);
  const isFormValid = Object.keys(errors).length === 0;

  const handleGuestsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, "");
    setFormState((prev) => ({ ...prev, guests: digitsOnly }));
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const handleCopyRef = async (refCode: string) => {
    try {
      await navigator.clipboard.writeText(refCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      setCopiedRef(false);
    }
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);
    setSubmitError(null);

    if (!isFormValid || isSubmitting) {
      setSubmitError("Please complete all required fields with valid information.");
      return;
    }

    setIsSubmitting(true);

    const finalGuests = guestCount;
    const finalTotal = finalGuests * PRICE_PER_PERSON;
    const refCode = `AE-${Math.floor(100000 + Math.random() * 900000)}`;
    const resolvedEmail = formState.email.trim();
    const resolvedName = formState.fullName.trim();
    const resolvedDate = formState.date.trim();
    const whatsappFull = `${formState.whatsappCode} ${formState.whatsappNumber.trim()}`;
    const phoneFull = `${whatsappFull} / ${formState.phoneCode} ${formState.phoneNumber.trim()}`;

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
          reference: refCode,
          tourSlug: tour.slug,
          tourTitle: tour.title,
          region: tour.city,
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
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || `HTTP ${res.status}`);
      }

      setConfirmedSnapshot({
        refCode,
        date: resolvedDate,
        guests: finalGuests,
        totalPrice: finalTotal,
        fullName: resolvedName,
        email: resolvedEmail,
        whatsapp: whatsappFull,
        phone: `${formState.phoneCode} ${formState.phoneNumber.trim()}`,
      });
    } catch (err) {
      console.error("Firestore booking error:", err);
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

  const currentImage = gallery[activeImageIndex] || FALLBACK_IMAGE;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="relative min-h-screen bg-[#120d08] text-amber-50 overflow-x-clip"
    >
      <div
        className="fixed inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: `url('${HOME_WALLPAPER_URL}')` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#120d08]/70 via-[#18110a]/65 to-[#120d08]/90 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <Link
          href="/tours"
          className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/40 bg-[#181109]/90 px-4 py-2 text-xs font-semibold text-[#F5D076] hover:border-[#F5D076] transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{tUi("backToTours", "Back to Tours")}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-6">
            <section className="rounded-3xl border border-[#D99B26]/35 bg-[#181109]/95 overflow-hidden shadow-2xl">
              <div className="relative h-72 sm:h-96 w-full bg-[#0e0905]">
                <img
                  src={currentImage}
                  alt={title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous image"
                      className="absolute start-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B26]/50 bg-black/70 text-[#F5D076] hover:border-[#F5D076] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next image"
                      className="absolute end-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B26]/50 bg-black/70 text-[#F5D076] hover:border-[#F5D076] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <span className="absolute bottom-3 end-3 rounded-full border border-[#D99B26]/40 bg-black/75 px-3 py-1 text-xs font-semibold text-[#F5D076]">
                      {activeImageIndex + 1} / {gallery.length}
                    </span>
                  </>
                )}
              </div>

              {gallery.length > 1 && (
                <div
                  ref={thumbStripRef}
                  className="flex gap-2 overflow-x-auto p-3 bg-[#120c06] scroll-smooth"
                >
                  {gallery.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded-xl border transition cursor-pointer ${
                        idx === activeImageIndex
                          ? "border-[#F5D076] ring-2 ring-[#F5D076]/50"
                          : "border-[#D99B26]/25 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${title} ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-xs text-amber-200/80">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#D99B26]" />
                    {cityLabel}, {tUi("egyptSuffix", "Egypt")}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#D99B26]" />
                    {durationLabel}
                  </span>
                </div>

                <h1 className="font-serif text-3xl font-bold text-white">{title}</h1>
                <p className="text-sm text-amber-100/80 leading-relaxed">{description}</p>

                <div className="flex gap-2 pt-2 border-t border-[#D99B26]/20">
                  {(["overview", "itinerary", "included"] as TabKey[]).map((tab) => {
                    const label =
                      tab === "overview"
                        ? tUi("overviewTab", "Overview")
                        : tab === "itinerary"
                          ? tUi("itineraryTab", "Itinerary")
                          : tUi("includedTab", "What's Included");
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                          activeTab === tab
                            ? "bg-[#F5D076] text-slate-950"
                            : "bg-[#120c06] text-amber-100/75 border border-[#D99B26]/25 hover:border-[#F5D076]"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {activeTab === "overview" && highlights.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <h2 className="font-serif text-lg font-bold text-[#F5D076]">
                      {tUi("highlightsHeading", "Tour Highlights")}
                    </h2>
                    <ul className="space-y-2 text-sm text-amber-100/85">
                      {highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-[#F5D076] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "itinerary" && itinerary.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <h2 className="font-serif text-lg font-bold text-[#F5D076]">
                      {tUi("itineraryHeading", "Sample Itinerary")}
                    </h2>
                    <ol className="space-y-2 text-sm text-amber-100/85 list-decimal list-inside">
                      {itinerary.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {activeTab === "included" && included.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <h2 className="font-serif text-lg font-bold text-[#F5D076]">
                      {tUi("includedHeading", "Included in Your Tour")}
                    </h2>
                    <ul className="space-y-2 text-sm text-amber-100/85">
                      {included.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5 rounded-3xl border border-[#D99B26]/40 bg-gradient-to-b from-[#1e150b]/98 via-[#181109]/98 to-[#120c06]/98 p-6 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-md">
            {confirmedSnapshot ? (
              <div className="space-y-5 py-2">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/50 bg-gradient-to-br from-emerald-500/25 to-emerald-950/80 text-emerald-300 shadow-[0_0_35px_rgba(16,185,129,0.28)]">
                    <Check className="h-8 w-8 stroke-[2.5]" />
                    <span className="absolute -top-1.5 -end-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#F5D076]/60 bg-[#181109] text-[#F5D076]">
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-serif text-3xl font-bold text-white tracking-tight">
                      {tUi("confirmedTitle", "Booking Confirmed")}
                    </h2>
                    <p className="text-xs sm:text-sm text-amber-100/80 leading-relaxed max-w-sm mx-auto">
                      {tUi(
                        "contactSoon",
                        "We have received your request and will contact you as soon as possible via WhatsApp or email to finalize pickup details."
                      )}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/45 bg-[#120c06] px-4 py-1.5 text-xs">
                    <span className="text-amber-100/65">
                      {tUi("referenceLabel", "Reference")}:
                    </span>
                    <span className="font-mono font-bold text-[#F5D076] tracking-wider">
                      {confirmedSnapshot.refCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyRef(confirmedSnapshot.refCode)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#D99B26]/20 px-2 py-0.5 text-[11px] font-semibold text-[#F5D076] hover:bg-[#D99B26]/35 transition cursor-pointer"
                    >
                      <Copy className="h-3 w-3" />
                      <span>
                        {copiedRef
                          ? tUi("copiedLabel", "Copied")
                          : tUi("copyLabel", "Copy")}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D99B26]/25 bg-[#110b06]/90 p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-[#D99B26]/15 pb-2.5">
                    <span className="text-amber-100/65">
                      {tUi("guestSummary", "Guest")}
                    </span>
                    <span className="font-semibold text-white">
                      {confirmedSnapshot.fullName}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-b border-[#D99B26]/15 pb-2.5">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#D99B26] shrink-0" />
                      <div>
                        <div className="text-[10px] text-amber-100/55">
                          {tUi("dateSummary", "Date")}
                        </div>
                        <div className="font-semibold text-amber-50">
                          {confirmedSnapshot.date}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Users className="h-3.5 w-3.5 text-[#D99B26] shrink-0" />
                      <div>
                        <div className="text-[10px] text-amber-100/55">
                          {tUi("guestsSummary", "Guests")}
                        </div>
                        <div className="font-semibold text-amber-50">
                          {confirmedSnapshot.guests}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-b border-[#D99B26]/15 pb-2.5">
                    <div className="flex items-center gap-2 text-amber-100/80">
                      <PhoneCall className="h-3.5 w-3.5 text-[#D99B26] shrink-0" />
                      <span className="truncate">{confirmedSnapshot.whatsapp}</span>
                    </div>
                    <div className="flex items-center gap-2 text-amber-100/80">
                      <Mail className="h-3.5 w-3.5 text-[#D99B26] shrink-0" />
                      <span className="truncate">{confirmedSnapshot.email}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-0.5">
                    <span className="text-amber-100/75">
                      {tUi("totalSummary", "Total (Pay on Arrival)")}
                    </span>
                    <span className="font-serif text-xl font-extrabold text-[#F5D076]">
                      ${confirmedSnapshot.totalPrice}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmedSnapshot(null);
                    setHasSubmitted(false);
                    setCopiedRef(false);
                    setFormState((prev) => ({ ...prev, guests: "" }));
                  }}
                  className="w-full rounded-xl bg-gradient-to-r from-[#F5D076] to-[#D99B26] py-3.5 text-sm font-bold text-slate-950 shadow-lg hover:brightness-105 transition cursor-pointer"
                >
                  {tUi("doneButton", "Book Another / Done")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} noValidate className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-[#D99B26]/20 pb-4">
                  <h2 className="font-serif text-2xl font-bold text-white">
                    {tUi("bookTitle", "Book Your Tour")}
                  </h2>
                  <div>
                    <span className="font-serif text-2xl font-bold text-[#F5D076]">
                      ${PRICE_PER_PERSON}
                    </span>
                    <span className="ms-1 text-xs text-amber-100/70">
                      {tUi("perPerson", "/ person")}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-amber-100/80">
                      {tUi("selectDate", "Select Date")} *
                    </label>
                    <input
                      type="date"
                      required
                      value={formState.date}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, date: e.target.value }))
                      }
                      className={`w-full rounded-xl border bg-[#120c06] px-3.5 py-2.5 text-sm text-white focus:outline-none ${
                        hasSubmitted && errors.date
                          ? "border-rose-500 focus:border-rose-400"
                          : "border-[#D99B26]/30 focus:border-[#F5D076]"
                      }`}
                    />
                    {hasSubmitted && errors.date && (
                      <p className="text-[11px] text-rose-400">{errors.date}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-amber-100/80">
                      {tUi("guestsLabel", "Number of Guests")} *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      autoComplete="off"
                      required
                      value={formState.guests}
                      onChange={handleGuestsChange}
                      placeholder={tUi("guestsPlaceholder", "Enter number of guests")}
                      className={`w-full rounded-xl border bg-[#120c06] px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:outline-none ${
                        hasSubmitted && errors.guests
                          ? "border-rose-500 focus:border-rose-400"
                          : "border-[#D99B26]/30 focus:border-[#F5D076]"
                      }`}
                    />
                    {hasSubmitted && errors.guests && (
                      <p className="text-[11px] text-rose-400">{errors.guests}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <input
                    type="text"
                    required
                    value={formState.fullName}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    placeholder={tUi("fullNamePlaceholder", "Full Name (e.g. Alex Morgan)")}
                    className={`w-full rounded-xl border bg-[#120c06] px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:outline-none ${
                      hasSubmitted && errors.fullName
                        ? "border-rose-500 focus:border-rose-400"
                        : "border-[#D99B26]/30 focus:border-[#F5D076]"
                    }`}
                  />
                  {hasSubmitted && errors.fullName && (
                    <p className="text-[11px] text-rose-400">{errors.fullName}</p>
                  )}
                </div>

                <div className="space-y-1">
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder={tUi("emailPlaceholder", "Email Address (traveler@example.com)")}
                    className={`w-full rounded-xl border bg-[#120c06] px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:outline-none ${
                      hasSubmitted && errors.email
                        ? "border-rose-500 focus:border-rose-400"
                        : "border-[#D99B26]/30 focus:border-[#F5D076]"
                    }`}
                  />
                  {hasSubmitted && errors.email && (
                    <p className="text-[11px] text-rose-400">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-amber-100/80">
                    {tUi("whatsappLabel", "WhatsApp Number")} *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formState.whatsappCode}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, whatsappCode: e.target.value }))
                      }
                      className="w-28 rounded-xl border border-[#D99B26]/30 bg-[#120c06] px-2.5 py-2.5 text-xs text-white focus:border-[#F5D076] focus:outline-none"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      value={formState.whatsappNumber}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          whatsappNumber: e.target.value.replace(/[^\d\s-]/g, ""),
                        }))
                      }
                      placeholder="100 123 4567"
                      className={`flex-1 rounded-xl border bg-[#120c06] px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:outline-none ${
                        hasSubmitted && errors.whatsappNumber
                          ? "border-rose-500 focus:border-rose-400"
                          : "border-[#D99B26]/30 focus:border-[#F5D076]"
                      }`}
                    />
                  </div>
                  {hasSubmitted && errors.whatsappNumber && (
                    <p className="text-[11px] text-rose-400">{errors.whatsappNumber}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-amber-100/80">
                    {tUi("phoneLabel", "Phone Number")} *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formState.phoneCode}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, phoneCode: e.target.value }))
                      }
                      className="w-28 rounded-xl border border-[#D99B26]/30 bg-[#120c06] px-2.5 py-2.5 text-xs text-white focus:border-[#F5D076] focus:outline-none"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      value={formState.phoneNumber}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          phoneNumber: e.target.value.replace(/[^\d\s-]/g, ""),
                        }))
                      }
                      placeholder="100 123 4567"
                      className={`flex-1 rounded-xl border bg-[#120c06] px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:outline-none ${
                        hasSubmitted && errors.phoneNumber
                          ? "border-rose-500 focus:border-rose-400"
                          : "border-[#D99B26]/30 focus:border-[#F5D076]"
                      }`}
                    />
                  </div>
                  {hasSubmitted && errors.phoneNumber && (
                    <p className="text-[11px] text-rose-400">{errors.phoneNumber}</p>
                  )}
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-[#D99B26]/25 bg-[#120c06] px-4 py-3">
                  <span className="text-sm text-amber-100/80">
                    {tUi("totalPrice", "Total Price")}
                  </span>
                  <span className="font-serif text-xl font-bold text-[#F5D076]">
                    ${totalPrice}
                  </span>
                </div>

                <p className="text-center text-[11px] text-amber-100/60">
                  {tUi("payOnArrival", "Pay on Arrival — No online payment required")}
                </p>

                {submitError && (
                  <p className="text-center text-xs text-rose-400">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="w-full rounded-xl bg-gradient-to-r from-[#F5D076] to-[#D99B26] py-3.5 text-sm font-bold text-slate-950 shadow-lg hover:brightness-105 transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "..." : tUi("confirmBooking", "Confirm Booking")}
                </button>
              </form>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
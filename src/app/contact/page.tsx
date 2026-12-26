"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  AlertCircle,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { LocalizedDict, pickText, resolveLangCode } from "../../lib/i18n";

const WHATSAPP_NUMBER = "201000000000";

const WALLPAPER_IMAGE =
  "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1600&q=80";

const CONTACT_EMAIL = "ahlanegypt1@gmail.com";

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  message: string;
}

const CONTACT_TEXT: Record<string, LocalizedDict> = {
  backToHome: {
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
    en: "Plan Your Journey",
    es: "Planifica tu viaje",
    fr: "Préparez votre voyage",
    it: "Pianifica il tuo viaggio",
    de: "Reise planen",
    pt: "Planeje sua viagem",
    ru: "Спланируйте путешествие",
    "zh-CN": "规划您的旅程",
    tr: "Yolculuğunuzu Planlayın",
    ar: "خطط لرحلتك",
  },
  titlePrefix: {
    en: "Contact",
    es: "Contactar con",
    fr: "Contacter",
    it: "Contatta",
    de: "Kontakt zu",
    pt: "Fale com a",
    ru: "Связаться с",
    "zh-CN": "联系",
    tr: "İletişim:",
    ar: "تواصل مع",
  },
  subtitle: {
    en: "Have a question about custom itineraries, group tours, pickup points, or booking details? Reach out on WhatsApp, send an email, or leave a message below.",
    es: "¿Tienes preguntas sobre itinerarios a medida, tours grupales, puntos de recogida o reservas? Escríbenos por WhatsApp, correo o deja un mensaje aquí.",
    fr: "Une question sur nos circuits sur mesure, visites de groupe, lieux de prise en charge ou réservations ? Contactez-nous sur WhatsApp, par e-mail ou ci-dessous.",
    it: "Hai domande su itinerari su misura, tour di gruppo, punti di prelievo o prenotazioni? Scrivici su WhatsApp, via email o qui sotto.",
    de: "Fragen zu individuellen Routen, Gruppenreisen, Abholpunkten oder Buchungen? Schreiben Sie uns per WhatsApp, E-Mail oder über das Formular.",
    pt: "Tem dúvidas sobre roteiros personalizados, passeios em grupo, embarque ou reservas? Fale conosco pelo WhatsApp, e-mail ou abaixo.",
    ru: "Есть вопросы по индивидуальным маршрутам, групповым турам, трансферам или бронированию? Напишите в WhatsApp, на почту или через форму.",
    "zh-CN": "对定制行程、团队游、接送点或预订详情有任何疑问？欢迎通过 WhatsApp、电子邮件或下方留言与我们联系。",
    tr: "Özel rotalar, grup turları, transfer noktaları veya rezervasyon detayları hakkında sorunuz mu var? WhatsApp, e-posta veya aşağıdaki formdan ulaşın.",
    ar: "هل لديك استفسار حول البرامج المخصصة أو الرحلات الجماعية أو نقاط الاستقبال أو تفاصيل الحجز؟ تواصل معنا عبر واتساب أو البريد الإلكتروني أو أرسل رسالتك أدناه.",
  },
  whatsappTitle: {
    en: "Chat on WhatsApp",
    es: "Chatear por WhatsApp",
    fr: "Discuter sur WhatsApp",
    it: "Chatta su WhatsApp",
    de: "Per WhatsApp chatten",
    pt: "Conversar no WhatsApp",
    ru: "Написать в WhatsApp",
    "zh-CN": "通过 WhatsApp 聊天",
    tr: "WhatsApp ile Sohbet",
    ar: "تحدث عبر واتساب",
  },
  whatsappSub: {
    en: "Fastest response for tour availability & planning",
    es: "Respuesta rápida sobre disponibilidad y planificación",
    fr: "Réponse rapide pour disponibilités et organisation",
    it: "Risposta rapida per disponibilità e organizzazione",
    de: "Schnelle Antwort zu Verfügbarkeit & Planung",
    pt: "Resposta rápida sobre disponibilidade e roteiro",
    ru: "Быстрый ответ о наличии мест и планировании",
    "zh-CN": "最快回复行程余位与规划咨询",
    tr: "Tur müsaitliği ve planlama için en hızlı yanıt",
    ar: "أسرع استجابة لمعرفة المواعيد وتخطيط الرحلات",
  },
  whatsappDesc: {
    en: "Tap below to open WhatsApp directly with our team and start chatting right away.",
    es: "Toca abajo para abrir WhatsApp con nuestro equipo y chatear al instante.",
    fr: "Appuyez ci-dessous pour ouvrir WhatsApp directement avec notre équipe.",
    it: "Tocca qui sotto per aprire subito WhatsApp con il nostro team.",
    de: "Unten tippen, um direkt einen WhatsApp-Chat mit unserem Team zu starten.",
    pt: "Toque abaixo para abrir o WhatsApp com nossa equipe e conversar agora.",
    ru: "Нажмите ниже, чтобы открыть WhatsApp с нашей командой и начать чат.",
    "zh-CN": "点击下方直接打开 WhatsApp 与我们的团队即时沟通。",
    tr: "Ekibimizle doğrudan WhatsApp açmak ve hemen sohbete başlamak için dokunun.",
    ar: "اضغط بالأسفل لفتح واتساب مباشرة مع فريقنا وبدء المحادثة فوراً.",
  },
  whatsappBtn: {
    en: "Message Us on WhatsApp",
    es: "Escríbenos en WhatsApp",
    fr: "Nous écrire sur WhatsApp",
    it: "Scrivici su WhatsApp",
    de: "Nachricht auf WhatsApp",
    pt: "Enviar mensagem no WhatsApp",
    ru: "Написать в WhatsApp",
    "zh-CN": "在 WhatsApp 上给我们发消息",
    tr: "WhatsApp'tan Mesaj Gönder",
    ar: "راسلنا على واتساب",
  },
  whatsappAria: {
    en: "Open WhatsApp chat with AhlanEgypt",
    es: "Abrir chat de WhatsApp con AhlanEgypt",
    fr: "Ouvrir le chat WhatsApp avec AhlanEgypt",
    it: "Apri la chat WhatsApp con AhlanEgypt",
    de: "WhatsApp-Chat mit AhlanEgypt öffnen",
    pt: "Abrir chat do WhatsApp com a AhlanEgypt",
    ru: "Открыть чат WhatsApp с AhlanEgypt",
    "zh-CN": "打开与 AhlanEgypt 的 WhatsApp 聊天",
    tr: "AhlanEgypt ile WhatsApp sohbeti aç",
    ar: "فتح محادثة واتساب مع أهلاً مصر",
  },
  directInfoTitle: {
    en: "Direct Contact Info",
    es: "Información de contacto directo",
    fr: "Coordonnées directes",
    it: "Contatti diretti",
    de: "Direkte Kontaktdaten",
    pt: "Contato direto",
    ru: "Прямые контакты",
    "zh-CN": "直接联系方式",
    tr: "Doğrudan İletişim Bilgileri",
    ar: "معلومات التواصل المباشر",
  },
  gmailLabel: {
    en: "Gmail",
    es: "Correo electrónico",
    fr: "E-mail",
    it: "Email",
    de: "E-Mail",
    pt: "E-mail",
    ru: "Электронная почта",
    "zh-CN": "电子邮箱",
    tr: "E-posta",
    ar: "البريد الإلكتروني",
  },
  areasLabel: {
    en: "Operating Areas",
    es: "Zonas de operación",
    fr: "Zones d'intervention",
    it: "Aree operative",
    de: "Einsatzgebiete",
    pt: "Áreas de atuação",
    ru: "Регионы работы",
    "zh-CN": "服务区域",
    tr: "Hizmet Bölgeleri",
    ar: "مناطق التشغيل",
  },
  areasValue: {
    en: "Giza, Cairo, Fayoum & Alexandria, Egypt",
    es: "Guiza, El Cairo, Fayum y Alejandría, Egipto",
    fr: "Gizeh, Le Caire, Fayoum et Alexandrie, Égypte",
    it: "Giza, Il Cairo, Fayoum e Alessandria, Egitto",
    de: "Gizeh, Kairo, Fayoum & Alexandria, Ägypten",
    pt: "Gizé, Cairo, Fayoum e Alexandria, Egito",
    ru: "Гиза, Каир, Фаюм и Александрия, Египет",
    "zh-CN": "埃及吉萨、开罗、法尤姆和亚历山大",
    tr: "Gize, Kahire, Fayyum ve İskenderiye, Mısır",
    ar: "الجيزة، القاهرة، الفيوم والإسكندرية، مصر",
  },
  readyTitle: {
    en: "Ready to Send to Gmail",
    es: "Listo para enviar por correo",
    fr: "Prêt pour l'envoi par e-mail",
    it: "Pronto per l'invio via email",
    de: "Bereit zum Senden per E-Mail",
    pt: "Pronto para enviar por e-mail",
    ru: "Готово к отправке на почту",
    "zh-CN": "已准备好发送邮件",
    tr: "E-posta Göndermeye Hazır",
    ar: "الرسالة جاهزة للإرسال إلى Gmail",
  },
  readyDescPart1: {
    en: "Your message for",
    es: "Tu mensaje para",
    fr: "Votre message pour",
    it: "Il tuo messaggio per",
    de: "Ihre Nachricht an",
    pt: "Sua mensagem para",
    ru: "Ваше сообщение для",
    "zh-CN": "您发往",
    tr: "Şu adrese gönderilecek mesajınız:",
    ar: "تم تجهيز رسالتك إلى",
  },
  readyDescPart2: {
    en: "has been prepared. If your email app didn't open automatically, choose one of the buttons below:",
    es: "está listo. Si tu app de correo no se abrió automáticamente, elige una opción abajo:",
    fr: "est prêt. Si votre messagerie ne s'est pas ouverte automatiquement, choisissez une option ci-dessous :",
    it: "è pronto. Se l'app email non si è aperta automaticamente, scegli un'opzione qui sotto:",
    de: "ist vorbereitet. Falls sich Ihr E-Mail-Programm nicht automatisch öffnete, wählen Sie unten:",
    pt: "foi preparado. Se seu app de e-mail não abriu automaticamente, escolha abaixo:",
    ru: "подготовлено. Если почтовый клиент не открылся автоматически, выберите вариант ниже:",
    "zh-CN": "的消息已准备好。如果邮件客户端未自动打开，请选择以下方式之一：",
    tr: "hazırlandı. E-posta uygulamanız otomatik açılmadıysa aşağıdaki seçeneklerden birini seçin:",
    ar: ". إذا لم يُفتح تطبيق البريد تلقائياً، اختر أحد الخيارات التالية:",
  },
  openGmailBtn: {
    en: "Open in Gmail (Web)",
    es: "Abrir en Gmail (Web)",
    fr: "Ouvrir dans Gmail (Web)",
    it: "Apri in Gmail (Web)",
    de: "In Gmail öffnen (Web)",
    pt: "Abrir no Gmail (Web)",
    ru: "Открыть в Gmail (Веб)",
    "zh-CN": "在网页版 Gmail 中打开",
    tr: "Gmail'de Aç (Web)",
    ar: "فتح في Gmail (الويب)",
  },
  openMailAppBtn: {
    en: "Open Mail App",
    es: "Abrir app de correo",
    fr: "Ouvrir l'application Mail",
    it: "Apri app Mail",
    de: "E-Mail-App öffnen",
    pt: "Abrir app de e-mail",
    ru: "Открыть почтовое приложение",
    "zh-CN": "打开邮件应用",
    tr: "E-posta Uygulamasını Aç",
    ar: "فتح تطبيق البريد",
  },
  sendWhatsappBtn: {
    en: "Send via WhatsApp",
    es: "Enviar por WhatsApp",
    fr: "Envoyer via WhatsApp",
    it: "Invia su WhatsApp",
    de: "Über WhatsApp senden",
    pt: "Enviar pelo WhatsApp",
    ru: "Отправить через WhatsApp",
    "zh-CN": "通过 WhatsApp 发送",
    tr: "WhatsApp ile Gönder",
    ar: "إرسال عبر واتساب",
  },
  newMessageBtn: {
    en: "Write a new message",
    es: "Escribir un nuevo mensaje",
    fr: "Écrire un nouveau message",
    it: "Scrivi un nuovo messaggio",
    de: "Neue Nachricht schreiben",
    pt: "Escrever nova mensagem",
    ru: "Написать новое сообщение",
    "zh-CN": "撰写新消息",
    tr: "Yeni mesaj yaz",
    ar: "كتابة رسالة جديدة",
  },
  formTitle: {
    en: "Send a Message",
    es: "Enviar un mensaje",
    fr: "Envoyer un message",
    it: "Invia un messaggio",
    de: "Nachricht senden",
    pt: "Enviar uma mensagem",
    ru: "Отправить сообщение",
    "zh-CN": "发送消息",
    tr: "Mesaj Gönder",
    ar: "أرسل رسالة",
  },
  formSubtitle: {
    en: "Tell us what you're looking for and we'll help coordinate your trip.",
    es: "Cuéntanos qué buscas y te ayudaremos a coordinar tu viaje.",
    fr: "Dites-nous ce que vous recherchez et nous organiserons votre voyage.",
    it: "Dicci cosa cerchi e ti aiuteremo a organizzare il viaggio.",
    de: "Sagen Sie uns, was Sie suchen – wir helfen bei der Planung Ihrer Reise.",
    pt: "Conte o que você procura e ajudaremos a organizar sua viagem.",
    ru: "Расскажите о ваших пожеланиях, и мы поможем организовать поездку.",
    "zh-CN": "告诉我们您的需求，我们将协助安排您的旅程。",
    tr: "Neler aradığınızı paylaşın, seyahatinizi planlamanıza yardımcı olalım.",
    ar: "أخبرنا بما تبحث عنه وسنساعدك في تنسيق رحلتك بكل سرور.",
  },
  validationError: {
    en: "Please fill in your name, email address, and message.",
    es: "Completa tu nombre, correo electrónico y mensaje.",
    fr: "Veuillez renseigner votre nom, votre adresse e-mail et votre message.",
    it: "Compila nome, indirizzo email e messaggio.",
    de: "Bitte geben Sie Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht ein.",
    pt: "Preencha seu nome, e-mail e mensagem.",
    ru: "Пожалуйста, укажите имя, email и сообщение.",
    "zh-CN": "请填写您的姓名、电子邮箱和留言内容。",
    tr: "Lütfen adınızı, e-posta adresinizi ve mesajınızı doldurun.",
    ar: "يرجى إدخال الاسم الكامل والبريد الإلكتروني والرسالة.",
  },
  fullNameLabel: {
    en: "Full Name",
    es: "Nombre completo",
    fr: "Nom complet",
    it: "Nome completo",
    de: "Vollständiger Name",
    pt: "Nome completo",
    ru: "Полное имя",
    "zh-CN": "姓名",
    tr: "Ad Soyad",
    ar: "الاسم الكامل",
  },
  fullNamePlaceholder: {
    en: "Your full name",
    es: "Tu nombre completo",
    fr: "Votre nom complet",
    it: "Il tuo nome completo",
    de: "Ihr vollständiger Name",
    pt: "Seu nome completo",
    ru: "Ваше имя",
    "zh-CN": "请输入您的姓名",
    tr: "Adınız ve soyadınız",
    ar: "اكتب اسمك الكامل",
  },
  emailLabel: {
    en: "Email Address",
    es: "Correo electrónico",
    fr: "Adresse e-mail",
    it: "Indirizzo email",
    de: "E-Mail-Adresse",
    pt: "Endereço de e-mail",
    ru: "Адрес электронной почты",
    "zh-CN": "电子邮箱",
    tr: "E-posta Adresi",
    ar: "البريد الإلكتروني",
  },
  emailPlaceholder: {
    en: "you@example.com",
    es: "tu@ejemplo.com",
    fr: "vous@exemple.com",
    it: "tu@esempio.com",
    de: "sie@beispiel.de",
    pt: "voce@exemplo.com",
    ru: "you@example.com",
    "zh-CN": "you@example.com",
    tr: "siz@ornek.com",
    ar: "you@example.com",
  },
  phoneLabel: {
    en: "WhatsApp / Phone (Optional)",
    es: "WhatsApp / Teléfono (Opcional)",
    fr: "WhatsApp / Téléphone (Optionnel)",
    it: "WhatsApp / Telefono (Opzionale)",
    de: "WhatsApp / Telefon (Optional)",
    pt: "WhatsApp / Telefone (Opcional)",
    ru: "WhatsApp / Телефон (необязательно)",
    "zh-CN": "WhatsApp / 电话（选填）",
    tr: "WhatsApp / Telefon (İsteğe bağlı)",
    ar: "واتساب / الهاتف (اختياري)",
  },
  phonePlaceholder: {
    en: "+20 100 000 0000",
    es: "+20 100 000 0000",
    fr: "+20 100 000 0000",
    it: "+20 100 000 0000",
    de: "+20 100 000 0000",
    pt: "+20 100 000 0000",
    ru: "+20 100 000 0000",
    "zh-CN": "+20 100 000 0000",
    tr: "+20 100 000 0000",
    ar: "+20 100 000 0000",
  },
  destinationLabel: {
    en: "Destination / Topic",
    es: "Destino / Tema",
    fr: "Destination / Sujet",
    it: "Destinazione / Argomento",
    de: "Reiseziel / Thema",
    pt: "Destino / Assunto",
    ru: "Направление / Тема",
    "zh-CN": "目的地 / 主题",
    tr: "Destinasyon / Konu",
    ar: "الوجهة / الموضوع",
  },
  destGiza: {
    en: "Giza & Pyramids",
    es: "Guiza y Pirámides",
    fr: "Gizeh et Pyramides",
    it: "Giza e Piramidi",
    de: "Gizeh & Pyramiden",
    pt: "Gizé e Pirâmides",
    ru: "Гиза и пирамиды",
    "zh-CN": "吉萨与金字塔",
    tr: "Gize ve Piramitler",
    ar: "الجيزة والأهرامات",
  },
  destCairo: {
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
  destFayoum: {
    en: "Fayoum",
    es: "Fayum",
    fr: "Fayoum",
    it: "Fayoum",
    de: "Fayoum",
    pt: "Fayoum",
    ru: "Фаюм",
    "zh-CN": "法尤姆",
    tr: "Fayyum",
    ar: "الفيوم",
  },
  destAlexandria: {
    en: "Alexandria",
    es: "Alejandría",
    fr: "Alexandrie",
    it: "Alessandria",
    de: "Alexandria",
    pt: "Alexandria",
    ru: "Александрия",
    "zh-CN": "亚历山大",
    tr: "İskenderiye",
    ar: "الإسكندرية",
  },
  destCustom: {
    en: "Custom Itinerary / General",
    es: "Itinerario a medida / General",
    fr: "Itinéraire sur mesure / Général",
    it: "Itinerario su misura / Generale",
    de: "Individuelle Route / Allgemein",
    pt: "Roteiro personalizado / Geral",
    ru: "Индивидуальный маршрут / Общее",
    "zh-CN": "定制行程 / 综合咨询",
    tr: "Özel Rota / Genel",
    ar: "برنامج مخصص / استفسار عام",
  },
  messageLabel: {
    en: "Message",
    es: "Mensaje",
    fr: "Message",
    it: "Messaggio",
    de: "Nachricht",
    pt: "Mensagem",
    ru: "Сообщение",
    "zh-CN": "留言内容",
    tr: "Mesaj",
    ar: "الرسالة",
  },
  messagePlaceholder: {
    en: "Share your preferred dates, number of travelers, or questions...",
    es: "Comparte tus fechas preferidas, número de viajeros o preguntas...",
    fr: "Partagez vos dates souhaitées, le nombre de voyageurs ou vos questions...",
    it: "Indica le date preferite, il numero di viaggiatori o le tue domande...",
    de: "Teilen Sie uns Wunschdaten, Reisende oder Fragen mit...",
    pt: "Informe datas desejadas, número de viajantes ou dúvidas...",
    ru: "Укажите желаемые даты, число путешественников или вопросы...",
    "zh-CN": "请分享您的出行日期、人数或具体问题……",
    tr: "Tercih ettiğiniz tarihleri, kişi sayısını veya sorularınızı paylaşın...",
    ar: "شاركنا التواريخ المفضلة أو عدد المسافرين أو أي استفسارات...",
  },
  directGmailPrefix: {
    en: "Direct Gmail:",
    es: "Correo directo:",
    fr: "E-mail direct :",
    it: "Email diretta:",
    de: "Direkte E-Mail:",
    pt: "E-mail direto:",
    ru: "Прямая почта:",
    "zh-CN": "直接邮箱：",
    tr: "Doğrudan E-posta:",
    ar: "البريد المباشر:",
  },
  sendBtn: {
    en: "Send Message",
    es: "Enviar mensaje",
    fr: "Envoyer le message",
    it: "Invia messaggio",
    de: "Nachricht senden",
    pt: "Enviar mensagem",
    ru: "Отправить сообщение",
    "zh-CN": "发送消息",
    tr: "Mesaj Gönder",
    ar: "إرسال الرسالة",
  },
  waGreetingPrefix: {
    en: "Hello AhlanEgypt! My name is",
    es: "¡Hola AhlanEgypt! Mi nombre es",
    fr: "Bonjour AhlanEgypt ! Je m'appelle",
    it: "Ciao AhlanEgypt! Mi chiamo",
    de: "Hallo AhlanEgypt! Mein Name ist",
    pt: "Olá AhlanEgypt! Meu nome é",
    ru: "Здравствуйте, AhlanEgypt! Меня зовут",
    "zh-CN": "您好 AhlanEgypt！我是",
    tr: "Merhaba AhlanEgypt! Benim adım",
    ar: "مرحباً أهلاً مصر! اسمي",
  },
  waGreetingMid: {
    en: ". I'd like to ask about",
    es: ". Me gustaría consultar sobre",
    fr: ". Je voudrais me renseigner sur",
    it: ". Vorrei chiedere informazioni su",
    de: ". Ich möchte nachfragen zu",
    pt: ". Gostaria de saber sobre",
    ru: ". Хочу узнать о",
    "zh-CN": "，想咨询关于",
    tr: ". Şu konuda bilgi almak istiyorum:",
    ar: " وأود الاستفسار عن",
  },
  defaultTraveler: {
    en: "a traveler",
    es: "un viajero",
    fr: "un voyageur",
    it: "un viaggiatore",
    de: "ein Reisender",
    pt: "um viajante",
    ru: "путешественник",
    "zh-CN": "一位旅客",
    tr: "bir gezgin",
    ar: "مسافر",
  },
};

export default function ContactPage() {
  const { language } = useLanguage();
  const langCode = resolveLangCode(language.id);
  const isRtl = language.dir === "rtl";

  const tx = (key: string) => pickText(CONTACT_TEXT[key] || { en: key }, language.id);

  const [form, setForm] = useState<ContactFormState>({
    fullName: "",
    email: "",
    phone: "",
    destination: "Giza & Pyramids",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const destinations = [
    { value: "Giza & Pyramids", label: tx("destGiza") },
    { value: "Cairo", label: tx("destCairo") },
    { value: "Fayoum", label: tx("destFayoum") },
    { value: "Alexandria", label: tx("destAlexandria") },
    { value: "Custom Itinerary / General", label: tx("destCustom") },
  ];

  const selectedDestLabel =
    destinations.find((d) => d.value === form.destination)?.label ||
    form.destination;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `${tx("waGreetingPrefix")} ${form.fullName.trim() || tx("defaultTraveler")}${tx("waGreetingMid")} ${selectedDestLabel}.`
  )}`;

  const emailSubject = `AhlanEgypt Inquiry (${form.destination}) — ${form.fullName.trim()}`;
  const emailBody = [
    `Name: ${form.fullName.trim()}`,
    `Email: ${form.email.trim()}`,
    `WhatsApp / Phone: ${form.phone.trim() || "Not provided"}`,
    `Destination / Topic: ${form.destination}`,
    "",
    "Message:",
    form.message.trim(),
  ].join("\n");

  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_EMAIL
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg(tx("validationError"));
      return;
    }

    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  return (
    <main
      dir={language.dir}
      data-lang={langCode}
      className="relative min-h-screen bg-[#120d08] text-amber-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none"
        style={{ backgroundImage: `url('${WALLPAPER_IMAGE}')` }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-[#120d08]/55 via-[#18110a]/50 to-[#120d08]/75 pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto space-y-10">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5D076] hover:text-[#ffe29a] transition"
          >
            <ArrowLeft className={`w-4 h-4 ${isRtl ? "rotate-180" : ""}`} />
            <span>{tx("backToHome")}</span>
          </Link>

          <div className="max-w-2xl space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D99B26] font-semibold">
              {tx("eyebrow")}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              {tx("titlePrefix")} <span className="text-[#F5D076]">AhlanEgypt</span>
            </h1>
            <p className="text-sm sm:text-base text-amber-100/80 leading-relaxed">
              {tx("subtitle")}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#D99B26]/40 bg-[#19120b]/90 backdrop-blur-md p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-white">
                    {tx("whatsappTitle")}
                  </h2>
                  <p className="text-xs text-amber-100/70">
                    {tx("whatsappSub")}
                  </p>
                </div>
              </div>

              <p className="text-sm text-amber-100/80 leading-relaxed">
                {tx("whatsappDesc")}
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tx("whatsappAria")}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#25D366] to-[#1ebe5d] hover:from-[#2be070] hover:to-[#22ca64] text-slate-950 font-semibold text-sm py-3 px-4 shadow-md transition active:scale-[0.99]"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>{tx("whatsappBtn")}</span>
              </a>
            </div>

            <div className="rounded-2xl border border-[#D99B26]/30 bg-[#16100a]/90 backdrop-blur-md p-6 space-y-5">
              <h2 className="font-serif text-lg font-bold text-[#F5D076]">
                {tx("directInfoTitle")}
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#24190e] border border-[#D99B26]/30 text-[#F5D076] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-amber-100/60">{tx("gmailLabel")}</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-medium text-white hover:text-[#F5D076] break-all transition"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#24190e] border border-[#D99B26]/30 text-[#F5D076] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-amber-100/60">{tx("areasLabel")}</p>
                    <p className="font-medium text-white">{tx("areasValue")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#D99B26]/35 bg-[#19120b]/90 backdrop-blur-md p-6 sm:p-8 shadow-xl">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-white">
                  {tx("readyTitle")}
                </h2>
                <p className="text-sm text-amber-100/80 max-w-md mx-auto leading-relaxed">
                  {tx("readyDescPart1")}{" "}
                  <strong className="text-[#F5D076]">{CONTACT_EMAIL}</strong>{" "}
                  {tx("readyDescPart2")}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={gmailWebUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F5D076] to-[#C88A1E] text-slate-950 font-semibold text-sm px-5 py-2.5 shadow transition hover:brightness-105"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{tx("openGmailBtn")}</span>
                  </a>

                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#D99B26]/40 bg-[#24190e] hover:bg-[#2f2012] text-[#F5D076] font-semibold text-sm px-5 py-2.5 transition"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{tx("openMailAppBtn")}</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 font-semibold text-sm px-5 py-2.5 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{tx("sendWhatsappBtn")}</span>
                  </a>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        fullName: "",
                        email: "",
                        phone: "",
                        destination: "Giza & Pyramids",
                        message: "",
                      });
                    }}
                    className="text-xs text-amber-100/70 hover:text-[#F5D076] underline transition cursor-pointer"
                  >
                    {tx("newMessageBtn")}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    {tx("formTitle")}
                  </h2>
                  <p className="text-xs sm:text-sm text-amber-100/70 mt-1">
                    {tx("formSubtitle")}
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/60 px-4 py-3 text-xs sm:text-sm text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-medium text-amber-100/90"
                    >
                      {tx("fullNameLabel")}{" "}
                      <span className="text-[#F5D076]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder={tx("fullNamePlaceholder")}
                      className="w-full rounded-xl border border-[#D99B26]/30 bg-[#120d08]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none transition"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-amber-100/90"
                    >
                      {tx("emailLabel")}{" "}
                      <span className="text-[#F5D076]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder={tx("emailPlaceholder")}
                      className="w-full rounded-xl border border-[#D99B26]/30 bg-[#120d08]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium text-amber-100/90"
                    >
                      {tx("phoneLabel")}
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={tx("phonePlaceholder")}
                      className="w-full rounded-xl border border-[#D99B26]/30 bg-[#120d08]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none transition"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="destination"
                      className="block text-xs font-medium text-amber-100/90"
                    >
                      {tx("destinationLabel")}
                    </label>
                    <select
                      id="destination"
                      name="destination"
                      value={form.destination}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#D99B26]/30 bg-[#120d08]/90 px-3.5 py-2.5 text-sm text-white focus:border-[#F5D076] focus:outline-none transition"
                    >
                      {destinations.map((dest) => (
                        <option key={dest.value} value={dest.value}>
                          {dest.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-amber-100/90"
                  >
                    {tx("messageLabel")} <span className="text-[#F5D076]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder={tx("messagePlaceholder")}
                    className="w-full rounded-xl border border-[#D99B26]/30 bg-[#120d08]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none transition resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-amber-100/65">
                    {tx("directGmailPrefix")}{" "}
                    <span className="text-[#F5D076]">{CONTACT_EMAIL}</span>
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F5D076] to-[#C88A1E] hover:brightness-105 text-slate-950 font-semibold text-sm px-6 py-3 shadow-md transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{tx("sendBtn")}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
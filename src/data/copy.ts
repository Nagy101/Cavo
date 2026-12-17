import type { Locale } from "@/lib/i18n";
import type { LocalizedString, VenueSlug } from "@/types/cavo";

export interface DayToNightChapter {
  id: "morning" | "afternoon" | "sunset" | "night";
  order: string;
  periodLabel: LocalizedString;
  timeRange: LocalizedString;
  venueSlug: VenueSlug;
  venueLabel: LocalizedString;
  headline: LocalizedString;
  description: LocalizedString;
  image: string;
  theme: "soft-white" | "ivory" | "espresso" | "obsidian";
}

export const dayToNightChapters: DayToNightChapter[] = [
  {
    id: "morning",
    order: "01",
    periodLabel: { en: "Morning", ar: "الصبح" },
    timeRange: { en: "From 8:00 AM", ar: "من 8 الصبح" },
    venueSlug: "main-restaurant",
    venueLabel: { en: "Main Restaurant", ar: "المطعم الرئيسي" },
    headline: {
      en: "Breakfast right on the Nile.",
      ar: "فطار بدري على النيل.",
    },
    description: {
      en: "Start the day by the water with Egyptian feteer, foul, flaky croissants, and fresh coffee from 8 AM.",
      ar: "ابدأ يومك قدام النيل مع الفطير والفول والكرواسون السخن وقهوة كافو من الساعة 8 الصبح.",
    },
    image: "/media/hero/main-day.jpg",
    theme: "soft-white",
  },
  {
    id: "afternoon",
    order: "02",
    periodLabel: { en: "Afternoon", ar: "الضهر" },
    timeRange: { en: "Lunch Hours", ar: "وقت الغداء" },
    venueSlug: "boat",
    venueLabel: { en: "Main Restaurant & Boat", ar: "المطعم والمركب" },
    headline: {
      en: "Easy lunches by the water.",
      ar: "غداء رايق على المية.",
    },
    description: {
      en: "Settle into a window booth or sit outside on the deck for fresh salads, baked tajins, pizza, and cold drinks.",
      ar: "اقعد جوه قدام النيل أو بره في الهوا مع السلطات والطواجن والبيتزا والمشروبات الساقعة.",
    },
    image: "/media/hero/main-terrace.jpg",
    theme: "ivory",
  },
  {
    id: "sunset",
    order: "03",
    periodLabel: { en: "Sunset", ar: "الغروب" },
    timeRange: { en: "Golden Hour", ar: "وقت الغروب" },
    venueSlug: "private-yacht",
    venueLabel: { en: "Boat & Private Yacht", ar: "المركب واليخت الخاص" },
    headline: {
      en: "Sunset drinks on the open deck.",
      ar: "أحلى وقت في الزمالك قبل المغرب.",
    },
    description: {
      en: "The best hour on the river. Catch the breeze on the Boat deck or head out on a private yacht as Cairo lights up.",
      ar: "مع هدوء الشمس، قعدة المركب المفتوحة ورحلات اليخت الخاص بيبقوا في أحلى وقت ليهم على النيل.",
    },
    image: "/media/hero/main-evening.jpg",
    theme: "espresso",
  },
  {
    id: "night",
    order: "04",
    periodLabel: { en: "Night", ar: "بالليل" },
    timeRange: { en: "Until 4:00 AM", ar: "لحد 4 الفجر" },
    venueSlug: "elite",
    venueLabel: { en: "Elite & Boat at Night", ar: "كافو إيليت وسهر الليل" },
    headline: {
      en: "Late dinners, live music, and night views.",
      ar: "عشاء، موسيقى لايف، وسهر للفجر.",
    },
    description: {
      en: "Stay late for dinner at CAVO Elite, live oriental music in the main hall, or shisha outside until 4 AM.",
      ar: "عشاء هادي في كافو إيليت، أو سهرة طرب وموسيقى لايف في المطعم، أو شيشة بره على النيل لحد 4 الفجر.",
    },
    image: "/media/venues/elite/elite-night-dinner.jpg",
    theme: "obsidian",
  },
];

export interface FinderIntent {
  id: string;
  questionTag: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  recommendedVenue: VenueSlug;
  recommendationNote: LocalizedString;
}

export const experienceFinderIntents: FinderIntent[] = [
  {
    id: "dining",
    questionTag: { en: "Food & Coffee", ar: "فطار أو غداء" },
    title: {
      en: "Breakfast, Lunch & Coffee",
      ar: "فطار، غداء، وقهوة على النيل",
    },
    subtitle: {
      en: "Full all-day menu with morning breakfast spreads, grills, tajins, and indoor Nile views.",
      ar: "منيو كامل طول اليوم: فطار، غداء، مشويات، وقهوة في القاعة الرئيسية على النيل.",
    },
    recommendedVenue: "main-restaurant",
    recommendationNote: {
      en: "Best fit: Main Restaurant · Open daily from 8:00 AM",
      ar: "الأنسب ليك: المطعم الرئيسي · فاتح يومياً من 8 الصبح",
    },
  },
  {
    id: "breeze",
    questionTag: { en: "Outdoors on the Nile", ar: "قعدة مفتوحة على النيل" },
    title: {
      en: "Open-Air Nile Deck",
      ar: "قعدة في الهوا على النيل",
    },
    subtitle: {
      en: "Outdoor seating right over the water for mocktails, shisha, and catching up with friends.",
      ar: "قعدة مفتوحة فوق النيل مباشرة للموكتيلات والشيشة ولمّة الصحاب.",
    },
    recommendedVenue: "boat",
    recommendationNote: {
      en: "Best fit: The Boat · Open-air deck on Nile City Boat",
      ar: "الأنسب ليك: المركب · تراس مفتوح مباشرة على النيل",
    },
  },
  {
    id: "celebrate",
    questionTag: { en: "Private Event", ar: "مناسبة خاصة أو يخت" },
    title: {
      en: "Private Celebration or Yacht",
      ar: "مناسبة خاصة أو رحلة يخت",
    },
    subtitle: {
      en: "Birthdays, proposals, family dinners, or group cruises aboard Yachts by Cavo.",
      ar: "أعياد ميلاد، خطوبة، أو عزومة خاصة على يخت خاص في النيل.",
    },
    recommendedVenue: "private-yacht",
    recommendationNote: {
      en: "Best fit: Private Yacht (Yachts by Cavo) · +20 128 666 6482",
      ar: "الأنسب ليك: اليخت الخاص (يخوت كافو) · 01286666482",
    },
  },
  {
    id: "nightlife",
    questionTag: { en: "Late Dinner", ar: "عشاء وسهر هادي" },
    title: {
      en: "Dinner & Late Lounge",
      ar: "عشاء هادي وسهرة رايقة",
    },
    subtitle: {
      en: "Quieter booths, dim table lamps, great food, and music running until 4:00 AM.",
      ar: "قعدات أهدى، إضاءة خافتة، أكل حلو، وموسيقى لحد 4 الفجر.",
    },
    recommendedVenue: "elite",
    recommendationNote: {
      en: "Best fit: CAVO Elite · Direct line +20 121 201 1201",
      ar: "الأنسب ليك: كافو إيليت · 01212011201",
    },
  },
];

export interface FaqItem {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
}

export const faqItems: FaqItem[] = [
  {
    id: "difference",
    question: {
      en: "What's the difference between Main Restaurant, The Boat, Private Yacht, and CAVO Elite?",
      ar: "إيه الفرق بين المطعم الرئيسي، المركب، اليخت الخاص، وكافو إيليت؟",
    },
    answer: {
      en: "All four are part of CAVO Island on Nile City Boat in Zamalek. Main Restaurant is our indoor all-day dining room (8 AM–4 AM). The Boat is the open-air deck right on the water. Private Yacht (Yachts by Cavo) is for private Nile cruises booked in advance. CAVO Elite is our quieter, dim-lit dinner and late-night lounge.",
      ar: "الأربعة موجودين في كافو آيلاند على مركب نايل سيتي بالزمالك. المطعم الرئيسي قعدة داخلية طول اليوم من الفطار للعشاء، المركب قعدة مفتوحة في الهوا على النيل، اليخت الخاص لرحلات ومناسبات خاصة بالكامل بالحجز المسبق، وكافو إيليت قعدة أهدى لعشاء وسهر بخصوصية أعلى.",
    },
  },
  {
    id: "taxes",
    question: {
      en: "Do menu prices include service and VAT?",
      ar: "هل أسعار المنيو شاملة الخدمة والضريبة؟",
    },
    answer: {
      en: "No. Prices on the menu are in EGP before 12% service charge and 14% VAT. You can use the bill calculator on the Menu page to see your full total beforehand.",
      ar: "لا، الأسعار بالجنيه المصري قبل 12% خدمة و14% ضريبة قيمة مضافة. وتقدر تحسب الإجمالي الصافي قبل ما تيجي من حاسبة الفاتورة في صفحة المنيو.",
    },
  },
  {
    id: "location",
    question: {
      en: "Where exactly is CAVO Island?",
      ar: "مكان كافو آيلاند فين بالظبط؟",
    },
    answer: {
      en: "We are on Nile City Boat, Zamalek Corniche, Cairo. Tap Google Maps on this page for direct directions.",
      ar: "على مركب نايل سيتي، كورنيش الزمالك، القاهرة. اضغط على «خرائط جوجل» عشان يفتحلك الطريق مباشرة.",
    },
  },
  {
    id: "parking",
    question: {
      en: "Is there parking or valet?",
      ar: "في جراج أو فاليه قدام المركب؟",
    },
    answer: {
      en: "Yes, valet and corniche parking are right outside Nile City Boat. Weekend evenings get busy, so ask our team when confirming your table for the quickest entry.",
      ar: "أيوة، في فاليه وركن على الكورنيش قدام مركب نايل سيتي. بالليل وفي الويك إند بيبقى في زحمة شوية، فاسأل فريقنا وانت بتأكد الحجز عن أسهل مدخل.",
    },
  },
  {
    id: "confirmations",
    question: {
      en: "Is my table confirmed as soon as I send the form?",
      ar: "هل الحجز بيتأكد على طول أول ما أبعت الطلب؟",
    },
    answer: {
      en: "Sending the form opens a ready WhatsApp message to the exact desk for the spot you picked. Your booking is confirmed once our team replies and confirms availability.",
      ar: "الطلب بيجهزلك رسالة واتساب بكل التفاصيل ويبعتها لمكتب الحجز الصح حسب المكان اللي اخترته. الحجز بيتأكد بمجرد ما الفريق يرد عليك.",
    },
  },
  {
    id: "hours",
    question: {
      en: "What are your opening hours?",
      ar: "مواعيد الشغل عندكم إمتى؟",
    },
    answer: {
      en: "We're open every day from 8:00 AM until 4:00 AM. Private yacht cruises are scheduled in advance with our yachts team.",
      ar: "فاتحين كل يوم من 8 الصبح لحد 4 الفجر. أما رحلات اليخت الخاص فبتتحجز وتتنظم بميعاد مسبق مع فريق اليخوت.",
    },
  },
];

export const navCopy: Record<
  Locale,
  {
    home: string;
    experiences: string;
    menu: string;
    privateEvents: string;
    gallery: string;
    contact: string;
    reserve: string;
    reserveShort: string;
    switchLabel: string;
  }
> = {
  en: {
    home: "Home",
    experiences: "Our Venues",
    menu: "Menu",
    privateEvents: "Private Events",
    gallery: "Gallery",
    contact: "Contact",
    reserve: "Book a Table",
    reserveShort: "Book",
    switchLabel: "العربية",
  },
  ar: {
    home: "الرئيسية",
    experiences: "أماكن كافو",
    menu: "المنيو",
    privateEvents: "المناسبات الخاصة",
    gallery: "الصور",
    contact: "تواصل معنا",
    reserve: "احجز طاولتك",
    reserveShort: "احجز",
    switchLabel: "English",
  },
};

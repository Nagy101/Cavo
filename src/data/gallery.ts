import type { Locale } from "@/lib/i18n";
import type { GalleryCategory, GalleryItem } from "@/types/cavo";

export type { GalleryCategory, GalleryItem } from "@/types/cavo";

export const galleryCategories: {
  id: "all" | GalleryCategory;
  label: Record<Locale, string>;
}[] = [
  { id: "all", label: { en: "All", ar: "الكل" } },
  { id: "place", label: { en: "The Space", ar: "المكان" } },
  { id: "taste", label: { en: "Food & Drinks", ar: "الأكل والمشروبات" } },
  { id: "moments", label: { en: "Live & Yachts", ar: "الحفلات واليخوت" } },
  { id: "after-dark", label: { en: "At Night", ar: "بالليل" } },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "main-evening-glow",
    category: "after-dark",
    mediaType: "image",
    src: "/media/hero/main-evening.jpg",
    venueTag: { en: "Main Restaurant · Evening", ar: "المطعم الرئيسي · بالليل" },
    title: {
      en: "Main Hall at Dusk",
      ar: "المطعم الرئيسي وقت المغرب",
    },
    caption: {
      en: "Warm evening lighting and indoor booths getting ready for dinner on the Nile.",
      ar: "الإضاءة الهادية والقعدات الداخلية قبل بداية سهرة الليل.",
    },
  },
  {
    id: "main-pergola-day",
    category: "place",
    mediaType: "image",
    src: "/media/hero/main-day.jpg",
    venueTag: { en: "Main Restaurant", ar: "المطعم الرئيسي" },
    title: {
      en: "Morning Light Indoors",
      ar: "القاعة الرئيسية بالنهار",
    },
    caption: {
      en: "Daytime seating under the wood ceiling with plants and Nile views.",
      ar: "قعدات الصبح تحت السقف الخشبي قدام النيل.",
    },
  },
  {
    id: "cavo-riverside-entry",
    category: "place",
    mediaType: "image",
    src: "/media/hero/cavo-welcome-arch.jpg",
    venueTag: { en: "CAVO Island", ar: "كافو آيلاند" },
    title: {
      en: "The Nile Entrance",
      ar: "مدخل كافو على النيل",
    },
    caption: {
      en: "Walking into CAVO right on Nile City Boat in Zamalek.",
      ar: "مدخل كافو على مركب نايل سيتي في الزمالك.",
    },
  },
  {
    id: "nile-breakfast-table",
    category: "taste",
    mediaType: "image",
    src: "/media/hero/main-terrace.jpg",
    venueTag: { en: "Main Restaurant · Nile Edge", ar: "المطعم الرئيسي · على النيل" },
    title: {
      en: "Breakfast by the Water",
      ar: "فطار الصبح على النيل",
    },
    caption: {
      en: "Egyptian breakfast, eggs, warm baladi bread, and hot tea overlooking the Nile.",
      ar: "فطار مصري، بيض، عيش بلدي سخن، وشاي قدام النيل.",
    },
  },
  {
    id: "boat-sunset-view",
    category: "place",
    mediaType: "image",
    src: "/media/hero/boat-nile-sunset.jpg",
    venueTag: { en: "Nile City Boat · Sunset", ar: "مركب نايل سيتي · الغروب" },
    title: {
      en: "Sunset Facing Cairo Tower",
      ar: "الغروب قدام برج القاهرة",
    },
    caption: {
      en: "Late-afternoon sun over the Nile from the Boat deck in Zamalek.",
      ar: "وقت الغروب على النيل من تراس كافو في الزمالك.",
    },
  },
  {
    id: "yacht-day-cruiser",
    category: "moments",
    mediaType: "image",
    src: "/media/venues/private-yacht/yacht-exterior.jpg",
    venueTag: { en: "Private Yacht", ar: "اليخت الخاص" },
    title: {
      en: "Out on the Water",
      ar: "يخت كافو قدام برج القاهرة",
    },
    caption: {
      en: "Private yacht trips cruising past Zamalek and Cairo Tower.",
      ar: "رحلة خاصة على يخت كافو في النيل قدام الزمالك وبرج القاهرة.",
    },
  },
  {
    id: "twilight-interior",
    category: "place",
    mediaType: "video",
    src: "/media/video/cavo-official-intro.mp4",
    mobileSrc: "/media/video/cavo-official-intro-mobile.mp4",
    poster: "/media/video/cavo-official-poster.jpg",
    mobilePoster: "/media/video/cavo-official-poster-mobile.jpg",
    venueTag: { en: "CAVO Island · Video", ar: "كافو آيلاند · فيديو" },
    title: {
      en: "Walkthrough of CAVO Zamalek",
      ar: "جولة سريعة جوه كافو",
    },
    caption: {
      en: "A quick look at the window booths, open deck, and dining hall on Nile City Boat.",
      ar: "نظرة سريعة على قعدات النيل والتراس المفتوح والقاعة الرئيسية.",
    },
  },
  {
    id: "yacht-night-cairo-tower",
    category: "moments",
    mediaType: "image",
    src: "/media/venues/private-yacht/yacht-night-dinner.jpg",
    venueTag: { en: "Private Yacht · Night", ar: "اليخت الخاص · بالليل" },
    title: {
      en: "Dinner on the Yacht",
      ar: "عشاء بالليل على اليخت",
    },
    caption: {
      en: "Group dinner served on board while cruising through Zamalek at night.",
      ar: "سفرة عشاء كاملة على اليخت قدام أضواء الزمالك بالليل.",
    },
  },
  {
    id: "boat-sunset-panorama",
    category: "place",
    mediaType: "video",
    src: "/media/video/cavo-intro-sunset.mp4",
    poster: "/media/hero/boat-nile-day.jpg",
    venueTag: { en: "Nile City Boat · Video", ar: "مركب نايل سيتي · فيديو" },
    title: {
      en: "Golden Hour on the Nile",
      ar: "النيل وقت الغروب من كافو",
    },
    caption: {
      en: "Evening light hitting the water right outside CAVO's deck.",
      ar: "منظر الغروب على النيل من قدام كافو في الزمالك.",
    },
  },
  {
    id: "boat-deck-night",
    category: "after-dark",
    mediaType: "video",
    src: "/media/video/cavo-intro-night.mp4",
    poster: "/media/hero/boat-nile-night.jpg",
    venueTag: { en: "Boat & Yacht · Video", ar: "المركب واليخت · فيديو" },
    title: {
      en: "Nile City Boat at Night",
      ar: "المركب واليخت بالليل",
    },
    caption: {
      en: "Deck lights and parked yachts on the river after dark.",
      ar: "أضواء المركب واليخت على النيل بالليل.",
    },
  },
  {
    id: "cavo-blossom-sign",
    category: "place",
    mediaType: "image",
    src: "/media/gallery/cavo-detail-1.webp",
    venueTag: { en: "Main Restaurant", ar: "المطعم الرئيسي" },
    title: {
      en: "Inside the Dining Hall",
      ar: "ركن الورد والقعدات",
    },
    caption: {
      en: "Cream booths, wood panels, and flowers around the CAVO wall.",
      ar: "قعدات مريحة وديكور الخشب والورد جوه المطعم.",
    },
  },
  {
    id: "elite-table-lamps",
    category: "after-dark",
    mediaType: "image",
    src: "/media/venues/elite/elite-night-dinner.jpg",
    venueTag: { en: "CAVO Elite", ar: "كافو إيليت" },
    title: {
      en: "Dinner at CAVO Elite",
      ar: "عشاء كافو إيليت",
    },
    caption: {
      en: "Soft table lamps, plated mains, and night views over the Nile.",
      ar: "إضاءة خافتة وأطباق عشاء قدام النيل بالليل.",
    },
  },
  {
    id: "cavo-coffee-morning",
    category: "taste",
    mediaType: "image",
    src: "/media/menu/cavo-coffee-breakfast.jpg",
    venueTag: { en: "Main Restaurant", ar: "المطعم الرئيسي" },
    title: {
      en: "Morning Coffee & Croissant",
      ar: "قهوة الصبح والكرواسون",
    },
    caption: {
      en: "Cappuccino, fresh croissants, and cold orange juice by the window.",
      ar: "كابتشينو كافو مع كرواسون طازج وعصير برتقال فريش على النيل.",
    },
  },
  {
    id: "takhtista-live",
    category: "moments",
    mediaType: "image",
    src: "/media/gallery/takhtista-live.jpg",
    venueTag: { en: "Main Restaurant · Live Music", ar: "المطعم الرئيسي · حفلات لايف" },
    title: {
      en: "TAKHTISTA Live Nights",
      ar: "ليالي تختيستا",
    },
    caption: {
      en: "Live oriental bands playing right inside the restaurant.",
      ar: "عزف وغناء شرقي لايف في سهرات كافو.",
    },
  },
  {
    id: "yacht-day-feast",
    category: "taste",
    mediaType: "image",
    src: "/media/venues/private-yacht/yacht-dining-table.jpg",
    venueTag: { en: "Private Yacht", ar: "اليخت الخاص" },
    title: {
      en: "Lunch on the Yacht",
      ar: "غداء على اليخت",
    },
    caption: {
      en: "Fresh pizza, starters, and cold drinks served while sailing.",
      ar: "بيتزا ومقبلات ومشروبات ساقعة بتتقدم طازجة في نص النيل.",
    },
  },
  {
    id: "cavo-sign-grill",
    category: "after-dark",
    mediaType: "image",
    src: "/media/venues/elite/cavo-sign-glow.jpg",
    venueTag: { en: "Elite · Main Lounge", ar: "كافو إيليت · اللاونج" },
    title: {
      en: "Evening Grills",
      ar: "مشويات بالليل في كافو",
    },
    caption: {
      en: "Charcoal grills served hot right at your table.",
      ar: "مشويات على الفحم بتتقدم سخنة على الطاولة.",
    },
  },
  {
    id: "elite-window-feast",
    category: "taste",
    mediaType: "image",
    src: "/media/venues/elite/elite-window-feast.jpg",
    venueTag: { en: "CAVO Elite", ar: "كافو إيليت" },
    title: {
      en: "Group Lunch by the Window",
      ar: "غداء على النيل في إيليت",
    },
    caption: {
      en: "Full table spread in a Nile-facing booth at CAVO Elite.",
      ar: "قعدة بوث مريحة وسفرة غداء كاملة قدام نيل الزمالك.",
    },
  },
  {
    id: "live-band-acoustic",
    category: "moments",
    mediaType: "image",
    src: "/media/gallery/live-band-night.jpg",
    venueTag: { en: "Main Restaurant · Live Music", ar: "المطعم الرئيسي · حفلات لايف" },
    title: {
      en: "Live Acoustic Sets",
      ar: "سهرات الغناء والموسيقى",
    },
    caption: {
      en: "Live vocals and acoustic nights throughout the week.",
      ar: "فقرات غناء وعزف لايف طول الأسبوع في كافو.",
    },
  },
  {
    id: "boat-terrace-day",
    category: "place",
    mediaType: "image",
    src: "/media/venues/boat/nile-terrace-day.jpg",
    venueTag: { en: "Boat", ar: "المركب" },
    title: {
      en: "Afternoon on the Deck",
      ar: "تراس المركب بالنهار",
    },
    caption: {
      en: "Outdoor seating right beside passing feluccas in Zamalek.",
      ar: "قعدة في الهوا الطلق قدام الفلوكات ونيل الزمالك.",
    },
  },
  {
    id: "interior-night-floor",
    category: "after-dark",
    mediaType: "image",
    src: "/media/gallery/cavo-detail-2.webp",
    venueTag: { en: "Main Restaurant · Night", ar: "المطعم الرئيسي · بالليل" },
    title: {
      en: "Late-Night Hall",
      ar: "إضاءة المطعم بالليل",
    },
    caption: {
      en: "Soft floor lighting and Nile-view tables late into the night.",
      ar: "إضاءة هادية وطاولات على النيل لحد آخر الليل.",
    },
  },
  {
    id: "dessert-strawberry",
    category: "taste",
    mediaType: "image",
    src: "/media/menu/signature-dessert.webp",
    venueTag: { en: "Kitchen · Desserts", ar: "الحلويات" },
    title: {
      en: "Desserts & Coffee",
      ar: "حلويات كافو",
    },
    caption: {
      en: "Fresh desserts served late alongside espresso and mocktails.",
      ar: "حلويات طازجة مع القهوة والموكتيلات لحد الفجر.",
    },
  },
  {
    id: "yacht-day-booth",
    category: "moments",
    mediaType: "image",
    src: "/media/venues/private-yacht/yacht-deck-day.jpg",
    venueTag: { en: "Private Yacht", ar: "اليخت الخاص" },
    title: {
      en: "Daytime Yacht Cruise",
      ar: "رحلة نهارية على اليخت",
    },
    caption: {
      en: "Wide leather seating for daytime Nile trips with friends.",
      ar: "قعدات واسعة ومريحة لرحلة نهارية رايقة في النيل.",
    },
  },
];

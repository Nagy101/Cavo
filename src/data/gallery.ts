import type { Locale } from "@/lib/i18n";
import type { GalleryCategory, GalleryItem } from "@/types/cavo";

export type { GalleryCategory, GalleryItem } from "@/types/cavo";

export const galleryCategories: {
  id: "all" | GalleryCategory;
  label: Record<Locale, string>;
}[] = [
  { id: "all", label: { en: "All Frames", ar: "كل اللقطات" } },
  { id: "place", label: { en: "The Place", ar: "المكان" } },
  { id: "taste", label: { en: "The Taste", ar: "الأطباق والمشروبات" } },
  { id: "moments", label: { en: "The Moments", ar: "السهرات والموسيقى" } },
  { id: "after-dark", label: { en: "After Dark", ar: "أجواء الليل" } },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "main-evening-glow",
    category: "after-dark",
    mediaType: "image",
    src: "/media/hero/main-evening.jpg",
    venueTag: { en: "Main Restaurant · Evening", ar: "المطعم الرئيسي · مساءً" },
    title: {
      en: "Warm Backlit CAVO Architecture",
      ar: "أجواء المساء داخل كافو",
    },
    caption: {
      en: "Sculpted wave walls, warm lantern glow, and plush terracotta-and-ivory seating at dusk.",
      ar: "إضاءة دافئة وجلسات مريحة تهيّئ المكان لأمسية هادئة على النيل.",
    },
  },
  {
    id: "main-pergola-day",
    category: "place",
    mediaType: "image",
    src: "/media/hero/main-day.jpg",
    venueTag: { en: "Main Restaurant", ar: "المطعم الرئيسي" },
    title: {
      en: "Sunlit Pergola Architecture",
      ar: "القاعة الرئيسية بضوء النهار",
    },
    caption: {
      en: "Natural morning sunlight across warm timber beams, botanical planters, and sculptural curved ivory seating.",
      ar: "شمس الصباح وسط الأخشاب الطبيعية والزرع والجلسات المريحة في المطعم الرئيسي.",
    },
  },
  {
    id: "cavo-riverside-entry",
    category: "place",
    mediaType: "image",
    src: "/media/hero/cavo-welcome-arch.jpg",
    venueTag: { en: "CAVO Island", ar: "كافو آيلاند" },
    title: {
      en: "A Warm Welcome on the River",
      ar: "مدخل كافو على النيل",
    },
    caption: {
      en: "A flower-covered pergola and CAVO's iconic sculpted riverside entrance overlooking the Nile.",
      ar: "مدخل كافو المزين بالزهور بإطلالة مفتوحة مباشرة على النيل في الزمالك.",
    },
  },
  {
    id: "nile-breakfast-table",
    category: "taste",
    mediaType: "image",
    src: "/media/hero/main-terrace.jpg",
    venueTag: { en: "Main Restaurant · Nile Edge", ar: "المطعم الرئيسي · على النيل" },
    title: {
      en: "Morning Table Overlooking the Nile",
      ar: "فطار الصباح أمام النيل",
    },
    caption: {
      en: "Egyptian breakfast spreads, sunny-side eggs, warm bread, and brewed tea directly above the water.",
      ar: "سفرة فطار مصري متكاملة مع الشاي الساخن والعيش الطازج أمام النيل مباشرة.",
    },
  },
  {
    id: "boat-sunset-view",
    category: "place",
    mediaType: "image",
    src: "/media/hero/boat-nile-sunset.jpg",
    venueTag: { en: "Nile City Boat · Sunset", ar: "مركب نايل سيتي · الغروب" },
    title: {
      en: "Golden Hour Facing Cairo Tower",
      ar: "الغروب أمام برج القاهرة",
    },
    caption: {
      en: "Warm golden light and rippling Nile reflections across CAVO's riverfront decks in Zamalek.",
      ar: "لحظة الغروب وانعكاس الشمس على مياه النيل أمام جلسات كافو بالزمالك.",
    },
  },
  {
    id: "yacht-day-cruiser",
    category: "moments",
    mediaType: "image",
    src: "/media/venues/private-yacht/yacht-exterior.jpg",
    venueTag: { en: "Private Yacht", ar: "اليخت الخاص" },
    title: {
      en: "Yachts by Cavo Facing Cairo Tower",
      ar: "يخت كافو الخاص أمام برج القاهرة",
    },
    caption: {
      en: "Private Nile yacht charters cruising smoothly past Zamalek and Cairo Tower.",
      ar: "رحلة خاصة على متن يخت كافو في قلب النيل أمام الزمالك وبرج القاهرة.",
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
    venueTag: { en: "CAVO Island · Official Tour", ar: "كافو آيلاند · جولة بالفيديو" },
    title: {
      en: "Inside CAVO Island Zamalek",
      ar: "جولة داخل كافو آيلاند بالزمالك",
    },
    caption: {
      en: "Panoramic Nile window booths, open-air riverside decks, and warm timber architecture along the Zamalek Corniche.",
      ar: "نظرة سريعة على جلسات النيل، سطح المركب المفتوح، والقاعة الداخلية في الزمالك.",
    },
  },
  {
    id: "yacht-night-cairo-tower",
    category: "moments",
    mediaType: "image",
    src: "/media/venues/private-yacht/yacht-night-dinner.jpg",
    venueTag: { en: "Private Yacht · Night", ar: "اليخت الخاص · ليلاً" },
    title: {
      en: "Evening Dinner Aboard Yachts by Cavo",
      ar: "عشاء مسائي على اليخت",
    },
    caption: {
      en: "Curved leather yacht seating and full dinner spreads sailing past Zamalek's lit Nile skyline.",
      ar: "جلسات مريحة وسفرة عشاء كاملة على اليخت أمام أضواء الزمالك وبرج القاهرة.",
    },
  },
  {
    id: "boat-sunset-panorama",
    category: "place",
    mediaType: "video",
    src: "/media/video/cavo-intro-sunset.mp4",
    poster: "/media/hero/boat-nile-day.jpg",
    venueTag: { en: "Nile City Boat · Sunset Film", ar: "مركب نايل سيتي · فيديو الغروب" },
    title: {
      en: "Sunset Reflections Along the Nile",
      ar: "النيل وقت الغروب من كافو",
    },
    caption: {
      en: "Warm golden light and rippling Nile waves across CAVO Island's riverfront decks along the Zamalek Corniche.",
      ar: "مشهد الغروب الهادئ على النيل من أمام تراس كافو آيلاند بالزمالك.",
    },
  },
  {
    id: "boat-deck-night",
    category: "after-dark",
    mediaType: "video",
    src: "/media/video/cavo-intro-night.mp4",
    poster: "/media/hero/boat-nile-night.jpg",
    venueTag: { en: "Boat & Yacht · Night Video", ar: "المركب واليخت · فيديو ليلي" },
    title: {
      en: "Illuminated Nile Waterfront After Dark",
      ar: "المركب واليخت على النيل ليلاً",
    },
    caption: {
      en: "Warm timber lanterns and yacht moorings shimmering on the night Nile against Cairo's illuminated skyline.",
      ar: "أجواء السهر وأضواء المركب واليخت المنعكسة على النيل في المساء.",
    },
  },
  {
    id: "cavo-blossom-sign",
    category: "place",
    mediaType: "image",
    src: "/media/gallery/cavo-detail-1.webp",
    venueTag: { en: "Main Restaurant", ar: "المطعم الرئيسي" },
    title: {
      en: "Botanical Bouclé Sanctuary",
      ar: "ركن الزهور وجلسات كافو",
    },
    caption: {
      en: "Sculptural CAVO emblem framed by crimson blossoms, slatted timber, and sunlit cream booths.",
      ar: "تفاصيل الديكور الخشبي والزهور حول شعار كافو والجلسات المريحة.",
    },
  },
  {
    id: "elite-table-lamps",
    category: "after-dark",
    mediaType: "image",
    src: "/media/venues/elite/elite-night-dinner.jpg",
    venueTag: { en: "Elite", ar: "كافو إيليت" },
    title: {
      en: "Candlelit Dining at CAVO Elite",
      ar: "عشاء كافو إيليت بالإضاءة الخافتة",
    },
    caption: {
      en: "Matte-black table lamps, plated mains, and panoramic night river views.",
      ar: "إضاءة هادئة على الطاولات وأطباق عشاء مختارة مع إطلالة النيل ليلاً.",
    },
  },
  {
    id: "cavo-coffee-morning",
    category: "taste",
    mediaType: "image",
    src: "/media/menu/cavo-coffee-breakfast.jpg",
    venueTag: { en: "Main Restaurant", ar: "المطعم الرئيسي" },
    title: {
      en: "Branded Morning Espresso & Croissant",
      ar: "قهوة الصباح والكرواسون",
    },
    caption: {
      en: "CAVO Island cappuccino served riverside alongside flaky croissants and fresh orange juice.",
      ar: "كابتشينو كافو مع الكرواسون الطازج وعصير البرتقال الفريش على النيل.",
    },
  },
  {
    id: "takhtista-live",
    category: "moments",
    mediaType: "image",
    src: "/media/gallery/takhtista-live.jpg",
    venueTag: { en: "Main Restaurant · Live Nights", ar: "المطعم الرئيسي · سهرات حية" },
    title: {
      en: "TAKHTISTA Live Oriental Sessions",
      ar: "ليالي الطرب مع تختيستا",
    },
    caption: {
      en: "Live violin, guitar, and percussion ensembles energizing CAVO's riverside evenings.",
      ar: "عزف وغناء شرقي حي يضيف بهجة خاصة لأمسيات كافو.",
    },
  },
  {
    id: "yacht-day-feast",
    category: "taste",
    mediaType: "image",
    src: "/media/venues/private-yacht/yacht-dining-table.jpg",
    venueTag: { en: "Private Yacht", ar: "اليخت الخاص" },
    title: {
      en: "Artisanal Pizza & Onboard Spread",
      ar: "سفرة طازجة على متن اليخت",
    },
    caption: {
      en: "Fresh pizza, appetizers, and chilled drinks served on board while cruising.",
      ar: "بيتزا ومقبلات ومشروبات باردة تُقدّم طازجة أثناء الإبحار في النيل.",
    },
  },
  {
    id: "cavo-sign-grill",
    category: "after-dark",
    mediaType: "image",
    src: "/media/venues/elite/cavo-sign-glow.jpg",
    venueTag: { en: "Elite · Main Lounge", ar: "كافو إيليت · اللاونج" },
    title: {
      en: "The Signature Backlit CAVO Wall",
      ar: "مشويات كافو في أجواء المساء",
    },
    caption: {
      en: "Tableside charcoal grills beneath the sculpted backlit CAVO emblem.",
      ar: "مشويات على الفحم تُقدّم ساخنة وسط أجواء المساء الدافئة.",
    },
  },
  {
    id: "elite-window-feast",
    category: "taste",
    mediaType: "image",
    src: "/media/venues/elite/elite-window-feast.jpg",
    venueTag: { en: "Elite", ar: "كافو إيليت" },
    title: {
      en: "Riverside Window Booth Spread",
      ar: "سفرة الغداء أمام النيل",
    },
    caption: {
      en: "Plush cream booth seating framing group dining against daytime Zamalek water views.",
      ar: "جلسة بوث مريحة وسفرة متكاملة بإطلالة مباشرة على نيل الزمالك.",
    },
  },
  {
    id: "live-band-acoustic",
    category: "moments",
    mediaType: "image",
    src: "/media/gallery/live-band-night.jpg",
    venueTag: { en: "Main Restaurant · Live Nights", ar: "المطعم الرئيسي · حفلات حية" },
    title: {
      en: "Evening Acoustic & Band Performances",
      ar: "سهرات الغناء والموسيقى الحية",
    },
    caption: {
      en: "Intimate live sets framed by lush greenery and the glowing CAVO backdrop.",
      ar: "فقرات غنائية وعزف مباشر في أجواء دافئة داخل كافو.",
    },
  },
  {
    id: "boat-terrace-day",
    category: "place",
    mediaType: "image",
    src: "/media/venues/boat/nile-terrace-day.jpg",
    venueTag: { en: "Boat", ar: "المركب" },
    title: {
      en: "Zamalek Daytime River Breeze",
      ar: "تراس المركب المفتوح بالنهار",
    },
    caption: {
      en: "Sun-kissed open-air dining beside passing feluccas and Zamalek's waterfront.",
      ar: "جلسات مفتوحة في الهواء الطلق مع نسمة النيل وإطلالة الزمالك.",
    },
  },
  {
    id: "interior-night-floor",
    category: "after-dark",
    mediaType: "image",
    src: "/media/gallery/cavo-detail-2.webp",
    venueTag: { en: "Main Restaurant · Night", ar: "المطعم الرئيسي · ليلاً" },
    title: {
      en: "Architectural Night Flow",
      ar: "تفاصيل الإضاءة الليلية داخل كافو",
    },
    caption: {
      en: "Curved floor LED ribbons guiding guests through dining alcoves overlooking the night Nile.",
      ar: "إضاءة أرضية دافئة وجلسات موزعة بعناية أمام نوافذ النيل ليلاً.",
    },
  },
  {
    id: "dessert-strawberry",
    category: "taste",
    mediaType: "image",
    src: "/media/menu/signature-dessert.webp",
    venueTag: { en: "Kitchen · Desserts", ar: "الحلويات" },
    title: {
      en: "Late-Night Sweet Creations",
      ar: "حلويات كافو المسائية",
    },
    caption: {
      en: "Plated desserts paired with espresso and mocktails late into the Cairo evening.",
      ar: "حلويات طازجة تناسب القهوة والموكتيلات حتى ساعات السهر.",
    },
  },
  {
    id: "yacht-day-booth",
    category: "moments",
    mediaType: "image",
    src: "/media/venues/private-yacht/yacht-deck-day.jpg",
    venueTag: { en: "Private Yacht", ar: "اليخت الخاص" },
    title: {
      en: "Daytime Nile Yacht Gatherings",
      ar: "تجمع نهاري على اليخت الخاص",
    },
    caption: {
      en: "Wide leather seating cruising Cairo's heart under clear blue skies.",
      ar: "جلسات واسعة ومريحة أثناء جولة نهارية هادئة في النيل.",
    },
  },
];

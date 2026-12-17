import type {
  PrivateYachtInquiryFormat,
  VenueData,
} from "@/types/cavo";

export type { VenueSlug } from "@/types/cavo";

export const venues: VenueData[] = [
  {
    slug: "main-restaurant",
    number: "01",
    name: {
      en: "Main Restaurant",
      ar: "المطعم الرئيسي",
    },
    role: {
      en: "All-Day Dining & Lounge",
      ar: "مطعم ولاونج طول اليوم",
    },
    tagline: {
      en: "Breakfast at 8 AM, grills and lunch by day, live music at night.",
      ar: "فطار من 8 الصبح، غداء ومشويات بالنهار، وموسيقى لايف بالليل.",
    },
    shortDesc: {
      en: "Indoor Nile-view seating for breakfast, coffee, full kitchen plates, live music nights, and big match screenings.",
      ar: "قعدة داخلية على النيل للفطار والقهوة والغداء، وليالي طرب وماتشات بالليل.",
    },
    fullStory: {
      en: "Our main dining room on Nile City Boat in Zamalek. Come in for an early Nile breakfast at 8 AM, stay for lunch or afternoon coffee, or gather with friends in the evening for grills, live oriental music, and live match screenings.",
      ar: "القاعة الرئيسية في مركب نايل سيتي بالزمالك. مكان مريح طول اليوم: تبدأه بفطار بدري على النيل من الساعة 8، أو غداء وقهوة في النص، وبالليل حفلات طرب وموسيقى لايف وماتشات مع صحابك.",
    },
    heroImage: "/media/hero/main-evening.jpg",
    cardImage: "/media/real/nile-panorama-hd.jpg",
    gallery: [
      {
        src: "/media/real/nile-panorama-hd.jpg",
        alt: {
          en: "Main Restaurant indoor booths facing the Nile in Zamalek",
          ar: "قعدات المطعم الرئيسي بالنهار قدام النيل",
        },
      },
      {
        src: "/media/hero/main-evening.jpg",
        alt: {
          en: "Evening lighting inside CAVO Main Restaurant",
          ar: "المطعم الرئيسي بالليل في الزمالك",
        },
      },
      {
        src: "/media/real/nile-breakfast-hd.jpg",
        alt: {
          en: "Egyptian feteer and morning breakfast on the Nile",
          ar: "فطار مصري وفطير سخن قدام النيل",
        },
      },
      {
        src: "/media/real/live-night-pergola-hd.jpg",
        alt: {
          en: "Live music night inside CAVO Island",
          ar: "سهرة موسيقى لايف في كافو بالليل",
        },
      },
      {
        src: "/media/real/cavo-kofta-hd.jpg",
        alt: {
          en: "Charcoal-grilled kofta served at CAVO",
          ar: "مشويات كافو على الفحم",
        },
      },
      {
        src: "/media/hero/main-day.jpg",
        alt: {
          en: "Morning sunlight inside CAVO Main Restaurant",
          ar: "القاعة الرئيسية في كافو وقت الصبح",
        },
      },
    ],
    hours: {
      en: "Daily · 8:00 AM – 4:00 AM",
      ar: "يومياً · 8 الصبح – 4 الفجر",
    },
    bestFor: {
      en: [
        "Morning Breakfast",
        "Family & Group Lunch",
        "Coffee & Desserts",
        "Live Music & Matches",
      ],
      ar: [
        "فطار الصبح على النيل",
        "غداء العيلة والصحاب",
        "قهوة وحلويات",
        "حفلات لايف وماتشات",
      ],
    },
    seatingOptions: [
      {
        id: "nile-window",
        label: {
          en: "Window Table on the Nile (by availability)",
          ar: "طاولة على النيل مباشرة (حسب المتاح)",
        },
        requiresConfirmation: true,
      },
      {
        id: "indoor-pergola",
        label: {
          en: "Main Indoor Hall",
          ar: "القاعة الداخلية",
        },
      },
      {
        id: "terrace-edge",
        label: {
          en: "Near the Water",
          ar: "طاولة قريبة من النيل",
        },
        requiresConfirmation: true,
      },
    ],
    highlights: {
      en: [
        "31 breakfast items served from 8:00 AM",
        "Full kitchen: grills, tajins, pasta, pizza, and salads",
        "Weekly live music nights (TAKHTISTA & Cassette 90s)",
        "Big match screenings and shisha available",
      ],
      ar: [
        "31 صنف فطار من الساعة 8 الصبح",
        "منيو كامل: مشويات، طواجن، باستا، بيتزا، وسلطات",
        "حفلات وموسيقى لايف كل أسبوع (تختيستا وكاسيت 90s)",
        "عرض الماتشات المهمة ومتاح شيشة",
      ],
    },
    atmosphereTheme: "warm",
    instagramHandle: "@cavoisland",
    instagramUrl: "https://www.instagram.com/cavoisland/",
    whatsappDigits: "201286666483",
    phoneDisplay: "+20 128 666 6483",
  },
  {
    slug: "boat",
    number: "02",
    name: {
      en: "Boat",
      ar: "المركب",
    },
    role: {
      en: "Open-Air Nile Deck",
      ar: "قعدة مفتوحة على النيل",
    },
    tagline: {
      en: "Open air, cold drinks, and the Zamalek river breeze.",
      ar: "هوا النيل المفتوح وقعدة رايقة فوق المية مباشرة.",
    },
    shortDesc: {
      en: "Outdoor tables right above the Nile on Nile City Boat. Made for sunset drinks, shisha, and long evenings with friends.",
      ar: "تراس مفتوح على النيل مباشرة. أحلى قعدة للغروب والمشروبات والشيشة ولمّة الصحاب بالليل.",
    },
    fullStory: {
      en: "The Boat puts you right outside on the water in Zamalek. Drop by in the late afternoon for coffee or iced drinks as feluccas pass by, or stay after dark for shisha, dinner, and Cairo lights reflected on the Nile.",
      ar: "قعدة المركب بتخليك قاعد بره على المية مباشرة في الزمالك. وقت العصر والغروب تشرب قهوتك أو مشروب ساقع قدام النيل، وبالليل الجو بيبقى أحلى للعشاء والشيشة والسهر في الهوا الطلق.",
    },
    heroImage: "/media/real/boat-arch-hd.jpg",
    cardImage: "/media/real/boat-arch-hd.jpg",
    gallery: [
      {
        src: "/media/real/boat-terrace-hd.jpg",
        alt: {
          en: "Open-air tables on CAVO Boat overlooking the Nile",
          ar: "تراس المركب المفتوح على النيل في الزمالك",
        },
      },
      {
        src: "/media/real/boat-arch-hd.jpg",
        alt: {
          en: "CAVO riverside entrance overlooking Zamalek",
          ar: "مدخل كافو على النيل في الزمالك",
        },
      },
      {
        src: "/media/real/boat-lounge-hd.jpg",
        alt: {
          en: "Glass-roof lounge seating on CAVO Boat",
          ar: "قعدات المركب تحت السقف الزجاجي",
        },
      },
      {
        src: "/media/real/live-night-pergola-hd.jpg",
        alt: {
          en: "Night gathering on the Nile deck at CAVO",
          ar: "سهرة بالليل على النيل في كافو",
        },
      },
    ],
    hours: {
      en: "Daily · 8:00 AM – 4:00 AM",
      ar: "يومياً · 8 الصبح – 4 الفجر",
    },
    bestFor: {
      en: [
        "Sunset Drinks",
        "Outdoor Evenings",
        "Groups & Friends",
        "Shisha by the Water",
      ],
      ar: [
        "وقت الغروب والموكتيلات",
        "قعدة في الهوا الطلق",
        "لمّة الصحاب",
        "شيشة وسهر بالليل",
      ],
    },
    seatingOptions: [
      {
        id: "open-railing",
        label: {
          en: "Right by the Water",
          ar: "طاولة على سور النيل مباشرة",
        },
        requiresConfirmation: true,
      },
      {
        id: "boat-sofa",
        label: { en: "Outdoor Lounge Sofa", ar: "كنبة لاونج بره" },
      },
      {
        id: "sunset-terrace",
        label: { en: "Open Terrace", ar: "التراس المفتوح" },
      },
    ],
    highlights: {
      en: [
        "Open-air deck directly over the Nile",
        "Full food, coffee, mocktail, and shisha menu",
        "Clear view of Zamalek and Cairo Tower",
        "Easy table requests straight to the Boat desk",
      ],
      ar: [
        "قعدة مفتوحة في الهوا فوق النيل مباشرة",
        "نفس المنيو الكامل: أكل، قهوة، موكتيلات، وشيشة",
        "فيو مفتوح على نيل الزمالك وبرج القاهرة",
        "حجز مباشر مع فريق استقبال المركب",
      ],
    },
    atmosphereTheme: "sunset",
    instagramHandle: "@cavoisland",
    instagramUrl: "https://www.instagram.com/cavoisland/",
    whatsappDigits: "201286666483",
    phoneDisplay: "+20 128 666 6483",
  },
  {
    slug: "private-yacht",
    number: "03",
    name: {
      en: "Private Yacht",
      ar: "اليخت الخاص",
    },
    role: {
      en: "Yachts by Cavo · Private Trips",
      ar: "يخوت كافو · رحلات ومناسبات خاصة",
    },
    tagline: {
      en: "Your own yacht on the Nile, with CAVO food and full service on board.",
      ar: "يخت خاص ليك ولضيوفك في النيل، بأكل وخدمة كافو كاملة.",
    },
    shortDesc: {
      en: "Private Nile yacht trips for birthdays, proposals, and family dinners. Arranged directly around your group.",
      ar: "رحلات يخت خاصة لأعياد الميلاد والخطوبة والعزومات العائلية. بنرتّب كل حاجة على حسب عدد ضيوفك.",
    },
    fullStory: {
      en: "Yachts by Cavo takes our kitchen and service out onto the river. You get the whole boat to yourselves with comfortable lounge seating, food and drinks served on board, and open views of Cairo Tower. Call or message our yachts team on +20 128 666 6482 to pick your timing, route, and menu.",
      ar: "مع يخوت كافو، بتاخد قعدة وأكل وخدمة كافو في رحلة خاصة ليك لوحدك في النيل. قعدات جلد مريحة، أكل ومشروبات بتتقدم على اليخت، وفيو مفتوح لبرج القاهرة والزمالك. كلم فريق اليخوت مباشرة على +20 128 666 6482 وهنرتب معاك الميعاد والمدة والمنيو.",
    },
    heroImage: "/media/real/yacht-day-hd.jpg",
    cardImage: "/media/real/yacht-day-hd.jpg",
    gallery: [
      {
        src: "/media/real/yacht-day-hd.jpg",
        alt: {
          en: "Yachts by Cavo private deck on the Nile",
          ar: "يخت كافو الخاص بالنهار في النيل",
        },
      },
      {
        src: "/media/real/yacht-night-hd.jpg",
        alt: {
          en: "Yachts by Cavo docked beside Nile City Boat at night",
          ar: "يخت كافو الخاص بالليل جنب مركب نايل سيتي",
        },
      },
      {
        src: "/media/real/nile-breakfast-hd.jpg",
        alt: {
          en: "Fresh Egyptian breakfast spread by the Nile",
          ar: "سفرة فطار طازجة على النيل",
        },
      },
      {
        src: "/media/real/nile-steak-hd.jpg",
        alt: {
          en: "Grilled steak served overlooking the Nile",
          ar: "ستيك ومشويات على النيل",
        },
      },
    ],
    hours: {
      en: "By Advance Booking · Flexible Sailing Hours",
      ar: "بالحجز المسبق · مواعيد مرنة حسب الرحلة",
    },
    bestFor: {
      en: [
        "Birthdays",
        "Proposals & Anniversaries",
        "Family Gatherings",
        "Company Dinners",
      ],
      ar: [
        "أعياد ميلاد",
        "خطوبة ومناسبات خاصة",
        "عزومات عائلية",
        "عشاء شغل وشركات",
      ],
    },
    seatingOptions: [
      {
        id: "private-charter-inquiry",
        label: {
          en: "Full Private Yacht Trip",
          ar: "رحلة يخت خاصة بالكامل",
        },
        requiresConfirmation: true,
      },
      {
        id: "sunset-cruise-pref",
        label: {
          en: "Sunset Trip",
          ar: "رحلة وقت الغروب",
        },
        requiresConfirmation: true,
      },
      {
        id: "night-cruise-pref",
        label: {
          en: "Night Cruise",
          ar: "رحلة بالليل في النيل",
        },
        requiresConfirmation: true,
      },
    ],
    highlights: {
      en: [
        "Direct Yachts by Cavo booking line (+20 128 666 6482)",
        "Comfortable leather lounge seating with full onboard service",
        "Food and drinks prepared fresh from CAVO's kitchen",
        "Duration, group size, and pricing confirmed directly with our team",
      ],
      ar: [
        "رقم مباشر مخصوص لحجوزات اليخوت (+20 128 666 6482)",
        "قعدات جلد مريحة وخدمة كاملة طول الرحلة",
        "أكل ومشروبات طازجة من مطبخ كافو حسب اختيارك",
        "بنأكد معاك عدد الضيوف ومدة الرحلة والسعر مباشرة",
      ],
    },
    atmosphereTheme: "nile",
    instagramHandle: "@yachtsbycavo",
    instagramUrl: "https://www.instagram.com/yachtsbycavo/",
    whatsappDigits: "201286666482",
    phoneDisplay: "+20 128 666 6482",
  },
  {
    slug: "elite",
    number: "04",
    name: {
      en: "Elite",
      ar: "كافو إيليت",
    },
    role: {
      en: "Dinner & Late Lounge",
      ar: "عشاء ولاونج مسائي",
    },
    tagline: {
      en: "Quieter booths, soft lighting, and dinner on the Nile until 4 AM.",
      ar: "قعدة أهدى، إضاءة خافتة، وعشاء وسهر على النيل لحد 4 الفجر.",
    },
    shortDesc: {
      en: "CAVO's quieter side on Nile City Boat: plush Nile window booths, dim table lamps, steaks, seafood, and late-night lounge vibes.",
      ar: "الجزء الأهدى في كافو: بوثات مريحة على النيل، إضاءة خافتة، ستيك وسي فود، وأجواء سهر رايقة لحد 4 الفجر.",
    },
    fullStory: {
      en: "Made for nights when you want a calmer room and more privacy. Come for a relaxed lunch by the window or settle in after dark for steaks, seafood, table lamps, and good music until 4 AM. CAVO Elite has its own booking line on +20 121 201 1201.",
      ar: "كافو إيليت معمول للي عايز قعدة أهدى وخصوصية أكتر في مركب نايل سيتي. مناسب لغداء رايق قدام النيل أو عشاء بالليل على إضاءة خافتة مع أطباق الستيك والسي فود والموسيقى لحد 4 الفجر، وليه خط حجز مخصوص على +20 121 201 1201.",
    },
    heroImage: "/media/real/elite-service-hd.jpg",
    cardImage: "/media/real/elite-service-hd.jpg",
    gallery: [
      {
        src: "/media/real/elite-service-hd.jpg",
        alt: {
          en: "Dinner table with lamps inside CAVO Elite at night",
          ar: "عشاء بالليل في كافو إيليت على النيل",
        },
      },
      {
        src: "/media/real/elite-lobster-hd.jpg",
        alt: {
          en: "Lobster dinner served at CAVO Elite",
          ar: "أطباق السي فود والعشاء في كافو إيليت",
        },
      },
      {
        src: "/media/real/elite-entrance-hd.jpg",
        alt: {
          en: "CAVO Elite entrance and backlit wall sign",
          ar: "مدخل كافو إيليت وشعار كافو",
        },
      },
      {
        src: "/media/venues/elite/cavo-sign-glow.jpg",
        alt: {
          en: "Lit CAVO sign beside evening grill tables",
          ar: "شعار كافو المضيء وقت العشاء",
        },
      },
    ],
    hours: {
      en: "Daily · Lunch until 4:00 AM",
      ar: "يومياً · من الغداء لحد 4 الفجر",
    },
    bestFor: {
      en: [
        "Date Nights",
        "Quiet Lunch & Dinner",
        "Late-Night Lounge",
        "Small Celebrations",
      ],
      ar: [
        "عشاء خاص",
        "غداء وعشاء في هدوء",
        "لاونج وسهر بالليل",
        "احتفالات صغيرة",
      ],
    },
    seatingOptions: [
      {
        id: "elite-window-booth",
        label: {
          en: "Nile Window Booth",
          ar: "بوث على النيل",
        },
        requiresConfirmation: true,
      },
      {
        id: "elite-dinner-table",
        label: {
          en: "Dinner Table",
          ar: "طاولة عشاء",
        },
      },
      {
        id: "elite-lounge-area",
        label: {
          en: "Lounge Section",
          ar: "قعدة اللاونج",
        },
        requiresConfirmation: true,
      },
    ],
    highlights: {
      en: [
        "Dedicated Elite WhatsApp (+20 121 201 1201) & phone (+20 121 202 1202)",
        "Open from lunch straight through to 4:00 AM",
        "Comfortable riverside booths and warm low lighting",
        "Quieter crowd and relaxed late-night music",
      ],
      ar: [
        "واتساب مخصوص لإيليت (+20 121 201 1201) ورقم اتصال (+20 121 202 1202)",
        "فاتحين من وقت الغداء لحد 4 الفجر",
        "بوثات مريحة على النيل وإضاءة هادية",
        "أجواء أهدى وموسيقى رايقة طول الليل",
      ],
    },
    atmosphereTheme: "dark",
    instagramHandle: "@cavoelite",
    instagramUrl: "https://www.instagram.com/cavoelite/",
    whatsappDigits: "201212011201",
    phoneDisplay: "+20 121 201 1201",
    secondaryPhoneDisplay: "+20 121 202 1202",
  },
];

export const privateYachtInquiryFormats: PrivateYachtInquiryFormat[] = [
  {
    id: "sunset-gathering",
    name: {
      en: "Sunset Yacht Trip",
      ar: "رحلة الغروب على اليخت",
    },
    subtitle: {
      en: "A quiet 2-to-3 hour trip around sunset for proposals, anniversaries, or a small group.",
      ar: "رحلة هادية وقت الغروب، مناسبة للخطوبة أو عيد الجواز أو خروجة صغيرة بعيد عن الزحمة.",
    },
    confirmationNote: {
      en: "Duration, capacity, and rates confirmed directly with our yachts team",
      ar: "المدة وعدد الضيوف والسعر بيتأكدوا مباشرة مع فريق اليخوت",
    },
    suggestedFocus: {
      en: [
        "Boarding directly from Nile City Boat, Zamalek",
        "Optional food and drinks from CAVO's kitchen",
        "Direct coordination on +20 128 666 6482",
      ],
      ar: [
        "التجمع والركوب من مركب نايل سيتي في الزمالك",
        "ممكن نجهزلك أكل ومشروبات من مطبخ كافو",
        "تنسيق مباشر على 01286666482",
      ],
    },
  },
  {
    id: "milestone-birthday",
    name: {
      en: "Birthdays & Gatherings",
      ar: "أعياد الميلاد والاحتفالات",
    },
    subtitle: {
      en: "Celebrate on the water with friends or family, shared platters, music, and cake.",
      ar: "احتفل مع صحابك أو عيلتك على اليخت، مع أكل للمشاركة وتورتة وموسيقى على ذوقك.",
    },
    confirmationNote: {
      en: "Setup, decor, and menu confirmed ahead of your date",
      ar: "بنرتّب معاك الديكور والأكل والميعاد قبل اليوم",
    },
    suggestedFocus: {
      en: [
        "Daytime, sunset, or late-night bookings available",
        "Shared platters: pizza, grills, appetizers, and drinks",
        "Decor, cake, and music arranged on request",
      ],
      ar: [
        "متاح مواعيد بالنهار أو وقت الغروب أو بالليل",
        "أطباق مشاركة للمجموعات: بيتزا، مشويات، مقبلات، ومشروبات",
        "ممكن نجهز ديكور وتورتة وموسيقى حسب طلبك",
      ],
    },
  },
  {
    id: "corporate-hosting",
    name: {
      en: "Company Dinners & VIP Hosting",
      ar: "عشاء شغل واستضافة ضيوف",
    },
    subtitle: {
      en: "Private hosting on the Nile for team dinners, clients, or guests visiting Cairo.",
      ar: "قعدة خاصة ومرتبة لضيوفك أو فريق الشغل على النيل قدام برج القاهرة والزمالك.",
    },
    confirmationNote: {
      en: "Full quote and schedule sent directly by our team",
      ar: "بنبعتلك عرض سعر واضح وتفاصيل اليوم بالكامل",
    },
    suggestedFocus: {
      en: [
        "Private table setup facing Zamalek and Cairo Tower",
        "Clear menu pricing (+12% service & 14% VAT)",
        "One dedicated contact from arrival to wrap-up",
      ],
      ar: [
        "تجهيز طاولات خاص قدام فيو الزمالك وبرج القاهرة",
        "أسعار واضحة للمنيو (+12% خدمة و14% ضريبة)",
        "شخص واحد بيتابع معاك من وقت الوصول لآخر اليوم",
      ],
    },
  },
];

export function getVenueBySlug(slug: string): VenueData | undefined {
  return venues.find((v) => v.slug === slug);
}

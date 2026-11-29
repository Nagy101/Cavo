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
      ar: "مطعم ولاونج طوال اليوم",
    },
    tagline: {
      en: "Sunlit Nile mornings flowing into warm timber-pergola evenings.",
      ar: "صباح مشمس على النيل وأمسيات دافئة في قلب الزمالك.",
    },
    shortDesc: {
      en: "Breakfast, specialty coffee, main kitchen signatures, and live entertainment inside CAVO's architectural dining hall.",
      ar: "فطار، قهوة مختصة، وأطباق مطبخنا الرئيسية مع ليالي الطرب والمباريات داخل القاعة الرئيسية.",
    },
    fullStory: {
      en: "The architectural anchor of CAVO Island aboard Nile City Boat, Zamalek. Framed by warm natural timber beams, botanical planters, and sculptural curved ivory booths, Main Restaurant welcomes guests from 8:00 AM Nile-edge breakfasts through daytime lunches, afternoon coffee, and evening table gatherings featuring live music and match screenings.",
      ar: "القاعة الرئيسية لكافو آيلاند على مركب نايل سيتي بالزمالك. ديكور دافئ يجمع بين الأخشاب الطبيعية والزرع والجلسات المريحة المطلة على النيل، لنستقبلك من فطار الثامنة صباحاً مروراً بالغداء والقهوة وحتى سهرات الموسيقى الحية ومشاهدة المباريات الكبرى.",
    },
    heroImage: "/media/hero/main-evening.jpg",
    cardImage: "/media/hero/main-day.jpg",
    gallery: [
      {
        src: "/media/hero/main-day.jpg",
        alt: {
          en: "Sunlit Main Restaurant interior with timber pergola and ivory booths",
          ar: "القاعة الرئيسية في كافو بضوء النهار وجلساتها المريحة",
        },
      },
      {
        src: "/media/hero/main-terrace.jpg",
        alt: {
          en: "Nile-edge Egyptian breakfast spread on CAVO placemats",
          ar: "فطار مصري متكامل على طاولة مطلة على النيل",
        },
      },
      {
        src: "/media/venues/main-restaurant/night-dining-hall.jpg",
        alt: {
          en: "Evening dining service inside CAVO Island Zamalek",
          ar: "أجواء العشاء المسائية في المطعم الرئيسي بالزمالك",
        },
      },
      {
        src: "/media/venues/main-restaurant/interior-blossom.webp",
        alt: {
          en: "Curved seating around the red blossom centerpiece",
          ar: "الجلسات الدائرية حول ديكور الزهور المميز داخل كافو",
        },
      },
      {
        src: "/media/gallery/takhtista-live.jpg",
        alt: {
          en: "TAKHTISTA live acoustic oriental music performance at CAVO",
          ar: "حفلة طرب وموسيقى حية مع تختيستا في كافو",
        },
      },
      {
        src: "/media/gallery/interior-wave-wall.jpg",
        alt: {
          en: "Sculpted CAVO backlit feature wall and dining tables",
          ar: "شعار كافو المضيء وجلسات القاعة الداخلية",
        },
      },
    ],
    hours: {
      en: "Daily · 8:00 AM – 4:00 AM",
      ar: "يومياً · 8:00 صباحاً – 4:00 فجراً",
    },
    bestFor: {
      en: [
        "Morning Nile Breakfast",
        "Daytime & Family Lunches",
        "Specialty Coffee & Desserts",
        "Live Music & Match Screenings",
      ],
      ar: [
        "فطار الصباح على النيل",
        "غداء العائلة والأصدقاء",
        "القهوة المختصة والحلويات",
        "ليالي الطرب والمباريات",
      ],
    },
    seatingOptions: [
      {
        id: "nile-window",
        label: {
          en: "Nile Window Preference (subject to availability)",
          ar: "طاولة على النيل مباشرة (حسب التوافر)",
        },
        requiresConfirmation: true,
      },
      {
        id: "indoor-pergola",
        label: {
          en: "Indoor Timber Hall",
          ar: "القاعة الداخلية الرئيسية",
        },
      },
      {
        id: "terrace-edge",
        label: {
          en: "Riverside Edge Table",
          ar: "طاولة قريبة من النيل",
        },
        requiresConfirmation: true,
      },
    ],
    highlights: {
      en: [
        "31 breakfast selections served from morning hours",
        "Complete kitchen: Grills, Tajins, Pasta, Pizza & Salads",
        "Live acoustic nights featured on @cavoisland (TAKHTISTA & Cassette 90s)",
        "Live match screenings and shisha menu available",
      ],
      ar: [
        "31 صنف فطار من الساعات الأولى للصباح",
        "مطبخ متكامل: مشويات، طواجن، باستا، بيتزا، وسلطات",
        "سهرات موسيقية حية منتظمة (تختيستا وكاسيت 90s)",
        "شاشات لعرض المباريات الكبرى وخدمة شيشة",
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
      en: "Open-Air Riverside Evenings",
      ar: "جلسات مفتوحة على النيل",
    },
    tagline: {
      en: "Open skies, river breeze, and Cairo's illuminated skyline at water level.",
      ar: "هواء النيل المفتوح وإطلالة القاهرة المضيئة مباشرة من على السطح.",
    },
    shortDesc: {
      en: "Open-air social seating directly above the Nile aboard Nile City Boat—crafted for sunset drinks, passing riverboats, and breezy evenings.",
      ar: "جلسات مفتوحة في الهواء الطلق على النيل مباشرة، مثالية للغروب، المشروبات المنعشة، ولمّة الأصحاب.",
    },
    fullStory: {
      en: "CAVO's Boat experience seats guests right along the open-air riverside deck in Zamalek. By afternoon, sunlight reflects off passing Nile boats alongside cold mocktails and coffees; after sunset, timber deck lanterns glow against Cairo's night skyline for an unhurried outdoor gathering directly on the water.",
      ar: "تجربة المركب في كافو تمنحك جلسة مفتوحة على النيل مباشرة في الزمالك. وقت العصر والغروب تستمتع بالهواء الطلق والقهوة والمشروبات الباردة أمام المراكب المارة، وبعد الليل تتحول الجلسة إلى سهرة رايقة وسط أضواء القاهرة على المياه.",
    },
    heroImage: "/media/hero/boat-nile-sunset.jpg",
    cardImage: "/media/hero/boat-nile-night.jpg",
    gallery: [
      {
        src: "/media/hero/boat-nile-sunset.jpg",
        alt: {
          en: "Nile City Boat illuminated at golden hour facing Cairo Tower",
          ar: "مركب نايل سيتي وقت الغروب أمام برج القاهرة",
        },
      },
      {
        src: "/media/hero/boat-nile-night.jpg",
        alt: {
          en: "CAVO Boat glowing along the Zamalek Nile waterfront at night",
          ar: "أجواء مركب كافو ليلاً على نيل الزمالك",
        },
      },
      {
        src: "/media/hero/boat-nile-day.jpg",
        alt: {
          en: "Sunlit open-air Nile City Boat deck with passing feluccas",
          ar: "سطح المركب المفتوح بالنهار على النيل",
        },
      },
      {
        src: "/media/venues/boat/nile-terrace-day.jpg",
        alt: {
          en: "Daytime open-air Nile terrace at Zamalek",
          ar: "تراس المركب المفتوح بالنهار في الزمالك",
        },
      },
      {
        src: "/media/venues/boat/boat-lounge-sofas.jpg",
        alt: {
          en: "Sofa seating along the riverboat deck",
          ar: "جلسات الكنب المريحة على سطح المركب",
        },
      },
    ],
    hours: {
      en: "Daily · 8:00 AM – 4:00 AM",
      ar: "يومياً · 8:00 صباحاً – 4:00 فجراً",
    },
    bestFor: {
      en: [
        "Golden Hour & Sunset Mocktails",
        "Open-Air Riverside Evenings",
        "Social Group Gatherings",
        "Shisha & Late-Night Breeze",
      ],
      ar: [
        "وقت الغروب والموكتيلات",
        "سهرات الهواء الطلق",
        "تجمعات الأصحاب",
        "الشيشة وسهرات الليل",
      ],
    },
    seatingOptions: [
      {
        id: "open-railing",
        label: {
          en: "Railing Waterline Preference",
          ar: "طاولة على النيل مباشرة",
        },
        requiresConfirmation: true,
      },
      {
        id: "boat-sofa",
        label: { en: "Open-Air Lounge Sofa", ar: "كنبة لاونج مفتوحة" },
      },
      {
        id: "sunset-terrace",
        label: { en: "Sunset Terrace Deck", ar: "تراس الغروب" },
      },
    ],
    highlights: {
      en: [
        "Direct open-air riverside deck on Nile City Boat",
        "Full food, specialty coffee, mocktail & shisha menu available",
        "Unobstructed Zamalek skyline and riverboat views",
        "Included cleanly in our online reservation selector",
      ],
      ar: [
        "جلسات مفتوحة في الهواء الطلق مباشرة فوق النيل",
        "المنيو الكامل متاح: أكل، قهوة مختصة، موكتيلات، وشيشة",
        "إطلالة مفتوحة على نيل الزمالك وبرج القاهرة",
        "حجز سهل ومباشر عبر فريق استقبال المركب",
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
      en: "Yachts by Cavo · Private Charters",
      ar: "يخوت كافو · رحلات ومناسبات خاصة",
    },
    tagline: {
      en: "Your own private escape gliding past Cairo's skyline.",
      ar: "يخت خاص بك وبضيوفك في قلب النيل.",
    },
    shortDesc: {
      en: "Bespoke Nile yacht charters via Yachts by Cavo for birthdays, intimate dinners, and private group celebrations—tailored directly upon inquiry.",
      ar: "رحلات يخت خاصة لأعياد الميلاد، الخطوبة، والعزومات الخاصة — نرتّب معك كل التفاصيل حسب عدد ضيوفك.",
    },
    fullStory: {
      en: "Yachts by Cavo brings CAVO's hospitality out onto the water aboard a dedicated Nile cruiser featuring curved leather lounge booths, full onboard table service, and panoramic skyline views toward Cairo Tower. Because guest counts, sailing durations, and menu spreads vary by celebration, every charter is arranged directly with our dedicated Yachts by Cavo reservations line (+20 128 666 6482).",
      ar: "مع يخوت كافو تعيش ضيافة كافو بالكامل أثناء الإبحار في النيل، بجلسات جلدية مريحة، سفرة طعام ومشروبات كاملة على اليخت، وإطلالة مباشرة على برج القاهرة. وبما أن كل رحلة لها عدد ضيوف ومدة وتجهيزات مختلفة، ننسّق معك كل التفاصيل مباشرة عبر خط يخوت كافو (+20 128 666 6482).",
    },
    heroImage: "/media/venues/private-yacht/yacht-night-dinner.jpg",
    cardImage: "/media/venues/private-yacht/yacht-exterior.jpg",
    gallery: [
      {
        src: "/media/venues/private-yacht/yacht-exterior.jpg",
        alt: {
          en: "Yachts by Cavo cruiser on the Nile in Cairo",
          ar: "يخت كافو الخاص على النيل في القاهرة",
        },
      },
      {
        src: "/media/venues/private-yacht/yacht-night-dinner.jpg",
        alt: {
          en: "Night dining table aboard Yachts by Cavo facing Cairo Tower",
          ar: "عشاء ليلي على متن اليخت الخاص أمام برج القاهرة",
        },
      },
      {
        src: "/media/venues/private-yacht/yacht-deck-day.jpg",
        alt: {
          en: "Curved tan leather booth & daytime lunch spread on board",
          ar: "الجلسة الجلدية وسفرة الغداء على اليخت نهاراً",
        },
      },
      {
        src: "/media/venues/private-yacht/yacht-dining-table.jpg",
        alt: {
          en: "Wood-fired pizza, starters, and drinks served aboard Yachts by Cavo",
          ar: "بيتزا ومقبلات ومشروبات طازجة على متن اليخت",
        },
      },
      {
        src: "/media/venues/private-yacht/yacht-nile-cruise.jpg",
        alt: {
          en: "Daytime cruise view past Cairo Opera & Zamalek waterfront",
          ar: "جولة نهارية باليخت أمام دار الأوبرا والزمالك",
        },
      },
    ],
    hours: {
      en: "By Charter Inquiry · Confirm Sailing Hours Directly",
      ar: "بالحجز المسبق · المواعيد حسب تنسيق الرحلة",
    },
    bestFor: {
      en: [
        "Birthdays & Milestones",
        "Proposals & Anniversaries",
        "Private Family Dinners",
        "Executive & Group Hosting",
      ],
      ar: [
        "أعياد الميلاد والاحتفالات",
        "الخطوبة والمناسبات الخاصة",
        "العزومات العائلية",
        "استضافة الشركات والضيوف",
      ],
    },
    seatingOptions: [
      {
        id: "private-charter-inquiry",
        label: {
          en: "Private Charter Inquiry (Custom Arrangement)",
          ar: "رحلة يخت خاصة بتجهيز كامل",
        },
        requiresConfirmation: true,
      },
      {
        id: "sunset-cruise-pref",
        label: {
          en: "Sunset Timeframe Preference",
          ar: "رحلة وقت الغروب",
        },
        requiresConfirmation: true,
      },
      {
        id: "night-cruise-pref",
        label: {
          en: "Night Skyline Preference",
          ar: "رحلة مسائية على النيل",
        },
        requiresConfirmation: true,
      },
    ],
    highlights: {
      en: [
        "Dedicated Yachts by Cavo concierge line (+20 128 666 6482)",
        "Curved leather onboard booths & full dining table service",
        "Custom food spreads from CAVO's kitchen",
        "Vessel capacity, duration & rates confirmed per inquiry",
      ],
      ar: [
        "خط مباشر مخصص لحجوزات اليخوت (+20 128 666 6482)",
        "جلسات جلدية مريحة وخدمة ضيافة كاملة على متن اليخت",
        "تجهيز سفرة طعام ومشروبات من مطبخ كافو حسب اختيارك",
        "تحديد عدد الضيوف ومدة الرحلة والتكلفة مباشرة مع الفريق",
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
      en: "From Lunch to Late-Night Luxury",
      ar: "عشاء راقٍ ولاونج مسائي",
    },
    tagline: {
      en: "Elevate your experience on the Nile with intimate lighting and polished dining.",
      ar: "أجواء أهدأ، إضاءة دافئة، وتجربة عشاء راقية على النيل.",
    },
    shortDesc: {
      en: "CAVO Elite offers upholstered Nile window booths, ambient table lamps, signature mains, and an elevated atmosphere from lunch to late night.",
      ar: "جلسات مريحة مطلة على النيل، إضاءة هادئة، وأطباق مختارة لوجبة غداء أو سهرة راقية حتى الفجر.",
    },
    fullStory: {
      en: "Designed for guests seeking a quieter, more elevated setting within the CAVO collection at Nile City Boat. From sunlit riverside lunches to dimly lit late-night tables accented with matte-black lamps, cloth napkins, steaks, seafood spreads, and refined music, CAVO Elite operates with its own dedicated guest desk (+20 121 201 1201).",
      ar: "كافو إيليت مخصص لمن يبحث عن هدوء وخصوصية أعلى داخل مركب نايل سيتي. من غداء راقٍ أمام النيل إلى عشاء على أضواء الطاولات الخافتة مع أطباق الستيك والمأكولات البحرية والموسيقى المختارة، وله فريق استقبال وخط حجز مخصص (+20 121 201 1201).",
    },
    heroImage: "/media/hero/main-evening.jpg",
    cardImage: "/media/hero/main-evening.jpg",
    gallery: [
      {
        src: "/media/venues/elite/elite-night-dinner.jpg",
        alt: {
          en: "CAVO Elite evening dinner table with black lamps overlooking the Nile",
          ar: "عشاء ليلي في كافو إيليت بإضاءة هادئة على النيل",
        },
      },
      {
        src: "/media/venues/elite/elite-window-feast.jpg",
        alt: {
          en: "Upholstered Nile window booth with full CAVO Elite spread",
          ar: "جلسة بوث مطلة على النيل مع سفرة كافو إيليت",
        },
      },
      {
        src: "/media/venues/elite/elite-day-lounge.jpg",
        alt: {
          en: "From lunch to dinner riverside view inside CAVO Elite",
          ar: "إطلالة النيل النهارية داخل كافو إيليت",
        },
      },
      {
        src: "/media/venues/elite/elite-skyline-night.jpg",
        alt: {
          en: "Late-night Zamalek skyline from CAVO Elite",
          ar: "إطلالة الزمالك الليلية من كافو إيليت",
        },
      },
      {
        src: "/media/venues/elite/cavo-sign-glow.jpg",
        alt: {
          en: "Warm backlit CAVO emblem beside signature table service",
          ar: "شعار كافو المضيء بجانب طاولات العشاء",
        },
      },
      {
        src: "/media/venues/elite/lounge-bar.webp",
        alt: {
          en: "After-dark lounge atmosphere at CAVO",
          ar: "أجواء اللاونج المسائية في كافو إيليت",
        },
      },
    ],
    hours: {
      en: "From Lunch to Late Night · Until 4:00 AM",
      ar: "من الغداء حتى 4:00 فجراً يومياً",
    },
    bestFor: {
      en: [
        "Elevated Date Nights",
        "Fine Lunch & Dinner Spreads",
        "After-Dark Refined Lounge",
        "Private Celebratory Tables",
      ],
      ar: [
        "عشاء خاص وسهرات راقية",
        "غداء وعشاء بهدوء وخصوصية",
        "أجواء لاونج ليلية",
        "طاولات المناسبات الخاصة",
      ],
    },
    seatingOptions: [
      {
        id: "elite-window-booth",
        label: {
          en: "Upholstered Nile Window Booth",
          ar: "جلسة بوث مطلة على النيل",
        },
        requiresConfirmation: true,
      },
      {
        id: "elite-dinner-table",
        label: {
          en: "Candlelit Dinner Table",
          ar: "طاولة عشاء بإضاءة هادئة",
        },
      },
      {
        id: "elite-lounge-area",
        label: {
          en: "Late-Night Lounge Section",
          ar: "قسم اللاونج الليلي",
        },
        requiresConfirmation: true,
      },
    ],
    highlights: {
      en: [
        "Dedicated Elite WhatsApp (+20 121 201 1201) & call line (+20 121 202 1202)",
        "From Lunch to Dinner & Late-Night hospitality",
        "Plush riverside booths with ambient table lamps",
        "Curated music atmosphere in Zamalek",
      ],
      ar: [
        "خط واتساب مخصص لإيليت (+20 121 201 1201) وخط اتصال (+20 121 202 1202)",
        "نستقبلك من الغداء وحتى ساعات الفجر",
        "جلسات بوث مريحة بإطلالة مباشرة على النيل وإضاءة هادئة",
        "موسيقى مختارة وأجواء راقية في قلب الزمالك",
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
      en: "Golden Hour & Sunset Charter",
      ar: "رحلة الغروب على النيل",
    },
    subtitle: {
      en: "Designed around Cairo's golden-hour light for proposals, anniversaries, and intimate celebrations.",
      ar: "أجواء هادئة وقت الغروب مثالية للخطوبة، عيد الزواج، أو سهرة خاصة بعيداً عن الزحمة.",
    },
    confirmationNote: {
      en: "Sailing duration, guest capacity & pricing confirmed upon inquiry",
      ar: "تُحدد المدة وعدد الضيوف والتكلفة بالتنسيق المباشر مع فريق اليخوت",
    },
    suggestedFocus: {
      en: [
        "Departure coordination from Nile City Boat, Zamalek",
        "Optional menu spreads from CAVO's kitchen",
        "Direct consultation via +20 128 666 6482",
      ],
      ar: [
        "التجمع والصعود من مركب نايل سيتي بالزمالك",
        "إمكانية تجهيز سفرة طعام ومشروبات من مطبخ كافو",
        "تنسيق مباشر على رقم 01286666482",
      ],
    },
  },
  {
    id: "milestone-birthday",
    name: {
      en: "Birthday & Private Celebration",
      ar: "أعياد الميلاد والاحتفالات الخاصة",
    },
    subtitle: {
      en: "Tailored cruise gatherings with shared dining spreads, curved leather seating, and Nile views.",
      ar: "احتفل مع أصحابك أو عائلتك على اليخت مع سفرة كاملة، جلسات مريحة، وموسيقى تناسب يومك.",
    },
    confirmationNote: {
      en: "Custom setup & menu arrangements confirmed directly",
      ar: "نرتّب معك التجهيزات واختيارات المنيو بالتفصيل قبل الموعد",
    },
    suggestedFocus: {
      en: [
        "Flexible morning, sunset, or night time slot requests",
        "Shared dining options (pizzas, grills, appetizers & drinks)",
        "Custom styling & music requests noted for team review",
      ],
      ar: [
        "مواعيد مرنة: نهارية، وقت الغروب، أو مسائية",
        "سفرة مشاركة للمجموعات من البيتزا والمشويات والمقبلات والمشروبات",
        "إمكانية تنسيق ديكور وتورتة وموسيقى حسب طلبك",
      ],
    },
  },
  {
    id: "corporate-hosting",
    name: {
      en: "VIP & Executive Nile Hosting",
      ar: "استضافة الشركات وعشاء العمل",
    },
    subtitle: {
      en: "Private cruising hospitality along Zamalek's waterfront for executive dinners and visiting partners.",
      ar: "استضافة خاصة لضيوفك وشركاء العمل على النيل أمام برج القاهرة والزمالك بكل خصوصية.",
    },
    confirmationNote: {
      en: "Tailored quote & confirmed schedule provided by Yachts by Cavo",
      ar: "نجهّز لك عرض سعر وتفاصيل الرحلة بالكامل بعد مراجعة طلبك",
    },
    suggestedFocus: {
      en: [
        "Private onboard table arrangement facing Cairo Tower",
        "Transparent menu pricing (+12% service & 14% VAT)",
        "Single point of contact for arrival & hosting",
      ],
      ar: [
        "تجهيز طاولات خاص أمام إطلالة برج القاهرة والزمالك",
        "أسعار واضحة للمنيو (+12% خدمة و14% ضريبة)",
        "متابعة مباشرة من فريقنا للاستقبال وتنظيم اليوم بالكامل",
      ],
    },
  },
];

export function getVenueBySlug(slug: string): VenueData | undefined {
  return venues.find((v) => v.slug === slug);
}

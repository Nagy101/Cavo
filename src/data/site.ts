import type {
  BusinessConfirmationField,
  FutureFeaturesConfig,
  LocalizedString,
  VenueContactLine,
} from "@/types/cavo";

export const SERVICE_RATE = 0.12;
export const VAT_RATE = 0.14;

export const futureFeaturesConfig: FutureFeaturesConfig = {
  virtualTour360: {
    enabled: false,
    providerUrl: null,
    supportedVenues: ["main-restaurant", "boat", "private-yacht", "elite"],
    panoramas: {},
  },
  interactiveSeatingLive: {
    enabled: false,
    liveAvailabilityApiUrl: null,
  },
  eventPackages: {
    enabled: false,
    verifiedPackagesAvailable: false,
  },
  giftExperiences: {
    enabled: false,
    voucherPortalUrl: null,
  },
};

export const businessConfirmationRegistry: Record<
  | "parkingAndValet"
  | "privateYachtCapacityAndRates"
  | "minimumSpendPolicy"
  | "officialEventPackages"
  | "liveReservationApi",
  BusinessConfirmationField<string>
> = {
  parkingAndValet: {
    value: null,
    confirmationStatus: "requires_business_confirmation",
    note: {
      en: "Valet and street parking are available outside Nile City Boat on the Zamalek corniche. Check with our team when you book for the easiest drop-off spot.",
      ar: "في خدمة فاليه وركن على كورنيش الزمالك قدام مركب نايل سيتي. اسأل فريقنا وانت بتحجز عن أسهل مدخل وقت وصولك.",
    },
  },
  privateYachtCapacityAndRates: {
    value: null,
    confirmationStatus: "requires_business_confirmation",
    note: {
      en: "Guest capacity, hourly rates, and cruise routes depend on the yacht. Reach out directly to Yachts by Cavo on +20 128 666 6482.",
      ar: "عدد الضيوف وسعر الساعة وخط السير بيتحددوا حسب اليخت المتاح. تواصل مباشرة مع يخوت كافو على +20 128 666 6482.",
    },
  },
  minimumSpendPolicy: {
    value: null,
    confirmationStatus: "requires_business_confirmation",
    note: {
      en: "If a minimum charge applies on weekends, live-music nights, or at CAVO Elite, our team will let you know before confirming your table.",
      ar: "لو في مينيمم تشارج في الويك إند أو ليالي الحفلات أو في كافو إيليت، فريق الحجوزات بيوضحلك ده قبل تأكيد الطاولة.",
    },
  },
  officialEventPackages: {
    value: null,
    confirmationStatus: "requires_business_confirmation",
    note: {
      en: "Private events and yacht bookings are planned around your group size, food preferences, and setup.",
      ar: "بنرتب أي مناسبة خاصة أو رحلة يخت على حسب عدد ضيوفك واختيارات الأكل والتجهيز اللي عايزه.",
    },
  },
  liveReservationApi: {
    value: null,
    confirmationStatus: "requires_business_confirmation",
    note: {
      en: "Our team on Nile City Boat reviews every request directly and confirms your table on WhatsApp.",
      ar: "فريقنا في مركب نايل سيتي بيراجع طلبك بنفسه ويأكدلك الطاولة على واتساب.",
    },
  },
};

export const siteConfig = {
  brandName: {
    en: "CAVO Island",
    ar: "كافو آيلاند",
  } satisfies LocalizedString,
  shortBrand: "CAVO",
  tagline: {
    en: "Four spots on the Nile, all on Nile City Boat.",
    ar: "أربع قعدات مختلفة على النيل في الزمالك.",
  } satisfies LocalizedString,
  address: {
    en: "Nile City Boat, Zamalek, Cairo",
    ar: "مركب نايل سيتي، الزمالك، القاهرة",
  } satisfies LocalizedString,
  landmarkNote: {
    en: "On Nile City Boat, Zamalek Corniche, Cairo.",
    ar: "على مركب نايل سيتي، كورنيش الزمالك، القاهرة.",
  } satisfies LocalizedString,
  hours: {
    en: "Daily · 8:00 AM – 4:00 AM",
    ar: "يومياً · 8 الصبح – 4 الفجر",
  } satisfies LocalizedString,
  hoursInstagramNote: {
    en: "Open every day from 8:00 AM to 4:00 AM on Nile City Boat, Zamalek.",
    ar: "فاتحين كل يوم من 8 الصبح لحد 4 الفجر على مركب نايل سيتي في الزمالك.",
  } satisfies LocalizedString,
  email: "cavo.island@gmail.com",
  taxNotice: {
    en: "All prices are in EGP and exclude 12% service charge and 14% VAT.",
    ar: "كل الأسعار بالجنيه المصري، غير شاملة 12% خدمة و14% ضريبة.",
  } satisfies LocalizedString,
  taxBadgeShort: {
    en: "+ 12% service & 14% VAT",
    ar: "+ 12% خدمة و14% ضريبة",
  } satisfies LocalizedString,
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Nile+City+Boat+Zamalek+Cairo+Egypt&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Nile+City+Boat+Zamalek+Cairo+Egypt",
  masterQrMenuUrl: {
    en: "https://master-qr.com/en/luxury_menu/01KDX2VH4A9GYTS53YPETQ20M5",
    ar: "https://master-qr.com/ar/luxury_menu/01KDX2VH4A9GYTS53YPETQ20M5",
  },
  socials: {
    instagramMain: "https://www.instagram.com/cavoisland/",
    instagramReviewsHighlight:
      "https://www.instagram.com/stories/highlights/17908453455254555/",
    instagramYachts: "https://www.instagram.com/yachtsbycavo/",
    instagramElite: "https://www.instagram.com/cavoelite/",
    facebook: "https://www.facebook.com/profile.php?id=61567454540007",
    tiktok: "https://www.tiktok.com/@cavoislandeg",
    heylink: "https://heylink.me/CAVO_ISLAND/",
  },
  contactLines: [
    {
      id: "main",
      label: {
        en: "Main Restaurant & Boat",
        ar: "المطعم الرئيسي والمركب",
      },
      phoneDisplay: "+20 128 666 6483",
      telHref: "tel:+201286666483",
      whatsappDigits: "201286666483",
    },
    {
      id: "yacht",
      label: {
        en: "Yachts by Cavo",
        ar: "يخوت كافو",
      },
      phoneDisplay: "+20 128 666 6482",
      telHref: "tel:+201286666482",
      whatsappDigits: "201286666482",
    },
    {
      id: "elite",
      label: {
        en: "CAVO Elite",
        ar: "كافو إيليت",
      },
      phoneDisplay: "+20 121 201 1201",
      telHref: "tel:+201212011201",
      whatsappDigits: "201212011201",
      secondaryPhoneDisplay: "+20 121 202 1202",
      secondaryTelHref: "tel:+201212021202",
    },
  ] satisfies VenueContactLine[],
};

export function buildWhatsAppUrl(digits: string, message: string): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getSiteBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://www.cavo-island.com";
}

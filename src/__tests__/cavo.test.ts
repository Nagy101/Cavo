import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { navCopy } from "@/data/copy";
import { galleryItems } from "@/data/gallery";
import { menuItems } from "@/data/menu";
import { venues } from "@/data/venues";
import {
  detectLocaleFromAcceptLanguage,
  detectLocaleFromNavigatorLanguages,
  getDirection,
  getLocaleSwitchPath,
  isValidLocale,
  localePath,
} from "@/lib/i18n";
import {
  calculateMenuBillEstimate,
  formatBookingWhatsAppMessage,
  formatEventWhatsAppMessage,
  getVenueConcierge,
  prepareBookingSubmission,
  prepareEventInquirySubmission,
} from "@/lib/integrations/concierge";
import {
  bookingSchema,
  getBookingSchema,
  getTodayCairoDateString,
  VENUE_SLUGS,
} from "@/lib/validations/booking";
import {
  eventInquirySchema,
  getEventInquirySchema,
} from "@/lib/validations/events";

describe("CAVO i18n helpers & mobile locale detection", () => {
  it("validates locales and computes LTR/RTL directions", () => {
    expect(isValidLocale("en")).toBe(true);
    expect(isValidLocale("ar")).toBe(true);
    expect(isValidLocale("fr")).toBe(false);
    expect(getDirection("en")).toBe("ltr");
    expect(getDirection("ar")).toBe("rtl");
    expect(localePath("en", "/experiences/boat")).toBe("/en/experiences/boat");
    expect(localePath("ar", "")).toBe("/ar");
  });

  it("detects Arabic and English accurately from Accept-Language headers", () => {
    expect(
      detectLocaleFromAcceptLanguage("ar-EG,ar;q=0.9,en-US;q=0.8,en;q=0.7")
    ).toBe("ar");
    expect(
      detectLocaleFromAcceptLanguage("en-US,en;q=0.9,ar-EG;q=0.8")
    ).toBe("en");
    expect(
      detectLocaleFromAcceptLanguage("fr-FR,fr;q=0.9,ar;q=0.8,en;q=0.5")
    ).toBe("ar");
    expect(detectLocaleFromAcceptLanguage("ar;q=0,en;q=0.8")).toBe("en");
    expect(detectLocaleFromAcceptLanguage(null)).toBe("en");
  });

  it("detects device locale from navigator.languages", () => {
    expect(detectLocaleFromNavigatorLanguages(["ar-EG", "en-US"])).toBe("ar");
    expect(detectLocaleFromNavigatorLanguages(["en-GB", "ar-EG"])).toBe("en");
    expect(detectLocaleFromNavigatorLanguages([], "ar")).toBe("ar");
  });

  it("switches locale paths while preserving subpaths, query params, and hashes", () => {
    expect(getLocaleSwitchPath("/ar", "en")).toBe("/en");
    expect(getLocaleSwitchPath("/en", "ar")).toBe("/ar");
    expect(getLocaleSwitchPath("/ar/book", "en", "?venue=boat")).toBe(
      "/en/book?venue=boat"
    );
    expect(
      getLocaleSwitchPath("/en/experiences/private-yacht", "ar", "", "#gallery")
    ).toBe("/ar/experiences/private-yacht#gallery");
  });
});

describe("CAVO four-venue integrity & routing", () => {
  it("contains all four distinct CAVO venues including boat", () => {
    const slugs = venues.map((v) => v.slug);
    expect(slugs).toEqual(["main-restaurant", "boat", "private-yacht", "elite"]);
  });

  it("routes each venue to its verified concierge phone", () => {
    expect(getVenueConcierge("main-restaurant").whatsappDigits).toBe("201286666483");
    expect(getVenueConcierge("boat").whatsappDigits).toBe("201286666483");
    expect(getVenueConcierge("private-yacht").whatsappDigits).toBe("201286666482");
    expect(getVenueConcierge("elite").whatsappDigits).toBe("201212011201");
  });
});

describe("Booking validation schema", () => {
  const today = getTodayCairoDateString();

  it("accepts boat and all 4 valid venues with future/today date", () => {
    for (const venue of VENUE_SLUGS) {
      const parsed = bookingSchema.safeParse({
        venue,
        date: today,
        time: "20:00",
        guests: 4,
        fullName: "Karim Hassan",
        phone: "+20 100 123 4567",
        email: "",
      });
      expect(parsed.success).toBe(true);
    }
  });

  it("rejects past dates, unknown venues, and short names/phones with localized messages", () => {
    const badEn = bookingSchema.safeParse({
      venue: "unknown-venue",
      date: "2020-01-01",
      time: "20:00",
      guests: 0,
      fullName: "A",
      phone: "123",
    });
    expect(badEn.success).toBe(false);

    const badAr = getBookingSchema("ar").safeParse({
      venue: "boat",
      date: "2020-01-01",
      time: "20:00",
      guests: 2,
      fullName: "أ",
      phone: "123",
    });
    expect(badAr.success).toBe(false);
    if (!badAr.success) {
      expect(badAr.error.flatten().fieldErrors.fullName?.[0]).toContain("اسمك");
      expect(badAr.error.flatten().fieldErrors.phone?.[0]).toContain("موبايل");
    }
  });

  it("formats bilingual WhatsApp messages cleanly without leaking raw English IDs in Arabic", () => {
    const msg = formatBookingWhatsAppMessage(
      {
        venue: "boat",
        date: today,
        time: "19:30",
        guests: 3,
        fullName: "Nour El Din",
        phone: "01001122334",
        occasion: "Birthday / Celebration",
      },
      "CAVO-12345",
      "ar"
    );
    expect(msg).toContain("CAVO-12345");
    expect(msg).toContain("المركب");
    expect(msg).toContain("عيد ميلاد أو احتفال");
    expect(msg).not.toContain("Birthday / Celebration");
  });
});

describe("Private Event inquiry validation", () => {
  const today = getTodayCairoDateString();

  it("requires valid email, future date, and guest count", () => {
    const valid = eventInquirySchema.safeParse({
      fullName: "Salma Tarek",
      phone: "+20 122 444 5555",
      email: "salma@example.com",
      eventType: "Birthday Celebration",
      preferredVenue: "private-yacht",
      preferredDate: today,
      preferredTime: "18:00",
      guestsCount: 20,
      budgetRange: "",
      setupPreferences: ["Floral & Table Styling"],
      additionalRequirements: "Sunset timing preferred",
    });
    expect(valid.success).toBe(true);

    const invalidAr = getEventInquirySchema("ar").safeParse({
      fullName: "س",
      phone: "123",
      email: "not-an-email",
      eventType: "Birthday",
      preferredVenue: "private-yacht",
      preferredDate: "2019-05-10",
      preferredTime: "18:00",
      guestsCount: 1,
      setupPreferences: [],
    });
    expect(invalidAr.success).toBe(false);
    if (!invalidAr.success) {
      expect(invalidAr.error.flatten().fieldErrors.email?.[0]).toContain("بريد");
    }
  });

  it("formats structured event WhatsApp briefs in both English and Arabic", () => {
    const briefEn = formatEventWhatsAppMessage(
      {
        fullName: "Omar Adel",
        phone: "01280001111",
        email: "omar@example.com",
        eventType: "Proposal / Anniversary",
        preferredVenue: "private-yacht",
        preferredDate: today,
        preferredTime: "17:30",
        guestsCount: 6,
        setupPreferences: ["Celebration Cake"],
      },
      "CAVO-EVT-99999",
      "en"
    );
    expect(briefEn).toContain("CAVO-EVT-99999");
    expect(briefEn).toContain("Celebration Cake");

    const briefAr = formatEventWhatsAppMessage(
      {
        fullName: "عمر عادل",
        phone: "01280001111",
        email: "omar@example.com",
        eventType: "Proposal / Anniversary",
        preferredVenue: "private-yacht",
        preferredDate: today,
        preferredTime: "17:30",
        guestsCount: 6,
        setupPreferences: ["Celebration Cake"],
      },
      "CAVO-EVT-99999",
      "ar"
    );
    expect(briefAr).toContain("اليخت الخاص");
    expect(briefAr).toContain("خطوبة أو عيد زواج");
    expect(briefAr).toContain("تورتة احتفال خاصة");
    expect(briefAr).not.toContain("private-yacht");
    expect(briefAr).not.toContain("Celebration Cake");
  });

  it("prepares event & booking WhatsApp links directly for each venue desk without network calls", () => {
    const eliteEvent = prepareEventInquirySubmission(
      {
        fullName: "Nadia Karim",
        phone: "+20 100 555 4444",
        email: "nadia@example.com",
        eventType: "Corporate / VIP Hosting",
        preferredVenue: "elite",
        preferredDate: today,
        preferredTime: "21:00",
        guestsCount: 14,
        setupPreferences: ["Curated Dining Spread"],
      },
      "ar"
    );
    expect(eliteEvent.ok).toBe(true);
    expect(eliteEvent.conciergePhone).toBe("+20 121 201 1201");
    expect(eliteEvent.whatsappUrl).toContain("wa.me/201212011201");

    const mainEvent = prepareEventInquirySubmission(
      {
        fullName: "Youssef Adel",
        phone: "+20 100 555 4444",
        email: "youssef@example.com",
        eventType: "Private Family Feast",
        preferredVenue: "main-restaurant",
        preferredDate: today,
        preferredTime: "15:00",
        guestsCount: 18,
        setupPreferences: [],
      },
      "en"
    );
    expect(mainEvent.conciergePhone).toBe("+20 128 666 6483");
    expect(mainEvent.whatsappUrl).toContain("wa.me/201286666483");

    const yachtBooking = prepareBookingSubmission(
      {
        venue: "private-yacht",
        date: today,
        time: "18:00",
        guests: 10,
        fullName: "Hana Samir",
        phone: "+20 122 333 4444",
      },
      "en"
    );
    expect(yachtBooking.conciergePhone).toBe("+20 128 666 6482");
    expect(yachtBooking.whatsappUrl).toContain("wa.me/201286666482");
  });
});

describe("Centralized menu & tax estimator", () => {
  it("contains valid bilingual items with positive EGP pricing", () => {
    expect(menuItems.length).toBeGreaterThanOrEqual(30);
    for (const item of menuItems) {
      expect(item.priceEgp).toBeGreaterThan(0);
      expect(item.name.en.trim().length).toBeGreaterThan(0);
      expect(item.name.ar.trim().length).toBeGreaterThan(0);
      expect(item.image.startsWith("/media/")).toBe(true);
    }
  });

  it("calculates 12% service and 14% VAT accurately", () => {
    const bill = calculateMenuBillEstimate(1000);
    expect(bill.subtotal).toBe(1000);
    expect(bill.serviceCharge).toBe(120);
    expect(bill.vat).toBe(157); // Math.round(1120 * 0.14)
    expect(bill.estimatedTotal).toBe(1277);
  });
});

describe("Responsive intro & gallery video assets", () => {
  it("provides dedicated mobile and desktop intro videos and posters on disk", () => {
    const requiredPublicAssets = [
      "media/video/cavo-official-intro.mp4",
      "media/video/cavo-official-intro-mobile.mp4",
      "media/video/cavo-official-poster.jpg",
      "media/video/cavo-official-poster-mobile.jpg",
      "media/video/cavo-intro-mobile-s1.webp",
      "media/video/cavo-intro-mobile-s2.webp",
      "media/video/cavo-intro-mobile-s3.webp",
    ];
    for (const relPath of requiredPublicAssets) {
      expect(existsSync(join(process.cwd(), "public", relPath))).toBe(true);
    }

    const officialTour = galleryItems.find((item) => item.id === "twilight-interior");
    expect(officialTour?.mobileSrc).toBe("/media/video/cavo-official-intro-mobile.mp4");
    expect(officialTour?.mobilePoster).toBe("/media/video/cavo-official-poster-mobile.jpg");
    expect(navCopy.en.contact).toBe("Contact");
    expect(navCopy.ar.contact).toBe("تواصل معنا");
  });
});

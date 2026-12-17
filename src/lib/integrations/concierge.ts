import {
  buildWhatsAppUrl,
  SERVICE_RATE,
  siteConfig,
  VAT_RATE,
} from "@/data/site";
import { getVenueBySlug, venues } from "@/data/venues";
import type { Locale } from "@/lib/i18n";
import type { BookingFormValues } from "@/lib/validations/booking";
import type { EventInquiryFormValues } from "@/lib/validations/events";
import type { VenueSlug } from "@/types/cavo";

const OCCASION_AR_MAP: Record<string, string> = {
  "Casual Dining / Coffee": "غداء أو عشاء أو قهوة",
  "Morning Nile Breakfast": "فطار الصباح على النيل",
  "Sunset / Romantic Evening": "أمسية غروب أو عشاء خاص",
  "Birthday / Celebration": "عيد ميلاد أو احتفال",
  "Business Hosting": "لقاء عمل أو استضافة",
};

const EVENT_TYPE_AR_MAP: Record<string, string> = {
  "Birthday Celebration": "حفل عيد ميلاد",
  "Proposal / Anniversary": "خطوبة أو عيد زواج",
  "Corporate / VIP Hosting": "عشاء شركات وكبار الشخصيات",
  "Private Family Feast": "عزومة عائلية خاصة",
};

const SETUP_AR_MAP: Record<string, string> = {
  "Floral & Table Styling": "تنسيق زهور وديكور طاولات",
  "Curated Dining Spread": "سفرة ومأكولات مخصصة للمجموعة",
  "Music / Acoustic Setup": "تجهيز موسيقى وصوتيات",
  "Celebration Cake": "تورتة احتفال خاصة",
};

export interface ConciergeEndpoint {
  whatsappDigits: string;
  phoneDisplay: string;
  venueName: Record<Locale, string>;
}

export function getVenueConcierge(slug: VenueSlug): ConciergeEndpoint {
  const venue = getVenueBySlug(slug) ?? venues[0];
  return {
    whatsappDigits: venue.whatsappDigits,
    phoneDisplay: venue.phoneDisplay,
    venueName: venue.name,
  };
}

export function calculateMenuBillEstimate(subtotal: number): {
  subtotal: number;
  serviceCharge: number;
  vat: number;
  estimatedTotal: number;
} {
  const safeSubtotal = Math.max(0, Math.round(subtotal));
  const serviceCharge = Math.round(safeSubtotal * SERVICE_RATE);
  const vat = Math.round((safeSubtotal + serviceCharge) * VAT_RATE);
  return {
    subtotal: safeSubtotal,
    serviceCharge,
    vat,
    estimatedTotal: safeSubtotal + serviceCharge + vat,
  };
}

export function formatBookingWhatsAppMessage(
  data: BookingFormValues,
  referenceId: string,
  locale: Locale
): string {
  const concierge = getVenueConcierge(data.venue);
  const venue = getVenueBySlug(data.venue);
  const seatingLabel =
    venue?.seatingOptions.find((s) => s.id === data.seatingPreference)?.label[
      locale
    ] ?? data.seatingPreference;

  if (locale === "ar") {
    const occasionAr = data.occasion
      ? OCCASION_AR_MAP[data.occasion] ?? data.occasion
      : "";
    return [
      `أهلاً فريق كافو آيلاند (${concierge.venueName.ar})`,
      `رقم الطلب: ${referenceId}`,
      `الاسم: ${data.fullName}`,
      `الموبايل: ${data.phone}`,
      data.email ? `البريد الإلكتروني: ${data.email}` : "",
      `الوجهة: ${concierge.venueName.ar}`,
      seatingLabel ? `الجلسة المفضلة: ${seatingLabel}` : "",
      `التاريخ والوقت: ${data.date} الساعة ${data.time}`,
      `عدد الأفراد: ${data.guests}`,
      occasionAr ? `المناسبة: ${occasionAr}` : "",
      data.specialRequests ? `ملاحظات: ${data.specialRequests}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    `Hello CAVO Island Team (${concierge.venueName.en})`,
    `Request Ref: ${referenceId}`,
    `Full Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : "",
    `Experience: ${concierge.venueName.en}`,
    seatingLabel ? `Seating Preference: ${seatingLabel}` : "",
    `Date & Time: ${data.date} at ${data.time}`,
    `Guests: ${data.guests}`,
    data.occasion ? `Occasion: ${data.occasion}` : "",
    data.specialRequests ? `Special Requests: ${data.specialRequests}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function formatEventWhatsAppMessage(
  data: EventInquiryFormValues,
  referenceId: string,
  locale: Locale
): string {
  const matchedVenue = getVenueBySlug(data.preferredVenue);

  if (locale === "ar") {
    const eventTypeAr = EVENT_TYPE_AR_MAP[data.eventType] ?? data.eventType;
    const venueAr = matchedVenue?.name.ar ?? data.preferredVenue;
    const setupAr = data.setupPreferences.map((item) => SETUP_AR_MAP[item] ?? item);

    return [
      `طلب حجز مناسبة خاصة — كافو آيلاند`,
      `رقم الطلب: ${referenceId}`,
      `الاسم: ${data.fullName}`,
      `الموبايل: ${data.phone}`,
      `البريد الإلكتروني: ${data.email}`,
      `نوع المناسبة: ${eventTypeAr}`,
      `المكان المفضل: ${venueAr}`,
      `التاريخ والوقت: ${data.preferredDate} الساعة ${data.preferredTime}`,
      `عدد الضيوف: ${data.guestsCount}`,
      data.budgetRange ? `الميزانية التقريبية: ${data.budgetRange}` : "",
      setupAr.length ? `التجهيزات المطلوبة: ${setupAr.join("، ")}` : "",
      data.additionalRequirements
        ? `ملاحظات إضافية: ${data.additionalRequirements}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    `Private Event Inquiry — CAVO Island`,
    `Inquiry Ref: ${referenceId}`,
    `Full Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Event Type: ${data.eventType}`,
    `Preferred Venue: ${matchedVenue?.name.en ?? data.preferredVenue}`,
    `Date & Time: ${data.preferredDate} at ${data.preferredTime}`,
    `Estimated Guests: ${data.guestsCount}`,
    data.budgetRange ? `Budget Range: ${data.budgetRange}` : "",
    data.setupPreferences.length
      ? `Requested Setup: ${data.setupPreferences.join(", ")}`
      : "",
    data.additionalRequirements
      ? `Additional Requirements: ${data.additionalRequirements}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export interface SubmissionResult {
  ok: boolean;
  referenceId: string;
  status: "request_prepared" | "forwarded_to_webhook";
  confirmationRequired: boolean;
  whatsappUrl: string;
  conciergePhone: string;
  message?: string;
}

export function prepareBookingSubmission(
  data: BookingFormValues,
  locale: Locale
): SubmissionResult {
  const referenceId = `CAVO-${Math.floor(10000 + Math.random() * 90000)}`;
  const concierge = getVenueConcierge(data.venue);
  const whatsappUrl = buildVenueBookingWhatsAppUrl(data, referenceId, locale);

  return {
    ok: true,
    referenceId,
    status: "request_prepared",
    confirmationRequired: true,
    whatsappUrl,
    conciergePhone: concierge.phoneDisplay,
  };
}

export function prepareEventInquirySubmission(
  data: EventInquiryFormValues,
  locale: Locale
): SubmissionResult {
  const referenceId = `CAVO-EVT-${Math.floor(10000 + Math.random() * 90000)}`;
  const target = getEventDeskWhatsAppTarget(data.preferredVenue);
  const whatsappUrl = buildEventInquiryWhatsAppUrl(data, referenceId, locale);

  return {
    ok: true,
    referenceId,
    status: "request_prepared",
    confirmationRequired: true,
    whatsappUrl,
    conciergePhone: target.phoneDisplay,
  };
}

export async function submitBookingRequest(
  data: BookingFormValues,
  locale: Locale
): Promise<SubmissionResult> {
  return prepareBookingSubmission(data, locale);
}

export async function submitEventInquiry(
  data: EventInquiryFormValues,
  locale: Locale
): Promise<SubmissionResult> {
  return prepareEventInquirySubmission(data, locale);
}

export function getEventDeskWhatsAppTarget(preferredVenue: string): {
  whatsappDigits: string;
  phoneDisplay: string;
} {
  if (preferredVenue === "elite") {
    return {
      whatsappDigits: siteConfig.contactLines[2].whatsappDigits,
      phoneDisplay: siteConfig.contactLines[2].phoneDisplay,
    };
  }
  if (preferredVenue === "main-restaurant" || preferredVenue === "boat") {
    return {
      whatsappDigits: siteConfig.contactLines[0].whatsappDigits,
      phoneDisplay: siteConfig.contactLines[0].phoneDisplay,
    };
  }
  return {
    whatsappDigits: siteConfig.contactLines[1].whatsappDigits,
    phoneDisplay: siteConfig.contactLines[1].phoneDisplay,
  };
}

export function buildVenueBookingWhatsAppUrl(
  data: BookingFormValues,
  referenceId: string,
  locale: Locale
): string {
  const concierge = getVenueConcierge(data.venue);
  const text = formatBookingWhatsAppMessage(data, referenceId, locale);
  return buildWhatsAppUrl(concierge.whatsappDigits, text);
}

export function buildEventInquiryWhatsAppUrl(
  data: EventInquiryFormValues,
  referenceId: string,
  locale: Locale
): string {
  const target = getEventDeskWhatsAppTarget(data.preferredVenue);
  const text = formatEventWhatsAppMessage(data, referenceId, locale);
  return buildWhatsAppUrl(target.whatsappDigits, text);
}

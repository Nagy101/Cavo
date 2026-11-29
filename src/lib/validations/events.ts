import { z } from "zod";
import type { Locale } from "@/lib/i18n";
import { isFutureOrTodayDate } from "@/lib/validations/booking";

export function getEventInquirySchema(locale: Locale = "en") {
  const isAr = locale === "ar";

  return z.object({
    fullName: z
      .string()
      .trim()
      .min(2, isAr ? "من فضلك اكتب اسمك بالكامل" : "Please enter your full name")
      .max(100),
    phone: z
      .string()
      .trim()
      .regex(
        /^[+\d\s()-]{8,20}$/,
        isAr ? "من فضلك أدخل رقم موبايل صحيح" : "Please enter a valid mobile number"
      ),
    email: z
      .string()
      .trim()
      .email(
        isAr
          ? "من فضلك أدخل بريداً إلكترونياً صحيحاً"
          : "Please enter a valid email address"
      ),
    eventType: z
      .string()
      .trim()
      .min(2, isAr ? "اختر نوع المناسبة" : "Select an event type"),
    preferredVenue: z
      .string()
      .trim()
      .min(2, isAr ? "اختر المكان المفضل" : "Select a preferred venue"),
    preferredDate: z
      .string()
      .regex(
        /^\d{4}-\d{2}-\d{2}$/,
        isAr ? "من فضلك اختر التاريخ المفضل" : "Please select a preferred date"
      )
      .refine(
        isFutureOrTodayDate,
        isAr ? "لا يمكن اختيار تاريخ سابق" : "Event date cannot be in the past"
      ),
    preferredTime: z
      .string()
      .regex(
        /^\d{2}:\d{2}$/,
        isAr ? "من فضلك اختر الوقت المفضل" : "Please select a preferred time"
      ),
    guestsCount: z
      .number({
        error: isAr ? "أدخل عدد الضيوف المتوقع" : "Enter estimated guest count",
      })
      .int()
      .min(2, isAr ? "الحد الأدنى ضيفان" : "Minimum 2 guests")
      .max(300, isAr ? "الحد الأقصى 300 ضيف في الطلب" : "Maximum 300 guests per inquiry"),
    budgetRange: z.string().trim().max(120).optional().or(z.literal("")),
    setupPreferences: z.array(z.string()),
    additionalRequirements: z.string().trim().max(1000).optional().or(z.literal("")),
  });
}

export const eventInquirySchema = getEventInquirySchema("en");

export type EventInquiryFormValues = z.infer<typeof eventInquirySchema>;

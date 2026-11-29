import { z } from "zod";
import type { Locale } from "@/lib/i18n";

export const VENUE_SLUGS = [
  "main-restaurant",
  "boat",
  "private-yacht",
  "elite",
] as const;

export function getTodayCairoDateString(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" });
}

export function isFutureOrTodayDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  return dateStr >= getTodayCairoDateString();
}

export function getBookingSchema(locale: Locale = "en") {
  const isAr = locale === "ar";

  return z.object({
    venue: z.enum(VENUE_SLUGS),
    date: z
      .string()
      .regex(
        /^\d{4}-\d{2}-\d{2}$/,
        isAr ? "من فضلك اختر تاريخاً صحيحاً" : "Please choose a valid date"
      )
      .refine(
        isFutureOrTodayDate,
        isAr ? "لا يمكن اختيار تاريخ سابق" : "Date cannot be in the past"
      ),
    time: z
      .string()
      .regex(
        /^\d{2}:\d{2}$/,
        isAr ? "من فضلك اختر وقت الزيارة" : "Please choose a preferred time"
      ),
    guests: z
      .number({
        error: isAr ? "من فضلك أدخل عدد الأفراد" : "Enter a valid guest count",
      })
      .int()
      .min(1, isAr ? "الحد الأدنى فرد واحد" : "Minimum 1 guest")
      .max(
        150,
        isAr
          ? "للمجموعات فوق 150 فرداً يُرجى استخدام صفحة المناسبات الخاصة"
          : "For 150+ guests, please use the Private Events planner"
      ),
    fullName: z
      .string()
      .trim()
      .min(2, isAr ? "من فضلك اكتب اسمك بالكامل" : "Please enter your full name")
      .max(100, isAr ? "الاسم طويل جداً" : "Name is too long"),
    phone: z
      .string()
      .trim()
      .regex(
        /^[+\d\s()-]{8,20}$/,
        isAr
          ? "من فضلك أدخل رقم موبايل صحيح (مثال: 010XXXXXXXX)"
          : "Please enter a valid mobile number (e.g. +20 1XX XXX XXXX)"
      ),
    email: z
      .string()
      .trim()
      .email(
        isAr
          ? "من فضلك أدخل بريداً إلكترونياً صحيحاً"
          : "Please enter a valid email address"
      )
      .optional()
      .or(z.literal("")),
    occasion: z.string().trim().max(80).optional(),
    seatingPreference: z.string().trim().max(80).optional(),
    specialRequests: z.string().trim().max(600).optional(),
  });
}

export const bookingSchema = getBookingSchema("en");

export type BookingFormValues = z.infer<typeof bookingSchema>;

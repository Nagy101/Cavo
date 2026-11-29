"use client";

import { Globe } from "lucide-react";
import { LocaleSwitchButton } from "@/components/LocaleSwitchButton";
import type { Locale } from "@/lib/i18n";

export function FooterLocaleSwitch({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  return (
    <LocaleSwitchButton
      locale={locale}
      ariaLabel={
        locale === "ar" ? "Switch website language to English" : "التبديل إلى اللغة العربية"
      }
      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cavo-border)] bg-[#f6f3ee] px-4 py-1.5 text-xs font-semibold text-[var(--cavo-gold-deep)] transition hover:border-[var(--cavo-gold)]"
    >
      <Globe className="h-3.5 w-3.5 text-[var(--cavo-gold)]" />
      <span>{label}</span>
    </LocaleSwitchButton>
  );
}

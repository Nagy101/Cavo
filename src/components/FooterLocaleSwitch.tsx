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
        locale === "ar"
          ? "Switch website language to English"
          : "التبديل إلى اللغة العربية"
      }
      className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-white/80 transition hover:border-[#dfbe8d]/50 hover:text-white"
    >
      {label}
    </LocaleSwitchButton>
  );
}

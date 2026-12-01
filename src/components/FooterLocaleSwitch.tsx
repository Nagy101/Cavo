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
      className="inline-flex items-center rounded-full border border-[#151920]/20 px-3.5 py-1 text-[11px] font-semibold text-[#151920] transition hover:border-[#6B4E34] hover:text-[#6B4E34]"
    >
      {label}
    </LocaleSwitchButton>
  );
}

import type { Locale } from "@/lib/i18n";

interface BrandMarkProps {
  locale: Locale;
  tone?: "light" | "dark";
  showSubtitle?: boolean;
  compact?: boolean;
}

export function BrandMark({
  locale,
  tone = "dark",
  showSubtitle = true,
  compact = false,
}: BrandMarkProps) {
  const isLight = tone === "light";
  const mainColor = isLight ? "text-[#F5F1E8]" : "text-[#151920]";
  const subColor = isLight ? "text-[#C7A480]" : "text-[#6B4E34]";

  return (
    <span
      translate="no"
      className="notranslate group inline-flex items-center gap-3 select-none"
      dir="ltr"
    >
      <span
        className={`relative flex items-center justify-center rounded-sm border transition-all duration-500 ${
          isLight
            ? "border-[#C7A480]/45 bg-[#151920]/65 group-hover:border-[#C7A480]"
            : "border-[#6B4E34]/35 bg-[#EDE6DA] group-hover:border-[#6B4E34]"
        } ${compact ? "h-9 w-9" : "h-11 w-11"}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5 transition-transform duration-500 group-hover:scale-105"
          fill="none"
        >
          <path
            d="M22.2 8.8C20.3 7.1 17.8 6.2 15 6.2C9.3 6.2 5.2 10.5 5.2 16C5.2 21.5 9.3 25.8 15 25.8C17.9 25.8 20.4 24.7 22.3 22.9"
            stroke={isLight ? "#F5F1E8" : "#151920"}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M20.8 11.4C19.3 10.1 17.3 9.3 15.1 9.3C11.1 9.3 8.3 12.1 8.3 16C8.3 19.9 11.1 22.7 15.1 22.7C17.3 22.7 19.3 21.9 20.8 20.5"
            stroke={isLight ? "#C7A480" : "#6B4E34"}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path
            d="M19.4 13.8C18.3 12.8 16.9 12.3 15.3 12.3C13 12.3 11.3 13.8 11.3 16C11.3 18.2 13 19.7 15.3 19.7C16.9 19.7 18.3 19.1 19.4 18.1"
            stroke={isLight ? "#9E7E5D" : "#9E7E5D"}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle
            cx="24.5"
            cy="16"
            r="1.5"
            fill={isLight ? "#C7A480" : "#6B4E34"}
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-medium tracking-[0.28em] transition-colors duration-300 ${
            isLight
              ? "group-hover:text-[#C7A480]"
              : "group-hover:text-[#6B4E34]"
          } ${compact ? "text-xl" : "text-2xl"} ${mainColor}`}
        >
          CAVO
        </span>
        {showSubtitle && (
          <span
            aria-hidden="true"
            className={`mt-1 text-[8.5px] font-semibold uppercase tracking-[0.34em] ${subColor}`}
          >
            {locale === "ar" ? "ISLAND · ZAMALEK" : "ISLAND · CAIRO"}
          </span>
        )}
      </span>
    </span>
  );
}

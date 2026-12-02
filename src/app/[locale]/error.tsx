"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams();
  const isAr = params?.locale === "ar";
  const homeHref = isAr ? "/ar" : "/en";
  const btnTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.18em]";

  return (
    <div className="cavo-wave-light flex min-h-[78vh] flex-col items-center justify-center px-6 pt-24 text-center text-[#151920]">
      <div className="max-w-lg border border-[#151920]/12 bg-[#EFE9DE] px-8 py-12 shadow-[0_24px_60px_-36px_rgba(21,25,32,0.2)] sm:px-12">
        <p
          className={`font-mono text-[11px] font-bold text-[#6B4E34] ${
            isAr ? "tracking-normal" : "uppercase tracking-[0.28em]"
          }`}
        >
          {isAr ? "كافو آيلاند · الزمالك" : "CAVO ISLAND · ZAMALEK"}
        </p>
        <h1 className="font-display mt-3 text-4xl font-normal italic text-[#151920] sm:text-5xl">
          {isAr ? "حدث خطأ غير متوقع." : "Something went wrong."}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5A616D]">
          {isAr
            ? "نعتذر عن هذا الخلل المؤقت. يمكنك إعادة المحاولة أو العودة للصفحة الرئيسية."
            : "We apologize for the interruption. Please try reloading or return to the homepage."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className={`cavo-btn-bronze h-11 rounded-full px-7 text-[11px] font-bold ${btnTrack}`}
          >
            {isAr ? "إعادة المحاولة" : "Try Again"}
          </button>
          <Link
            href={homeHref}
            className={`cavo-btn-ink-outline inline-flex h-11 items-center rounded-full px-6 text-[11px] font-bold ${btnTrack}`}
          >
            {isAr ? "العودة للرئيسية" : "Back Home"}
          </Link>
        </div>
      </div>
    </div>
  );
}

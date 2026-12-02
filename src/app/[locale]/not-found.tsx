import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function LocaleNotFound() {
  return (
    <div className="cavo-wave-light flex min-h-[78vh] flex-col items-center justify-center px-6 pt-24 text-center text-[#151920]">
      <div className="max-w-lg border border-[#151920]/12 bg-[#EFE9DE] px-8 py-12 shadow-[0_24px_60px_-36px_rgba(21,25,32,0.2)] sm:px-12">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
          404 · CAVO ISLAND
        </p>
        <h1 className="font-display mt-3 text-5xl font-normal italic text-[#151920]">
          Page Not Found.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5A616D]">
          The page you are looking for has moved or no longer exists.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/en"
            className="cavo-btn-bronze inline-flex h-11 items-center gap-2 rounded-full px-7 text-[11px] font-bold uppercase tracking-[0.18em]"
          >
            <span>Return Home</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/ar"
            className="cavo-btn-ink-outline inline-flex h-11 items-center rounded-full px-6 text-xs font-bold"
          >
            الصفحة الرئيسية بالعربية
          </Link>
        </div>
      </div>
    </div>
  );
}

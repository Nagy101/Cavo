"use client";

import Link from "next/link";

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0e0b09] px-6 text-center text-[#f5efe6]">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#dfbe8d]">
        CAVO ISLAND
      </p>
      <h1 className="font-display mt-3 text-4xl italic text-white">
        Something went wrong.
      </h1>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="cavo-btn-primary h-11 rounded-full px-7 text-xs font-extrabold uppercase tracking-[0.18em]"
        >
          Try Again
        </button>
        <Link
          href="/en"
          className="cavo-btn-ghost inline-flex h-11 items-center rounded-full px-6 text-xs font-bold uppercase tracking-[0.16em]"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}

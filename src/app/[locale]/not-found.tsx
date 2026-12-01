import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0e0b09] px-6 text-center text-[#f5efe6]">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#dfbe8d]">
        404 · CAVO ISLAND
      </p>
      <h1 className="font-display mt-3 text-5xl italic text-white">
        Page Not Found.
      </h1>
      <p className="mt-3 max-w-md text-sm text-white/60">
        The page you are looking for has moved or no longer exists.
      </p>
      <Link
        href="/en"
        className="cavo-btn-primary mt-8 inline-flex h-11 items-center rounded-full px-7 text-xs font-extrabold uppercase tracking-[0.18em]"
      >
        Return Home
      </Link>
    </div>
  );
}

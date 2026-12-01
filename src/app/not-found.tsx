import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#0e0b09] px-6 text-center text-[#f5efe6]">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#dfbe8d]">
          404 · CAVO ISLAND
        </p>
        <h1 className="mt-3 font-serif text-5xl italic text-white">
          Page Not Found.
        </h1>
        <Link
          href="/en"
          className="mt-8 inline-flex h-11 items-center rounded-full bg-[#dfbe8d] px-7 text-xs font-extrabold uppercase tracking-[0.18em] text-[#140e0a]"
        >
          Return to CAVO
        </Link>
      </body>
    </html>
  );
}

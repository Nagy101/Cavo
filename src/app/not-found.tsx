import Link from "next/link";
import "./globals.css";

export default function RootNotFound() {
  return (
    <html lang="en" dir="ltr" translate="no" className="notranslate">
      <head>
        <meta name="google" content="notranslate" />
        <title>404 | CAVO Island</title>
      </head>
      <body className="bg-[var(--cavo-pearl)] text-[var(--cavo-ink)] antialiased">
        <main className="flex min-h-screen items-center justify-center px-4 py-16 text-center">
          <div className="max-w-lg rounded-[28px] border border-[var(--cavo-gold)]/45 bg-[#f8f6f2] p-8 shadow-xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--cavo-gold-deep)]">
              404 · CAVO ISLAND
            </p>
            <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">
              Page not found
            </h1>
            <p className="mt-2 text-sm text-[var(--cavo-smoke)]" dir="rtl">
              الصفحة غير موجودة. يمكنك العودة إلى الصفحة الرئيسية.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/en"
                className="cavo-btn-gold rounded-full px-6 py-2.5 text-xs font-semibold"
              >
                English Home
              </Link>
              <Link
                href="/ar"
                className="cavo-btn-pearl rounded-full px-6 py-2.5 text-xs font-semibold"
              >
                الصفحة الرئيسية
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}

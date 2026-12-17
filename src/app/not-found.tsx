import Link from "next/link";
import "./globals.css";

export default function RootNotFound() {
  return (
    <html
      lang="en"
      dir="ltr"
      translate="no"
      style={{ colorScheme: "only light" }}
      className="light notranslate"
    >
      <head>
        <meta name="google" content="notranslate" />
        <meta name="color-scheme" content="only light" />
        <meta name="supported-color-schemes" content="only light" />
        <meta name="theme-color" content="#F5F1E8" />
        <meta name="darkreader-lock" />
      </head>
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#F5F1E8] px-6 text-center text-[#151920]">
        <div className="max-w-lg border border-[#151920]/12 bg-[#EFE9DE] px-8 py-12 sm:px-12">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
            404 · CAVO ISLAND
          </p>
          <h1 className="mt-3 font-serif text-5xl italic text-[#151920]">
            Page Not Found.
          </h1>
          <p className="mt-3 text-sm text-[#5A616D]">
            The page you are looking for has moved or no longer exists.
          </p>
          <Link
            href="/en"
            className="mt-8 inline-flex h-11 items-center rounded-full bg-[#6B4E34] px-7 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5F1E8]"
          >
            Return to CAVO
          </Link>
        </div>
      </body>
    </html>
  );
}

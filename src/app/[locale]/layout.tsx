import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Anton,
  Cairo,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { notFound } from "next/navigation";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { CavoWelcomeIntro } from "@/components/CavoWelcomeIntro";
import { Footer } from "@/components/Footer";
import { LocaleDocumentSync } from "@/components/LocaleDocumentSync";
import { EditorialCursor } from "@/components/motion/EditorialCursor";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { ReservationOverlay } from "@/components/ReservationOverlay";
import { getSiteBaseUrl, siteConfig } from "@/data/site";
import { getDirection, isValidLocale, locales, type Locale } from "@/lib/i18n";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const dynamic = "force-static";
export const dynamicParams = false;

export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F1E8" },
    { media: "(prefers-color-scheme: dark)", color: "#F5F1E8" },
  ],
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const metaCopy: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "CAVO Island | Four Nile Venues in Zamalek, Cairo",
    description:
      "Four Nile venues aboard Nile City Boat, Zamalek: Main Restaurant, The Boat, Yachts by Cavo, and CAVO Elite. Open daily 8:00 AM – 4:00 AM.",
  },
  ar: {
    title: "كافو آيلاند | أربع تجارب على النيل في الزمالك",
    description:
      "أربع تجارب على مركب نايل سيتي بالزمالك: المطعم الرئيسي، المركب المفتوح، اليخت الخاص، وكافو إيليت. يومياً من 8 صباحاً حتى 4 فجراً.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const copy = metaCopy[locale];

  return {
    metadataBase: new URL(getSiteBaseUrl()),
    title: {
      default: copy.title,
      template: locale === "ar" ? "%s | كافو آيلاند" : "%s | CAVO Island",
    },
    description: copy.description,
    other: { google: "notranslate" },
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ar: "/ar" },
    },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      title: copy.title,
      description: copy.description,
      siteName: locale === "ar" ? "كافو آيلاند" : "CAVO Island",
      images: [
        {
          url: "/media/real/nile-panorama-hd.jpg",
          width: 1600,
          height: 900,
          alt: "CAVO Island — Nile City Boat, Zamalek, Cairo",
        },
      ],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dir = getDirection(locale);
  const baseUrl = getSiteBaseUrl();

  const fontVars = [
    cormorant.variable,
    anton.variable,
    jakarta.variable,
    amiri.variable,
    cairo.variable,
  ].join(" ");

  const structuredGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "CAVO Island",
        url: baseUrl,
        logo: `${baseUrl}/media/brand/cavo-logo.png`,
        email: siteConfig.email,
        sameAs: [
          siteConfig.socials.instagramMain,
          siteConfig.socials.instagramYachts,
          siteConfig.socials.instagramElite,
          siteConfig.socials.facebook,
          siteConfig.socials.tiktok,
        ],
      },
      {
        "@type": "Restaurant",
        "@id": `${baseUrl}/#restaurant`,
        name: "CAVO Island",
        parentOrganization: { "@id": `${baseUrl}/#organization` },
        url: `${baseUrl}/${locale}`,
        image: `${baseUrl}/media/real/nile-panorama-hd.jpg`,
        telephone: "+201286666483",
        email: siteConfig.email,
        servesCuisine: ["Egyptian", "Mediterranean", "International", "Grill"],
        hasMenu: `${baseUrl}/${locale}/menu`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Nile City Boat, Zamalek Corniche",
          addressLocality: "Cairo",
          addressCountry: "EG",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Saturday",
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "08:00",
            closes: "04:00",
          },
        ],
      },
    ],
  };

  return (
    <html
      lang={locale}
      dir={dir}
      translate="no"
      style={{ colorScheme: "only light" }}
      className={`${fontVars} light notranslate`}
      suppressHydrationWarning
    >
      <head>
        <meta name="google" content="notranslate" />
        <meta name="supported-color-schemes" content="only light" />
        <meta name="darkreader-lock" />
      </head>
      <body
        suppressHydrationWarning
        className={`bg-[#F5F1E8] text-[#151920] antialiased selection:bg-[#6B4E34]/20 selection:text-[#151920] ${
          locale === "ar" ? "font-ar" : "font-en"
        }`}
      >
        <SmoothScrollProvider>
          <div className="relative min-h-screen">
            <div
              aria-hidden="true"
              className="cavo-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.024]"
            />
            <AnalyticsScripts />
            <LocaleDocumentSync locale={locale} dir={dir} />
            <EditorialCursor locale={locale} />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredGraph) }}
            />
            <a href="#main-content" className="cavo-skip-link">
              {locale === "ar" ? "الانتقال إلى المحتوى" : "Skip to content"}
            </a>
            <Navbar locale={locale} />
            <ReservationOverlay locale={locale} />
            <CavoWelcomeIntro locale={locale} />
            <main id="main-content">{children}</main>
            <Footer locale={locale} />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

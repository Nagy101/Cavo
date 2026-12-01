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
import { Navbar } from "@/components/Navbar";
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
  themeColor: "#0e0b09",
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
          url: "/media/brand/og-cavo-island.jpg",
          width: 1200,
          height: 630,
          alt: "CAVO Island — Nile City Boat, Zamalek, Cairo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: ["/media/brand/og-cavo-island.jpg"],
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
        image: `${baseUrl}/media/brand/og-cavo-island.jpg`,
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
      className={`${fontVars} notranslate dark`}
      suppressHydrationWarning
    >
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body
        className={`bg-[#0e0b09] text-[#f5efe6] antialiased selection:bg-[#dfbe8d]/30 selection:text-white ${
          locale === "ar" ? "font-ar" : "font-en"
        }`}
      >
        <div className="min-h-screen">
          <AnalyticsScripts />
          <LocaleDocumentSync locale={locale} dir={dir} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredGraph) }}
          />
          <a href="#main-content" className="cavo-skip-link">
            {locale === "ar" ? "الانتقال إلى المحتوى" : "Skip to content"}
          </a>
          <Navbar locale={locale} />
          <CavoWelcomeIntro locale={locale} />
          <main id="main-content">{children}</main>
          <Footer locale={locale} />
        </div>
      </body>
    </html>
  );
}

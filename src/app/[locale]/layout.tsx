import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Cairo,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { notFound } from "next/navigation";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { CavoWelcomeIntro } from "@/components/CavoWelcomeIntro";
import { FloatingReserveButton } from "@/components/FloatingReserveButton";
import { Footer } from "@/components/Footer";
import { LocaleDocumentSync } from "@/components/LocaleDocumentSync";
import { Navbar } from "@/components/Navbar";
import { PageMotion } from "@/components/PageMotion";
import { getSiteBaseUrl, siteConfig } from "@/data/site";
import { getDirection, isValidLocale, locales, type Locale } from "@/lib/i18n";
import { WELCOME_PHOTO, WELCOME_SEEN_KEY } from "@/lib/intro";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#1c150f" },
  ],
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const metaCopy: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "CAVO Island | Cairo, From a Different Point of View",
    description:
      "Four Nile venues aboard Nile City Boat, Zamalek: Main Restaurant, Boat, Private Yacht (Yachts by Cavo), and CAVO Elite. Daily 8 AM – 4 AM.",
  },
  ar: {
    title: "كافو آيلاند | مطعم ولاونج ويخوت على النيل في الزمالك",
    description:
      "أربع تجارب على مركب نايل سيتي بالزمالك: المطعم الرئيسي، المركب المفتوح، اليخت الخاص، وكافو إيليت. نستقبلكم يومياً من 8 صباحاً حتى 4 فجراً.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const copy = metaCopy[locale];

  return {
    metadataBase: new URL(getSiteBaseUrl()),
    title: {
      default: copy.title,
      template: locale === "ar" ? "%s | كافو آيلاند" : "%s | CAVO Island",
    },
    description: copy.description,
    other: {
      google: "notranslate",
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ar: "/ar",
      },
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
          alt:
            locale === "ar"
              ? "كافو آيلاند — مركب نايل سيتي، الزمالك، القاهرة"
              : "CAVO Island — Nile City Boat, Zamalek, Cairo",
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

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);
  const baseUrl = getSiteBaseUrl();

  const fontVars = [
    cormorant.variable,
    jakarta.variable,
    amiri.variable,
    cairo.variable,
  ].join(" ");

  const introBootScript = `(function(){try{var p=location.pathname.replace(/\\/+$/,"");if((p==="/ar"||p==="/en")&&!sessionStorage.getItem(${JSON.stringify(WELCOME_SEEN_KEY)})){document.documentElement.dataset.cavoIntro="pending";setTimeout(function(){if(document.documentElement.dataset.cavoIntro==="pending"){delete document.documentElement.dataset.cavoIntro;}},2600);}}catch(e){}})();`;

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
      className={`${fontVars} notranslate`}
      suppressHydrationWarning
    >
      <head>
        <meta name="google" content="notranslate" />
        <link
          rel="preload"
          as="image"
          href={WELCOME_PHOTO}
          fetchPriority="high"
        />
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body
        className={`bg-[var(--cavo-pearl)] text-[var(--cavo-ink)] antialiased ${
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
          <CavoWelcomeIntro locale={locale} />
          <Navbar locale={locale} />
          <a href="#main-content" className="cavo-skip-link">
            {locale === "ar" ? "الانتقال إلى المحتوى" : "Skip to content"}
          </a>
          <main id="main-content">
            <PageMotion>{children}</PageMotion>
          </main>
          <Footer locale={locale} />
          <FloatingReserveButton locale={locale} />
        </div>
      </body>
    </html>
  );
}

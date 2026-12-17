import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MenuExplorer } from "@/components/MenuExplorer";
import { menuCategories, menuItems } from "@/data/menu";
import { getSiteBaseUrl } from "@/data/site";
import { isValidLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title:
      locale === "ar"
        ? "المنيو والأسعار"
        : "Menu & Prices",
    description:
      locale === "ar"
        ? "شوف منيو كافو آيلاند بالأسعار بالجنيه المصري، الأكثر طلباً، واحسب فاتورتك بالخدمة والضريبة قبل ما تيجي."
        : "Browse CAVO Island's food, coffee, and drinks menu with EGP prices and a quick bill calculator.",
    alternates: {
      canonical: `/${locale}/menu`,
      languages: {
        en: "/en/menu",
        ar: "/ar/menu",
      },
    },
  };
}

export default async function MenuPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isAr = locale === "ar";
  const baseUrl = getSiteBaseUrl();

  const menuJsonLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: isAr ? "منيو كافو آيلاند" : "CAVO Island Menu",
    url: `${baseUrl}/${locale}/menu`,
    inLanguage: locale,
    hasMenuSection: menuCategories.map((cat) => ({
      "@type": "MenuSection",
      name: cat.label[locale],
      hasMenuItem: menuItems
        .filter((item) => item.category === cat.id)
        .map((item) => ({
          "@type": "MenuItem",
          name: item.name[locale],
          description: item.description[locale],
          offers: {
            "@type": "Offer",
            price: item.priceEgp,
            priceCurrency: "EGP",
          },
        })),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
      />
      <MenuExplorer locale={locale} />
    </>
  );
}

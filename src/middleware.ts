import { NextResponse, type NextRequest } from "next/server";
import {
  AUTO_LOCALE_COOKIE_NAME,
  LOCALE_COOKIE_NAME,
  detectLocaleFromAcceptLanguage,
  isValidLocale,
  type Locale,
} from "@/lib/i18n";

const PUBLIC_FILE_RE = /\.[^/]+$/;

const UNPREFIXED_LEGACY_MAP: Record<string, string> = {
  "/": "",
  "/yacht": "/experiences/private-yacht",
  "/visit": "/contact",
};

function resolveTargetLocale(request: NextRequest): {
  locale: Locale;
  isAuto: boolean;
} {
  const manualCookie = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  if (isValidLocale(manualCookie)) {
    return { locale: manualCookie, isAuto: false };
  }

  const detected = detectLocaleFromAcceptLanguage(
    request.headers.get("accept-language")
  );
  return { locale: detected, isAuto: true };
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Skip internal Next.js routes, API routes, metadata endpoints, and static assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/media") ||
    PUBLIC_FILE_RE.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Already locale-prefixed (/en or /ar)
  const localeMatch = pathname.match(/^\/(en|ar)(\/.*)?$/);
  if (localeMatch) {
    const routeLocale = localeMatch[1] as Locale;
    const rest = localeMatch[2] || "";

    // Legacy /:locale/visit -> /:locale/contact
    if (rest === "/visit" || rest === "/visit/") {
      const targetUrl = new URL(`/${routeLocale}/contact${search}`, request.url);
      return NextResponse.redirect(targetUrl, 308);
    }

    const response = NextResponse.next();
    response.headers.set("Content-Language", routeLocale);
    return response;
  }

  // Unprefixed path (/, /menu, /book, /experiences, /yacht, /visit, etc.)
  const { locale, isAuto } = resolveTargetLocale(request);
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const mappedSubPath =
    normalizedPath in UNPREFIXED_LEGACY_MAP
      ? UNPREFIXED_LEGACY_MAP[normalizedPath]
      : normalizedPath;

  const destination = `/${locale}${mappedSubPath}${search}`;
  const response = NextResponse.redirect(new URL(destination, request.url), 307);

  // Never let mobile browsers or CDNs cache a locale-dependent redirect
  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set(
    "Cache-Control",
    "private, no-cache, no-store, max-age=0, must-revalidate"
  );

  if (isAuto) {
    response.cookies.set(AUTO_LOCALE_COOKIE_NAME, locale, {
      path: "/",
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api|media|favicon\\.ico|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|icon\\.svg|apple-icon\\.png).*)",
  ],
};

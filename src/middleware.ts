import { NextResponse, type NextRequest } from "next/server";
import {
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

function resolveTargetLocale(request: NextRequest): Locale {
  const manualCookie = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  if (isValidLocale(manualCookie)) {
    return manualCookie;
  }
  return detectLocaleFromAcceptLanguage(request.headers.get("accept-language"));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/media") ||
    PUBLIC_FILE_RE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const localeMatch = pathname.match(/^\/(en|ar)(\/.*)?$/);
  if (localeMatch) {
    const routeLocale = localeMatch[1] as Locale;
    const rest = localeMatch[2] || "";

    if (rest === "/visit" || rest === "/visit/") {
      const targetUrl = request.nextUrl.clone();
      targetUrl.pathname = `/${routeLocale}/contact`;
      return NextResponse.redirect(targetUrl, 308);
    }

    const response = NextResponse.next();
    response.headers.set("Content-Language", routeLocale);
    return response;
  }

  const locale = resolveTargetLocale(request);
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const mappedSubPath =
    normalizedPath in UNPREFIXED_LEGACY_MAP
      ? UNPREFIXED_LEGACY_MAP[normalizedPath]
      : normalizedPath;

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = `/${locale}${mappedSubPath}`;
  const response = NextResponse.redirect(redirectUrl, 307);

  response.headers.set("Vary", "Cookie, Accept-Language");
  response.headers.set(
    "Cache-Control",
    "private, no-cache, no-store, max-age=0, must-revalidate"
  );

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api|media|favicon\\.ico|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|icon\\.svg|apple-icon\\.png).*)",
  ],
};

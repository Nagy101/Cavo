export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const LOCALE_COOKIE_NAME = "cavo_locale";
export const AUTO_LOCALE_COOKIE_NAME = "cavo_locale_auto";
export const DEVICE_LOCALE_STORAGE_KEY = "cavo_device_locale_v1";

const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

export function isValidLocale(value: string | null | undefined): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function localePath(locale: Locale, path = ""): string {
  const normalized = path.replace(/^\/+/, "");
  return normalized ? `/${locale}/${normalized}` : `/${locale}`;
}

export function stripLocalePrefix(pathname: string): string {
  if (!pathname) return "";
  const stripped = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  return stripped === "/" ? "" : stripped;
}

export function getLocaleSwitchPath(
  pathname: string,
  targetLocale: Locale,
  search = "",
  hash = ""
): string {
  const subPath = stripLocalePrefix(pathname);
  return `/${targetLocale}${subPath}${search}${hash}`;
}

function matchPrimaryLanguage(tag: string | null | undefined): Locale | null {
  if (!tag) return null;
  const primary = tag.trim().toLowerCase().split(/[-_]/)[0];
  if (primary === "ar") return "ar";
  if (primary === "en") return "en";
  return null;
}

/**
 * Parses an HTTP Accept-Language header (respecting q-weights) and returns
 * the best supported locale ("ar" or "en"), defaulting to "en".
 */
export function detectLocaleFromAcceptLanguage(
  acceptLanguage: string | null | undefined
): Locale {
  if (!acceptLanguage) return defaultLocale;

  const candidates = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [rawTag, ...params] = part.trim().split(";");
      let quality = 1;
      for (const param of params) {
        const trimmed = param.trim().toLowerCase();
        if (trimmed.startsWith("q=")) {
          const parsed = Number(trimmed.slice(2));
          quality = Number.isFinite(parsed) ? parsed : 0;
        }
      }
      return { tag: rawTag.trim(), quality, index };
    })
    .filter((entry) => entry.tag.length > 0 && entry.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  for (const candidate of candidates) {
    const matched = matchPrimaryLanguage(candidate.tag);
    if (matched) return matched;
  }

  return defaultLocale;
}

/**
 * Reads browser/device navigator language preferences and maps them to a supported locale.
 */
export function detectLocaleFromNavigatorLanguages(
  languages?: readonly string[],
  fallback?: string
): Locale {
  const list =
    languages && languages.length > 0
      ? languages
      : fallback
        ? [fallback]
        : [];

  for (const tag of list) {
    const matched = matchPrimaryLanguage(tag);
    if (matched) return matched;
  }

  return defaultLocale;
}

export function readClientCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  const cookies = document.cookie ? document.cookie.split(";") : [];
  for (const item of cookies) {
    const trimmed = item.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

/**
 * Persists an explicit user language selection made via the site switcher.
 * Clears any auto-detected marker so device language changes don't override user choice.
 */
export function persistManualLocalePreference(targetLocale: Locale): void {
  if (typeof document === "undefined") return;
  try {
    const secure =
      typeof window !== "undefined" && window.location.protocol === "https:"
        ? "; Secure"
        : "";
    document.cookie = `${LOCALE_COOKIE_NAME}=${targetLocale}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
    document.cookie = `${AUTO_LOCALE_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

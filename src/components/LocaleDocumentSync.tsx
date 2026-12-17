"use client";

import { useEffect } from "react";
import {
  DEVICE_LOCALE_STORAGE_KEY,
  LOCALE_COOKIE_NAME,
  detectLocaleFromNavigatorLanguages,
  getLocaleSwitchPath,
  isValidLocale,
  readClientCookie,
  type Locale,
} from "@/lib/i18n";

interface LocaleDocumentSyncProps {
  locale: Locale;
  dir: "ltr" | "rtl";
}

export function LocaleDocumentSync({ locale, dir }: LocaleDocumentSyncProps) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.documentElement.translate = false;
    document.documentElement.style.colorScheme = "only light";
    document.documentElement.classList.add("light", "notranslate");
  }, [locale, dir]);

  // If the visitor has NOT manually chosen a language inside the site,
  // follow live phone/browser OS language switches (e.g. Arabic -> English).
  useEffect(() => {
    const syncWithDeviceLanguageChange = () => {
      const manualPreference = readClientCookie(LOCALE_COOKIE_NAME);
      if (isValidLocale(manualPreference)) return;

      const currentDeviceLocale = detectLocaleFromNavigatorLanguages(
        navigator.languages,
        navigator.language
      );

      let previousDeviceLocale: string | null = null;
      try {
        previousDeviceLocale = window.localStorage.getItem(
          DEVICE_LOCALE_STORAGE_KEY
        );
        window.localStorage.setItem(
          DEVICE_LOCALE_STORAGE_KEY,
          currentDeviceLocale
        );
      } catch {
        // Storage may be restricted in private browsing.
      }

      if (
        previousDeviceLocale &&
        isValidLocale(previousDeviceLocale) &&
        previousDeviceLocale !== currentDeviceLocale &&
        currentDeviceLocale !== locale
      ) {
        const nextUrl = getLocaleSwitchPath(
          window.location.pathname,
          currentDeviceLocale,
          window.location.search,
          window.location.hash
        );
        window.location.replace(nextUrl);
      }
    };

    const handleLanguageChange = () => {
      const manualPreference = readClientCookie(LOCALE_COOKIE_NAME);
      if (isValidLocale(manualPreference)) return;

      const currentDeviceLocale = detectLocaleFromNavigatorLanguages(
        navigator.languages,
        navigator.language
      );

      try {
        window.localStorage.setItem(
          DEVICE_LOCALE_STORAGE_KEY,
          currentDeviceLocale
        );
      } catch {
        // Ignore storage errors.
      }

      if (currentDeviceLocale !== locale) {
        const nextUrl = getLocaleSwitchPath(
          window.location.pathname,
          currentDeviceLocale,
          window.location.search,
          window.location.hash
        );
        window.location.replace(nextUrl);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncWithDeviceLanguageChange();
      }
    };

    syncWithDeviceLanguageChange();
    window.addEventListener("languagechange", handleLanguageChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("languagechange", handleLanguageChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [locale]);

  return null;
}

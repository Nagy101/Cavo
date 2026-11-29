"use client";

import type { MouseEvent, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { trackCavoEvent } from "@/lib/analytics";
import {
  getLocaleSwitchPath,
  persistManualLocalePreference,
  type Locale,
} from "@/lib/i18n";

interface LocaleSwitchButtonProps {
  locale: Locale;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  onBeforeSwitch?: () => void;
}

export function LocaleSwitchButton({
  locale,
  className,
  children,
  ariaLabel,
  onBeforeSwitch,
}: LocaleSwitchButtonProps) {
  const pathname = usePathname() || `/${locale}`;
  const targetLocale: Locale = locale === "en" ? "ar" : "en";
  const switchHref = getLocaleSwitchPath(pathname, targetLocale);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Allow ctrl/cmd/middle-click to open in a new tab naturally
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      persistManualLocalePreference(targetLocale);
      return;
    }

    event.preventDefault();
    onBeforeSwitch?.();
    persistManualLocalePreference(targetLocale);
    trackCavoEvent("language_change", {
      from: locale,
      to: targetLocale,
    });

    const targetUrl = getLocaleSwitchPath(
      window.location.pathname || pathname,
      targetLocale,
      window.location.search,
      window.location.hash
    );

    // Full document navigation guarantees mobile browsers (Chrome/Safari/WebViews)
    // reset lang/dir cleanly and never carry over an active browser auto-translation session.
    window.location.assign(targetUrl);
  };

  return (
    <a
      href={switchHref}
      hrefLang={targetLocale}
      lang={targetLocale}
      translate="no"
      onClick={handleClick}
      aria-label={ariaLabel}
      className={`notranslate ${className ?? ""}`.trim()}
    >
      {children}
    </a>
  );
}

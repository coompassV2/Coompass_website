import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyUrlLanguage } from "@/i18n";
import { getLocaleFromPath, htmlLang } from "@/i18n/locale";

export function LanguageHydration({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const locale = getLocaleFromPath(pathname);

  applyUrlLanguage(pathname);

  useEffect(() => {
    applyUrlLanguage(pathname);
    document.documentElement.lang = htmlLang(locale);
  }, [locale, pathname]);

  return children;
}

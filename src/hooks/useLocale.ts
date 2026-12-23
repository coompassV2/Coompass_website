import { useLocation } from "react-router-dom";
import { getLocaleFromPath, type SiteLocale } from "@/i18n/locale";
import { localizePath } from "@/seo/localeRoutes";

export function useLocale(): SiteLocale {
  const { pathname } = useLocation();
  return getLocaleFromPath(pathname);
}

export function useLocalizedPath(pathname: string): string {
  const locale = useLocale();
  return localizePath(pathname, locale);
}

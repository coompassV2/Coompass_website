import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslation from "./locales/en/translation.json";
import ptPTTranslation from "./locales/pt-PT/translation.json";

const resources = {
  en: { translation: enTranslation as unknown as Record<string, string> },
  "pt-PT": { translation: ptPTTranslation as unknown as Record<string, string> },
  pt: { translation: ptPTTranslation as unknown as Record<string, string> },
  pt_PT: { translation: ptPTTranslation as unknown as Record<string, string> },
  "en-PT": { translation: ptPTTranslation as unknown as Record<string, string> },
  en_PT: { translation: ptPTTranslation as unknown as Record<string, string> },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  supportedLngs: ["en", "pt-PT", "pt", "pt_PT", "en-PT", "en_PT"],
  interpolation: {
    escapeValue: false,
  },
  ...(import.meta.env?.DEV && {
    saveMissing: false,
    missingKeyHandler: (_lngs: string[], _ns: string, key: string) => {
      console.warn(`[i18n] Missing key: "${key}"`);
    },
  }),
});

export function applyStoredLanguagePreference() {
  // Public marketing language is determined by the URL. Stored preferences must not override it.
}

export function applyUrlLanguage(pathname: string) {
  const locale = pathname === "/pt" || pathname.startsWith("/pt/") || pathname.startsWith("/pt.html") ? "pt-PT" : "en";
  if (i18n.language !== locale) {
    void i18n.changeLanguage(locale);
  }
}

export function isPortuguese(lng: string): boolean {
  const normalized = (lng ?? "").replace(/_/g, "-").toLowerCase();
  return normalized === "pt" || normalized === "pt-pt" || normalized.startsWith("pt-") || normalized.endsWith("-pt");
}

export default i18n;

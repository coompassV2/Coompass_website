import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslation from "./locales/en/translation.json";
import ptPTTranslation from "./locales/pt-PT/translation.json";

function normalizeLanguageCode(lng: string | null): string {
  if (!lng) return "pt-PT";
  const normalized = lng.trim().replace(/_/g, "-").toLowerCase();
  // Some browsers/OS combinations may surface invalid hybrids like "en-PT".
  // Treat any locale targeting Portugal as Portuguese.
  if (normalized === "en-pt" || normalized.endsWith("-pt")) return "pt-PT";
  if (normalized === "en" || normalized.startsWith("en-")) return "en";
  if (normalized === "pt" || normalized.startsWith("pt-")) return "pt-PT";
  return "pt-PT";
}

const resources = {
  en: { translation: enTranslation as unknown as Record<string, string> },
  "pt-PT": { translation: ptPTTranslation as unknown as Record<string, string> },
  pt: { translation: ptPTTranslation as unknown as Record<string, string> },
  pt_PT: { translation: ptPTTranslation as unknown as Record<string, string> },
  "en-PT": { translation: ptPTTranslation as unknown as Record<string, string> },
  en_PT: { translation: ptPTTranslation as unknown as Record<string, string> },
};

let ignoreLanguagePersistence = true;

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

i18n.on("languageChanged", (lng: string) => {
  if (ignoreLanguagePersistence || typeof window === "undefined") return;
  localStorage.setItem("i18nextLng", normalizeLanguageCode(lng));
});

ignoreLanguagePersistence = false;

export function applyStoredLanguagePreference() {
  if (typeof window === "undefined") return;
  const stored = localStorage.getItem("i18nextLng");
  if (!stored) return;
  const normalized = normalizeLanguageCode(stored);
  if (i18n.language !== normalized) {
    void i18n.changeLanguage(normalized);
  }
}

export function isPortuguese(lng: string): boolean {
  const normalized = (lng ?? "").replace(/_/g, "-").toLowerCase();
  return normalized === "pt" || normalized === "pt-pt" || normalized.startsWith("pt-") || normalized.endsWith("-pt");
}

export default i18n;

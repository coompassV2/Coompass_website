import { ReactNode, useEffect } from "react";
import { applyStoredLanguagePreference } from "@/i18n";

export function LanguageHydration({ children }: { children: ReactNode }) {
  useEffect(() => {
    applyStoredLanguagePreference();
  }, []);

  return children;
}

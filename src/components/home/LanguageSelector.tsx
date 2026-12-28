import { IconWorld } from "@tabler/icons-react";
import { useLocation } from "react-router-dom";
import { getLocaleFromPath } from "@/i18n/locale";
import { languageSwitchTarget } from "@/seo/localeRoutes";

type LanguageSelectorProps = {
  variant?: "dark" | "light";
  compact?: boolean;
};

export function LanguageSelector({ variant = "dark", compact = false }: LanguageSelectorProps) {
  const { pathname } = useLocation();
  const locale = getLocaleFromPath(pathname);
  const english = languageSwitchTarget(pathname, "en");
  const portuguese = languageSwitchTarget(pathname, "pt-PT");
  const isLight = variant === "light";
  const idle = isLight ? "text-gray-700 hover:text-gray-900" : "text-white/75 hover:text-white";
  const active = isLight ? "text-gray-900 font-medium" : "text-white font-medium";
  const wrap = compact
    ? "inline-flex items-center gap-2 text-sm"
    : "inline-flex items-center gap-1.5 rounded-full border border-current/20 px-2.5 py-1 text-xs tracking-wide";

  return (
    <nav className={wrap} aria-label={locale === "pt-PT" ? "Idioma" : "Language"}>
      <IconWorld
        className={`shrink-0 ${compact ? "h-4 w-4" : "h-3.5 w-3.5"} ${isLight ? "text-gray-700" : "text-white/80"}`}
        size={compact ? 16 : 14}
        stroke={1.75}
        aria-hidden="true"
      />
      <a
        href={english.href}
        hrefLang="en"
        lang="en"
        className={locale === "en" ? active : idle}
        aria-current={locale === "en" ? "true" : undefined}
        title={english.equivalent ? "English" : "English original"}
      >
        EN
      </a>
      <span aria-hidden="true" className={isLight ? "text-gray-400" : "text-white/40"}>
        /
      </span>
      <a
        href={portuguese.href}
        hrefLang="pt-PT"
        lang="pt-PT"
        className={locale === "pt-PT" ? active : idle}
        aria-current={locale === "pt-PT" ? "true" : undefined}
        title={portuguese.equivalent ? "Português" : "Versão portuguesa disponível na listagem"}
      >
        PT
      </a>
    </nav>
  );
}

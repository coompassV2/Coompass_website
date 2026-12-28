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
  const idle = isLight
    ? "text-[#10241f]/70 hover:text-[#10241f]"
    : "text-white/80 hover:text-white";
  const active = "bg-[#93eac1] font-semibold text-[#10241f]";
  const chip = "rounded-full px-1.5 py-0.5 transition-colors";
  const wrap = compact
    ? "inline-flex items-center gap-1.5 text-sm"
    : `inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-xs tracking-wide ${
        isLight ? "border-[#10241f]/25 bg-white" : "border-white/45 bg-white/10"
      }`;

  return (
    <nav className={wrap} aria-label={locale === "pt-PT" ? "Idioma" : "Language"}>
      <IconWorld
        className={`ml-0.5 shrink-0 ${compact ? "h-4 w-4" : "h-3.5 w-3.5"} ${isLight ? "text-[#10241f]" : "text-white"}`}
        size={compact ? 16 : 14}
        stroke={1.75}
        aria-hidden="true"
      />
      <a
        href={english.href}
        hrefLang="en"
        lang="en"
        className={`${chip} ${locale === "en" ? active : idle}`}
        aria-current={locale === "en" ? "true" : undefined}
        title={english.equivalent ? "English" : "English original"}
      >
        EN
      </a>
      <span aria-hidden="true" className={isLight ? "text-[#10241f]/35" : "text-white/50"}>
        /
      </span>
      <a
        href={portuguese.href}
        hrefLang="pt-PT"
        lang="pt-PT"
        className={`${chip} ${locale === "pt-PT" ? active : idle}`}
        aria-current={locale === "pt-PT" ? "true" : undefined}
        title={portuguese.equivalent ? "Português" : "Versão portuguesa disponível na listagem"}
      >
        PT
      </a>
    </nav>
  );
}

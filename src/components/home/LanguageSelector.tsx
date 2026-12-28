import { ChevronDown } from "lucide-react";
import { IconLanguage } from "@tabler/icons-react";
import { useLocation } from "react-router-dom";
import { getLocaleFromPath } from "@/i18n/locale";
import { languageSwitchTarget } from "@/seo/localeRoutes";
import { getUiCopy } from "@/content/uiCopy";

type LanguageSelectorProps = {
  variant?: "dark" | "light";
  compact?: boolean;
  appearance?: "toggle" | "icon-menu";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function LanguageSelector({
  variant = "dark",
  compact = false,
  appearance = "toggle",
  open = false,
  onOpenChange,
}: LanguageSelectorProps) {
  const { pathname } = useLocation();
  const locale = getLocaleFromPath(pathname);
  const copy = getUiCopy(locale);
  const english = languageSwitchTarget(pathname, "en");
  const portuguese = languageSwitchTarget(pathname, "pt-PT");
  const isLight = variant === "light";
  const idle = isLight ? "text-gray-700 hover:text-gray-900" : "text-white/75 hover:text-white";
  const active = isLight ? "text-gray-900 font-medium" : "text-white font-medium";
  const wrap = compact
    ? "inline-flex items-center gap-2 text-sm"
    : "inline-flex items-center gap-2 rounded-full border border-current/20 px-2.5 py-1 text-xs tracking-wide";

  const options = [
    {
      href: english.href,
      hrefLang: "en",
      lang: "en",
      label: copy.english,
      current: locale === "en",
      title: english.equivalent ? "English" : "English original",
    },
    {
      href: portuguese.href,
      hrefLang: "pt-PT",
      lang: "pt-PT",
      label: copy.portuguese,
      current: locale === "pt-PT",
      title: portuguese.equivalent ? "Português" : "Versão portuguesa disponível na listagem",
    },
  ] as const;

  if (appearance === "icon-menu") {
    const triggerClass = isLight
      ? "text-gray-900 hover:text-[#0f5f4d]"
      : "text-white/85 hover:text-white";

    return (
      <nav className="relative" aria-label={copy.language}>
        <button
          type="button"
          className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors duration-200 ${triggerClass}`}
          aria-haspopup="true"
          aria-expanded={open}
          aria-label={copy.language}
          onClick={() => onOpenChange?.(!open)}
        >
          <IconLanguage className="h-4 w-4" size={16} stroke={1.75} aria-hidden="true" />
          <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <div
          className={`absolute right-0 top-full z-40 mt-2 min-w-[10.5rem] overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl ${
            open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none hidden"
          }`}
        >
          {options.map((option) => (
            <a
              key={option.hrefLang}
              href={option.href}
              hrefLang={option.hrefLang}
              lang={option.lang}
              title={option.title}
              aria-current={option.current ? "true" : undefined}
              className={`block px-3 py-2 text-sm ${
                option.current ? "bg-slate-50 font-medium text-slate-900" : "text-slate-700 hover:bg-slate-50"
              }`}
              onClick={() => onOpenChange?.(false)}
            >
              {option.label}
            </a>
          ))}
        </div>
      </nav>
    );
  }

  if (compact) {
    return (
      <nav className="flex flex-col gap-1" aria-label={copy.language}>
        <p className="inline-flex items-center gap-2 px-0 pb-1 text-xs font-semibold uppercase tracking-wider text-[#93eac1]">
          <IconLanguage className="h-4 w-4" size={16} stroke={1.75} aria-hidden="true" />
          {copy.language}
        </p>
        {options.map((option) => (
          <a
            key={option.hrefLang}
            href={option.href}
            hrefLang={option.hrefLang}
            lang={option.lang}
            title={option.title}
            aria-current={option.current ? "true" : undefined}
            className={`rounded-lg px-3 py-2.5 text-base ${
              option.current ? "bg-white/10 font-medium text-white" : "text-white hover:bg-white/10"
            }`}
          >
            {option.label}
          </a>
        ))}
      </nav>
    );
  }

  return (
    <nav className={wrap} aria-label={copy.language}>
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

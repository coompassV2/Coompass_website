import { blogCatalog } from "@/content/blog/catalog";
import { getLocaleFromPath, normalizePathname, type SiteLocale } from "@/i18n/locale";

export type LocaleRoutePair = {
  en: string;
  pt: string;
  indexable: boolean;
  translated: boolean;
};

export const LOCALE_ROUTE_PAIRS: LocaleRoutePair[] = [
  { en: "/", pt: "/pt", indexable: true, translated: true },
  { en: "/about-us", pt: "/pt/sobre-nos", indexable: true, translated: true },
  { en: "/pricing", pt: "/pt/precos", indexable: true, translated: true },
  { en: "/services", pt: "/pt/servicos", indexable: true, translated: true },
  { en: "/personas/companies", pt: "/pt/para-empresas", indexable: true, translated: true },
  { en: "/personas/nonprofits", pt: "/pt/para-organizacoes-sociais", indexable: true, translated: true },
  { en: "/personas/universities-schools", pt: "/pt/para-universidades-e-escolas", indexable: true, translated: true },
  { en: "/personas/municipalities", pt: "/pt/para-municipios", indexable: true, translated: true },
  { en: "/personas/investors-stakeholders", pt: "/pt/para-investidores-e-parceiros", indexable: true, translated: true },
  { en: "/solutions/corporate-volunteering", pt: "/pt/solucoes/voluntariado-empresarial", indexable: true, translated: true },
  { en: "/solutions/social-impact-management", pt: "/pt/solucoes/gestao-de-impacto-social", indexable: true, translated: true },
  { en: "/solutions/social-impact-reporting", pt: "/pt/solucoes/medicao-e-reporting-de-impacto-social", indexable: true, translated: true },
  { en: "/solutions/nonprofit-partnerships", pt: "/pt/solucoes/parcerias-sociais", indexable: true, translated: true },
  { en: "/solutions/volunteer-management", pt: "/pt/solucoes/gestao-de-voluntariado", indexable: true, translated: true },
  { en: "/customer-stories", pt: "/pt/casos-de-sucesso", indexable: true, translated: true },
  { en: "/customer-stories/brisa", pt: "/pt/casos-de-sucesso/brisa", indexable: true, translated: true },
  { en: "/customer-stories/cruz-vermelha-sonae-sierra", pt: "/pt/casos-de-sucesso/cruz-vermelha-sonae-sierra", indexable: true, translated: true },
  { en: "/customer-stories/grace", pt: "/pt/casos-de-sucesso/grace", indexable: true, translated: true },
  { en: "/customer-stories/iseg", pt: "/pt/casos-de-sucesso/iseg", indexable: false, translated: true },
  { en: "/for-nonprofits", pt: "/pt/programas-organizacoes-sociais", indexable: true, translated: true },
  { en: "/for-volunteers", pt: "/pt/informacao-voluntariado", indexable: true, translated: true },
  { en: "/help-center", pt: "/pt/centro-de-ajuda", indexable: true, translated: true },
  { en: "/terms-conditions", pt: "/pt/termos-e-condicoes", indexable: true, translated: true },
  { en: "/privacy-policy", pt: "/pt/politica-de-privacidade", indexable: true, translated: true },
  { en: "/blog", pt: "/pt/blog", indexable: true, translated: true },
  { en: "/thank-you/demo", pt: "/pt/obrigado/demonstracao", indexable: false, translated: true },
  { en: "/thank-you/contact", pt: "/pt/obrigado/contacto", indexable: false, translated: true },
];

const EN_TO_PT = new Map(LOCALE_ROUTE_PAIRS.map((pair) => [pair.en, pair]));
const PT_TO_EN = new Map(LOCALE_ROUTE_PAIRS.map((pair) => [pair.pt, pair]));

function articleLocalePair(pathname: string): LocaleRoutePair | undefined {
  const path = normalizePathname(pathname);
  const englishSlug = path.startsWith("/blog/") ? path.slice("/blog/".length) : "";
  const portugueseSlug = path.startsWith("/pt/blog/") ? path.slice("/pt/blog/".length) : "";
  const slug = englishSlug || portugueseSlug;
  if (!slug) return undefined;

  const current = blogCatalog.find((post) => {
    if (englishSlug) return post.slug === englishSlug && post.language !== "pt" && post.language !== "pt-PT";
    return post.slug === portugueseSlug && (post.language === "pt" || post.language === "pt-PT");
  });
  if (!current?.translationId) return undefined;

  const english = blogCatalog.find(
    (post) => post.translationId === current.translationId && post.language !== "pt" && post.language !== "pt-PT",
  );
  const portuguese = blogCatalog.find(
    (post) => post.translationId === current.translationId && (post.language === "pt" || post.language === "pt-PT"),
  );
  if (!english || !portuguese) return undefined;

  return {
    en: `/blog/${english.slug}`,
    pt: `/pt/blog/${portuguese.slug}`,
    indexable: english.publicationStatus === "published" && portuguese.publicationStatus === "published",
    translated: true,
  };
}

export function getLocaleRoutePair(pathname: string): LocaleRoutePair | undefined {
  const path = normalizePathname(pathname);
  return EN_TO_PT.get(path) ?? PT_TO_EN.get(path) ?? articleLocalePair(path);
}

export function localizePath(pathname: string, locale: SiteLocale): string {
  const path = normalizePathname(pathname);
  const pair = getLocaleRoutePair(path);
  if (pair) {
    return locale === "pt-PT" ? pair.pt : pair.en;
  }

  if (path.startsWith("/blog/") || path.startsWith("/pt/blog/")) {
    return locale === "pt-PT" ? "/pt/blog" : path.startsWith("/pt/blog/") ? "/blog" : path;
  }

  if (locale === "pt-PT") {
    return path === "/" ? "/pt" : path.startsWith("/pt") ? path : `/pt${path === "/" ? "" : path}`;
  }

  if (path === "/pt") return "/";
  if (path.startsWith("/pt/")) return path.slice(3) || "/";
  return path;
}

export function toEnglishPath(pathname: string): string {
  return localizePath(pathname, "en");
}

export function languageSwitchTarget(pathname: string, targetLocale: SiteLocale): {
  href: string;
  equivalent: boolean;
} {
  const path = normalizePathname(pathname);
  const pair = getLocaleRoutePair(path);
  if (pair) {
    return { href: targetLocale === "pt-PT" ? pair.pt : pair.en, equivalent: pair.translated };
  }

  if (path.startsWith("/blog/") || path.startsWith("/pt/blog/")) {
    return {
      href: targetLocale === "pt-PT" ? "/pt/blog" : "/blog",
      equivalent: false,
    };
  }

  return {
    href: targetLocale === "pt-PT" ? "/pt" : "/",
    equivalent: false,
  };
}

export function getPortuguesePaths(): string[] {
  return LOCALE_ROUTE_PAIRS.map((pair) => pair.pt);
}

export function isTranslatedPair(pathname: string): boolean {
  return Boolean(getLocaleRoutePair(pathname)?.translated);
}

export function localeFromPathname(pathname: string): SiteLocale {
  return getLocaleFromPath(pathname);
}

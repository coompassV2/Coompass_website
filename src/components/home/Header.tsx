import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Building2,
  ChevronDown,
  GraduationCap,
  HandHeart,
  Landmark,
  LineChart,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LanguageSelector } from "@/components/home/LanguageSelector";
import { useLocale } from "@/hooks/useLocale";
import { getUiCopy, NAV_LABELS } from "@/content/uiCopy";
import { localizePath } from "@/seo/localeRoutes";

const CALENDLY_URL = "https://cal.com/coompass/30min";

interface HeaderProps {
  variant?: "dark" | "light";
}

export function Header({ variant = "dark" }: HeaderProps) {
  const navigate = useNavigate();
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const labels = NAV_LABELS[locale];
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const commercialLinks = [
    { label: labels.corporateVolunteering, path: localizePath("/solutions/corporate-volunteering", locale) },
    { label: labels.socialImpactManagement, path: localizePath("/solutions/social-impact-management", locale) },
    { label: labels.socialImpactReporting, path: localizePath("/solutions/social-impact-reporting", locale) },
    { label: labels.nonprofitPartnerships, path: localizePath("/solutions/nonprofit-partnerships", locale) },
    { label: labels.volunteerManagement, path: localizePath("/solutions/volunteer-management", locale) },
  ];
  const audienceLinks = [
    { label: labels.companies, path: localizePath("/personas/companies", locale), icon: Building2 },
    { label: labels.nonprofits, path: localizePath("/personas/nonprofits", locale), icon: HandHeart },
    { label: labels.universities, path: localizePath("/personas/universities-schools", locale), icon: GraduationCap },
    { label: labels.municipalities, path: localizePath("/personas/municipalities", locale), icon: Landmark },
    { label: labels.investors, path: localizePath("/personas/investors-stakeholders", locale), icon: LineChart },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
    setMobileOpen(false);
  };

  const isLight = variant === "light";
  const headerBg = isLight
    ? isScrolled
      ? "bg-white/80 backdrop-blur-md"
      : ""
    : isScrolled
      ? "bg-black/20 backdrop-blur-md"
      : "";
  const navLink = isLight
    ? "text-gray-900 hover:text-green-600 transition-colors duration-300"
    : "text-white/80 hover:text-white transition-colors duration-300";
  const mobileNavLink =
    "w-full rounded-lg px-3 py-2.5 text-left text-base text-white hover:bg-white/10";
  const ctaBtn = isLight
    ? "text-gray-900/80 hover:text-gray-900 hover:bg-gray-900/10 transition-colors px-4 py-2 font-light tracking-wide rounded-md sm:px-6"
    : "text-white/80 hover:text-white hover:bg-white/10 transition-colors px-4 py-2 font-light tracking-wide rounded-md sm:px-6";
  const menuBtnClass = isLight
    ? "text-gray-900 hover:bg-gray-900/10"
    : "text-white hover:bg-white/10";

  const homePath = localizePath("/", locale);
  const servicesPath = localizePath("/services", locale);
  const aboutPath = localizePath("/about-us", locale);
  const pricingPath = localizePath("/pricing", locale);
  const blogPath = localizePath("/blog", locale);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 flex items-center justify-between gap-3 px-4 py-4 transition-all duration-300 sm:px-6 sm:py-5 lg:px-12 lg:py-6 ${headerBg}`}
    >
      <div className="flex min-w-0 shrink items-center">
        <img
          src={
            isLight
              ? "/lovable-uploads/ed0df35e-439d-4191-8e03-881490d2a245.png"
              : "/lovable-uploads/4be2e00f-693c-4dd3-be7d-8a3ddce5c065.png"
          }
          alt="Coompass Logo"
          className="h-7 w-auto cursor-pointer sm:h-8"
          onClick={() => handleNavigation(homePath)}
        />
      </div>

      <nav className="hidden items-center gap-4 md:flex lg:gap-6">
        <a href={servicesPath} className={navLink} onClick={(e) => { e.preventDefault(); handleNavigation(servicesPath); }}>
          {copy.services}
        </a>
        <a href={aboutPath} className={navLink} onClick={(e) => { e.preventDefault(); handleNavigation(aboutPath); }}>
          {copy.aboutUs}
        </a>
        <a href={pricingPath} className={navLink} onClick={(e) => { e.preventDefault(); handleNavigation(pricingPath); }}>
          {copy.pricing}
        </a>
        <a href={blogPath} className={navLink} onClick={(e) => { e.preventDefault(); handleNavigation(blogPath); }}>
          {copy.blog}
        </a>
        <div className="group relative">
          <button className={`${navLink} inline-flex items-center gap-1`} type="button" aria-haspopup="menu">
            {copy.solutions}
            <ChevronDown className="h-4 w-4" />
          </button>
          <div className="pointer-events-none absolute left-0 top-full z-40 w-80 pt-2 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group:focus-within:pointer-events-auto group:focus-within:opacity-100">
            <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">{copy.useCases}</p>
              {commercialLinks.map(({ label, path }) => (
                <a
                  key={path}
                  href={path}
                  onClick={(e) => { e.preventDefault(); handleNavigation(path); }}
                  className="inline-flex w-full items-center rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
                >
                  {label}
                </a>
              ))}
              <p className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-emerald-700">{copy.whoWeServe}</p>
              {audienceLinks.map(({ label, path, icon: Icon }) => (
                <a
                  key={path}
                  href={path}
                  onClick={(e) => { e.preventDefault(); handleNavigation(path); }}
                  className="inline-flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
                >
                  <Icon className="h-4 w-4 shrink-0 text-emerald-600" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <LanguageSelector variant={isLight ? "light" : "dark"} />
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cta-location="header"
          data-cta-id="header:book_demo"
          className={`${ctaBtn} inline-flex px-3 text-sm sm:px-6`}
        >
          {copy.bookDemo}
        </a>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={`md:hidden ${menuBtnClass}`}
              aria-label={copy.openMenu}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[min(100vw-2rem,20rem)] overflow-y-auto border-l border-white/10 bg-black/55 text-white backdrop-blur-md [&>button]:text-white [&>button]:hover:bg-white/10 [&>button]:hover:opacity-100"
          >
            <SheetHeader>
              <SheetTitle className="text-white">{copy.menu}</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1">
              <div className="px-3 pb-3">
                <LanguageSelector variant="dark" compact />
              </div>
              <button type="button" onClick={() => handleNavigation(servicesPath)} className={mobileNavLink}>
                {copy.services}
              </button>
              <button type="button" onClick={() => handleNavigation(aboutPath)} className={mobileNavLink}>
                {copy.aboutUs}
              </button>
              <button type="button" onClick={() => handleNavigation(pricingPath)} className={mobileNavLink}>
                {copy.pricing}
              </button>
              <button type="button" onClick={() => handleNavigation(blogPath)} className={mobileNavLink}>
                {copy.blog}
              </button>
              <p className="px-3 pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                {copy.useCases}
              </p>
              {commercialLinks.map(({ label, path }) => (
                <button
                  key={path}
                  type="button"
                  onClick={() => handleNavigation(path)}
                  className={mobileNavLink}
                >
                  {label}
                </button>
              ))}
              <p className="px-3 pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                {copy.whoWeServe}
              </p>
              {audienceLinks.map(({ label, path, icon: Icon }) => (
                <button
                  key={path}
                  type="button"
                  onClick={() => handleNavigation(path)}
                  className={`${mobileNavLink} inline-flex items-center gap-2`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-white" />
                  {label}
                </button>
              ))}
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="header_mobile"
                data-cta-id="header_mobile:book_demo"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-white/70 bg-white/15 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/25"
                onClick={() => setMobileOpen(false)}
              >
                {copy.bookDemo}
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

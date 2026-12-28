import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Building2,
  ChevronDown,
  GraduationCap,
  HandHeart,
  Handshake,
  Clock,
  Landmark,
  Layers3,
  LineChart,
  Menu,
  Play,
  UserCheck,
  Users,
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
import { DemoVideoModal, DEMO_VIDEO_DURATION } from "@/components/home/DemoVideoModal";
import { productDemoAvailable } from "@/config/productDemo";
import { useLocale } from "@/hooks/useLocale";
import { getUiCopy, NAV_BLURBS, NAV_LABELS } from "@/content/uiCopy";
import { localizePath } from "@/seo/localeRoutes";
import { trackEvent } from "@/analytics/track";
import { AskAiHeaderButton, AskAiMobileSection, AskAiPanel } from "@/components/ask-ai/AskAiExperience";
import { useAskAiActions } from "@/components/ask-ai/useAskAiActions";
import { eventParams } from "@/ask-ai/handoff";
import { getResearchPrompts } from "@/ask-ai/prompts";

const CALENDLY_URL = "https://cal.com/coompass/30min";
const FOUNDER_PHOTO = "/images/marketing/v1/pedro-lisbon.jpg";

function WatchDemoCard({
  title,
  body,
  meta,
  status,
  photoAlt,
  tone = "light",
  available,
  onClick,
}: {
  title: string;
  body: string;
  meta?: string;
  status: string;
  photoAlt: string;
  tone?: "light" | "dark";
  available: boolean;
  onClick?: () => void;
}) {
  const isDark = tone === "dark";
  const cardClass = `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${
    available
      ? `transition ${isDark ? "bg-white/10 hover:bg-white/15" : "bg-[#f7f8f6] hover:bg-[#eef1ee]"}`
      : isDark
        ? "bg-white/10"
        : "bg-[#f7f8f6]"
  }`;
  const content = (
    <>
      <span className="relative shrink-0">
        <img src={FOUNDER_PHOTO} alt={photoAlt} className="h-14 w-14 rounded-lg object-cover" />
        <span className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/30">
          {available ? (
            <Play className="h-4 w-4 fill-white text-white" aria-hidden="true" />
          ) : (
            <Clock className="h-4 w-4 text-white" aria-hidden="true" />
          )}
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-3">
          <span className={`text-sm font-medium ${isDark ? "text-white" : "text-slate-900"}`}>{title}</span>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
              isDark ? "bg-white/10 text-white/80" : "bg-white text-slate-600"
            }`}
          >
            {status}
          </span>
        </span>
        <span className={`mt-0.5 block text-xs leading-relaxed ${isDark ? "text-white/70" : "text-slate-500"}`}>{body}</span>
        {available && meta ? (
          <span className={`mt-1 block text-[11px] ${isDark ? "text-[#93eac1]" : "text-emerald-700"}`}>{meta}</span>
        ) : null}
      </span>
    </>
  );

  if (!available) {
    return <div className={cardClass}>{content}</div>;
  }

  return (
    <button type="button" onClick={onClick} className={cardClass}>
      {content}
    </button>
  );
}

interface HeaderProps {
  variant?: "dark" | "light";
}

type MenuId = "solutions" | "company" | "ask-ai" | "language" | null;

export function Header({ variant = "dark" }: HeaderProps) {
  const navigate = useNavigate();
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const labels = NAV_LABELS[locale];
  const blurbs = NAV_BLURBS[locale];
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId>(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number>();
  const askAiActions = useAskAiActions("header");
  const askAiPreviewOpen = useRef(false);
  askAiPreviewOpen.current = askAiActions.previewOpen;

  const commercialLinks = [
    { label: labels.corporateVolunteering, blurb: blurbs.corporateVolunteering, path: localizePath("/solutions/corporate-volunteering", locale), icon: Users },
    { label: labels.socialImpactManagement, blurb: blurbs.socialImpactManagement, path: localizePath("/solutions/social-impact-management", locale), icon: Layers3 },
    { label: labels.socialImpactReporting, blurb: blurbs.socialImpactReporting, path: localizePath("/solutions/social-impact-reporting", locale), icon: BarChart3 },
    { label: labels.nonprofitPartnerships, blurb: blurbs.nonprofitPartnerships, path: localizePath("/solutions/nonprofit-partnerships", locale), icon: Handshake },
    { label: labels.volunteerManagement, blurb: blurbs.volunteerManagement, path: localizePath("/solutions/volunteer-management", locale), icon: UserCheck },
  ];
  const audienceLinks = [
    { label: labels.companies, blurb: blurbs.companies, path: localizePath("/personas/companies", locale), icon: Building2 },
    { label: labels.nonprofits, blurb: blurbs.nonprofits, path: localizePath("/personas/nonprofits", locale), icon: HandHeart },
    { label: labels.universities, blurb: blurbs.universities, path: localizePath("/personas/universities-schools", locale), icon: GraduationCap },
    { label: labels.municipalities, blurb: blurbs.municipalities, path: localizePath("/personas/municipalities", locale), icon: Landmark },
    { label: labels.investors, blurb: blurbs.investors, path: localizePath("/personas/investors-stakeholders", locale), icon: LineChart },
  ];
  const companyLinks = [
    { label: copy.aboutUs, blurb: blurbs.aboutUs, path: localizePath("/about-us", locale) },
    { label: copy.services, blurb: blurbs.services, path: localizePath("/services", locale) },
    { label: copy.blog, blurb: blurbs.blog, path: localizePath("/blog", locale) },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
        askAiActions.setPreviewOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (askAiPreviewOpen.current) {
          askAiActions.setPreviewOpen(false);
          return;
        }
        setOpenMenu(null);
        askAiActions.setPreviewOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
    setMobileOpen(false);
    setOpenMenu(null);
    askAiActions.setPreviewOpen(false);
  };

  const openDemoVideo = () => {
    if (!productDemoAvailable) return;
    setMobileOpen(false);
    setOpenMenu(null);
    setDemoOpen(true);
    trackEvent("watch_demo_click", {
      cta_location: "header",
      cta_id: "header:watch_demo",
      destination: "/videos/marketing/v1/coompass-demo.mp4",
    });
  };

  const watchDemoCardProps = {
    title: copy.watchDemo,
    body: productDemoAvailable ? copy.watchDemoBody : copy.watchDemoComingSoonBody,
    meta: copy.watchDemoMeta,
    status: productDemoAvailable ? DEMO_VIDEO_DURATION : copy.watchDemoComingSoon,
    photoAlt: copy.watchDemoPhotoAlt,
    available: productDemoAvailable,
    onClick: productDemoAvailable ? openDemoVideo : undefined,
  };

  const openDesktopMenu = (menu: Exclude<MenuId, null>) => {
    window.clearTimeout(closeTimer.current);
    if (menu === "ask-ai" && openMenu !== "ask-ai") {
      const prompt = getResearchPrompts(locale).full;
      trackEvent("ask_ai_menu_open", {
        ...eventParams("header", locale, prompt),
        cta_id: "header:ask_ai_menu_open",
      });
    }
    setOpenMenu(menu);
    if (menu !== "ask-ai") askAiActions.setPreviewOpen(false);
  };

  const scheduleCloseMenu = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setOpenMenu(null);
      askAiActions.setPreviewOpen(false);
    }, 140);
  };

  const isLight = variant === "light";
  const megaMenuOpen = openMenu === "solutions" || openMenu === "company" || openMenu === "ask-ai";
  const headerBg = isLight
    ? isScrolled || openMenu
      ? "bg-white/90 backdrop-blur-md shadow-sm"
      : "bg-white/70 backdrop-blur-sm"
    : isScrolled || openMenu
      ? "bg-[#10241f]/85 backdrop-blur-md"
      : "";
  const navLink = isLight
    ? "text-gray-900 hover:text-[#0f5f4d] transition-colors duration-200"
    : "text-white/85 hover:text-white transition-colors duration-200";
  const mobileNavLink =
    "w-full rounded-lg px-3 py-2.5 text-left text-base text-white hover:bg-white/10";
  const menuBtnClass = isLight
    ? "text-gray-900 hover:bg-gray-900/10"
    : "text-white hover:bg-white/10";

  const homePath = localizePath("/", locale);
  const storiesPath = localizePath("/customer-stories", locale);
  const pricingPath = localizePath("/pricing", locale);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${headerBg}`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-12 lg:py-4">
        <div className="flex min-w-0 items-center gap-2 lg:gap-3">
          <Link to={homePath} onClick={() => window.scrollTo(0, 0)} className="inline-flex shrink-0">
            <img
              src={
                isLight
                  ? "/lovable-uploads/ed0df35e-439d-4191-8e03-881490d2a245.png"
                  : "/lovable-uploads/4be2e00f-693c-4dd3-be7d-8a3ddce5c065.png"
              }
              alt="Coompass Logo"
              className="h-7 w-auto sm:h-8"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => openDesktopMenu("solutions")}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                className={`${navLink} inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm`}
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === "solutions"}
                onClick={() => openDesktopMenu("solutions")}
              >
                {copy.solutions}
                <ChevronDown className={`h-4 w-4 transition ${openMenu === "solutions" ? "rotate-180" : ""}`} />
              </button>
            </div>

            <div
              className="relative"
              onMouseEnter={() => openDesktopMenu("company")}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                className={`${navLink} inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm`}
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === "company"}
                onClick={() => openDesktopMenu("company")}
              >
                {copy.company}
                <ChevronDown className={`h-4 w-4 transition ${openMenu === "company" ? "rotate-180" : ""}`} />
              </button>
            </div>

            <Link
              to={storiesPath}
              onClick={() => window.scrollTo(0, 0)}
              className={`${navLink} rounded-full px-3 py-2 text-sm`}
            >
              {copy.customerStories}
            </Link>
            <Link
              to={pricingPath}
              onClick={() => window.scrollTo(0, 0)}
              className={`${navLink} rounded-full px-3 py-2 text-sm`}
            >
              {copy.pricing}
            </Link>
          </nav>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-2">
          <div
            className="relative"
            onMouseEnter={() => openDesktopMenu("language")}
            onMouseLeave={scheduleCloseMenu}
          >
            <LanguageSelector
              variant={isLight ? "light" : "dark"}
              appearance="icon-menu"
              open={openMenu === "language"}
              onOpenChange={(next) => {
                if (next) openDesktopMenu("language");
                else setOpenMenu(null);
              }}
            />
          </div>
          <div
            className="relative hidden lg:block"
            onMouseEnter={() => openDesktopMenu("ask-ai")}
            onMouseLeave={scheduleCloseMenu}
          >
            <AskAiHeaderButton
              isLight={isLight}
              open={openMenu === "ask-ai"}
              onOpenChange={() => openDesktopMenu("ask-ai")}
            />
          </div>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-location="header"
            data-cta-id="header:book_demo"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#93eac1] px-3 py-2 text-sm font-medium text-[#10241f] transition hover:bg-[#b4f3d4] sm:px-4"
          >
            {copy.bookDemo}
          </a>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={`lg:hidden ${menuBtnClass}`}
                aria-label={copy.openMenu}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100vw-2rem,22rem)] overflow-y-auto border-l border-white/10 bg-[#10241f]/95 text-white backdrop-blur-md [&>button]:text-white [&>button]:hover:bg-white/10 [&>button]:hover:opacity-100"
            >
              <SheetHeader>
                <SheetTitle className="text-white">{copy.menu}</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1">
                <div className="px-3 pb-3">
                  <LanguageSelector variant="dark" compact />
                </div>
                <p className="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-[#93eac1]">
                  {copy.useCases}
                </p>
                {commercialLinks.map(({ label, path, icon: Icon }) => (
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
                <p className="px-3 pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-[#93eac1]">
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
                <p className="px-3 pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-[#93eac1]">
                  {copy.company}
                </p>
                {companyLinks.map(({ label, path }) => (
                  <button
                    key={path}
                    type="button"
                    onClick={() => handleNavigation(path)}
                    className={mobileNavLink}
                  >
                    {label}
                  </button>
                ))}
                <button type="button" onClick={() => handleNavigation(storiesPath)} className={mobileNavLink}>
                  {copy.customerStories}
                </button>
                <button type="button" onClick={() => handleNavigation(pricingPath)} className={mobileNavLink}>
                  {copy.pricing}
                </button>
                <AskAiMobileSection />
                <div className="mt-4 px-1">
                  <WatchDemoCard {...watchDemoCardProps} tone="dark" />
                </div>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location="header_mobile"
                  data-cta-id="header_mobile:book_demo"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#93eac1] px-6 py-3 text-sm font-medium text-[#10241f] transition hover:bg-[#b4f3d4]"
                  onClick={() => setMobileOpen(false)}
                >
                  {copy.bookDemo}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 top-full hidden justify-center px-4 pb-4 lg:flex"
      >
        <div
          className={`w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition duration-200 ${
            megaMenuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
          }`}
          aria-hidden={!megaMenuOpen}
          onMouseEnter={() => {
            if (megaMenuOpen && openMenu) openDesktopMenu(openMenu);
          }}
          onMouseLeave={() => {
            if (megaMenuOpen) scheduleCloseMenu();
          }}
        >
          <div className={openMenu === "ask-ai" ? "" : "hidden"}>
            <AskAiPanel
              placement="header"
              tone="light"
              layout="mega"
              actions={askAiActions}
            />
          </div>
          <div className={openMenu === "company" ? "" : "hidden"}>
            <div className="grid gap-1 p-3 sm:grid-cols-3">
              {companyLinks.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(item.path);
                  }}
                  className="rounded-xl px-3 py-3 hover:bg-slate-50"
                >
                  <p className="text-sm font-medium text-slate-900">{item.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.blurb}</p>
                </a>
              ))}
            </div>
            <div className="border-t border-slate-100 px-3 py-3">
              <WatchDemoCard {...watchDemoCardProps} />
            </div>
          </div>
          <div className={openMenu === "solutions" ? "" : "hidden"}>
            <div className="grid gap-2 p-3 md:grid-cols-2">
              <div>
                <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">{copy.useCases}</p>
                {commercialLinks.map(({ label, blurb, path, icon: Icon }) => (
                  <a
                    key={path}
                    href={path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation(path);
                    }}
                    className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 rounded-lg bg-[#e8f8f0] p-1.5 text-emerald-700">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-slate-900">{label}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">{blurb}</span>
                    </span>
                  </a>
                ))}
              </div>
              <div>
                <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">{copy.whoWeServe}</p>
                {audienceLinks.map(({ label, blurb, path, icon: Icon }) => (
                  <a
                    key={path}
                    href={path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation(path);
                    }}
                    className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 rounded-lg bg-[#e8f8f0] p-1.5 text-emerald-700">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-slate-900">{label}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">{blurb}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <div className="border-t border-slate-100 px-3 py-3">
              <WatchDemoCard {...watchDemoCardProps} />
            </div>
          </div>
        </div>
      </div>
      {productDemoAvailable ? (
        <DemoVideoModal
          open={demoOpen}
          onOpenChange={setDemoOpen}
          title={copy.watchDemo}
          closeLabel={copy.watchDemoClose}
        />
      ) : null}
    </header>
  );
}

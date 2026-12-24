import { Link } from "react-router-dom";
import { openConsentSettings } from "@/components/analytics/GoogleAnalytics";
import { LanguageSelector } from "@/components/home/LanguageSelector";
import { useLocale } from "@/hooks/useLocale";
import { getUiCopy, NAV_LABELS } from "@/content/uiCopy";
import { localizePath } from "@/seo/localeRoutes";
import { AskAiFooter } from "@/components/ask-ai/AskAiExperience";

const CALENDLY_URL = "https://cal.com/coompass/30min";
const SOCIAL_ICON_CLASS =
  "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93eac1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10241f]";

function FooterLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      onClick={() => window.scrollTo(0, 0)}
      className="text-sm font-light text-white/70 transition hover:text-white"
    >
      {children}
    </Link>
  );
}

export function Footer() {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const labels = NAV_LABELS[locale];

  const companyLinks = [
    { label: copy.aboutUs, path: localizePath("/about-us", locale) },
    { label: copy.customerStories, path: localizePath("/customer-stories", locale) },
    { label: copy.blog, path: localizePath("/blog", locale) },
    { label: copy.pricing, path: localizePath("/pricing", locale) },
    { label: copy.services, path: localizePath("/services", locale) },
  ];
  const useCaseLinks = [
    { label: labels.corporateVolunteering, path: localizePath("/solutions/corporate-volunteering", locale) },
    { label: labels.socialImpactManagement, path: localizePath("/solutions/social-impact-management", locale) },
    { label: labels.socialImpactReporting, path: localizePath("/solutions/social-impact-reporting", locale) },
    { label: labels.nonprofitPartnerships, path: localizePath("/solutions/nonprofit-partnerships", locale) },
    { label: labels.volunteerManagement, path: localizePath("/solutions/volunteer-management", locale) },
  ];
  const audienceLinks = [
    { label: labels.companies, path: localizePath("/personas/companies", locale) },
    { label: labels.nonprofits, path: localizePath("/personas/nonprofits", locale) },
    { label: labels.universities, path: localizePath("/personas/universities-schools", locale) },
    { label: labels.municipalities, path: localizePath("/personas/municipalities", locale) },
    { label: labels.investors, path: localizePath("/personas/investors-stakeholders", locale) },
  ];

  return (
    <footer className="bg-[#10241f] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-12 lg:py-16">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Link to={localizePath("/", locale)} onClick={() => window.scrollTo(0, 0)} className="inline-flex">
              <img
                src="/lovable-uploads/4be2e00f-693c-4dd3-be7d-8a3ddce5c065.png"
                alt="Coompass Logo"
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-5 text-3xl font-light leading-tight text-white sm:text-4xl">{copy.footerTagline}</p>
            <p className="mt-3 text-sm font-light leading-relaxed text-white/65">{copy.footerBody}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="footer"
              data-cta-id="footer:book_demo"
              className="inline-flex items-center justify-center rounded-full bg-[#93eac1] px-5 py-2.5 text-sm font-medium text-[#10241f] transition hover:bg-[#b4f3d4]"
            >
              {copy.bookDemo}
            </a>
            <a
              href="https://www.linkedin.com/company/coompass/"
              target="_blank"
              rel="noopener noreferrer"
              className={SOCIAL_ICON_CLASS}
              aria-label="LinkedIn"
            >
              <img src="/images/marketing/v1/linkedin.svg" alt="" width={20} height={20} className="h-5 w-5 shrink-0" />
            </a>
            <a
              href="https://x.com/coompassio"
              target="_blank"
              rel="noopener noreferrer"
              className={SOCIAL_ICON_CLASS}
              aria-label="X (Twitter)"
            >
              <img src="/images/marketing/v1/x.svg" alt="" width={20} height={20} className="h-5 w-5 shrink-0" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93eac1]">{copy.company}</h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.path}>
                  <FooterLink to={item.path}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93eac1]">{copy.useCases}</h3>
            <ul className="mt-4 space-y-2.5">
              {useCaseLinks.map((item) => (
                <li key={item.path}>
                  <FooterLink to={item.path}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93eac1]">{copy.whoWeServe}</h3>
            <ul className="mt-4 space-y-2.5">
              {audienceLinks.map((item) => (
                <li key={item.path}>
                  <FooterLink to={item.path}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93eac1]">{copy.legal}</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <FooterLink to={localizePath("/help-center", locale)}>{copy.helpCenter}</FooterLink>
              </li>
              <li>
                <FooterLink to={localizePath("/terms-conditions", locale)}>{copy.terms}</FooterLink>
              </li>
              <li>
                <FooterLink to={localizePath("/privacy-policy", locale)}>{copy.privacy}</FooterLink>
              </li>
              <li>
                <a href="mailto:hello@coompass.org" className="text-sm font-light text-white/70 transition hover:text-white">
                  {copy.contactUs}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openConsentSettings()}
                  className="text-sm font-light text-white/70 transition hover:text-white"
                >
                  {copy.cookieSettings}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <AskAiFooter />
      </div>

      <div className="border-t border-black/5 bg-[#f7f8f6] text-gray-700">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
            <div className="flex items-center gap-3">
              <p className="text-sm font-light text-gray-500">{copy.takingAction}</p>
              <a href="https://sdgs.un.org/goals" target="_blank" rel="noopener noreferrer">
                <img src="/lovable-uploads/58c6e50c-180f-41f3-b958-92a8386c8f35.png" alt="UN Sustainable Development Goals" className="h-6" />
              </a>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-sm font-light text-gray-500">{copy.associatedWith}</p>
              <a href="https://grace.pt/pt" target="_blank" rel="noopener noreferrer">
                <img src="/lovable-uploads/b67bd8ef-4464-49b8-a9ee-eacb70704a06.png" alt="GRACE" className="h-8" />
              </a>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-sm font-light text-gray-500">{copy.legalAdvisedBy}</p>
              <a href="https://vpa.pt/" target="_blank" rel="noopener noreferrer">
                <img src="/lovable-uploads/4e2fd2f8-821c-4c76-bd72-35c498d65bd6.png" alt="VPA Legal" className="h-8" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-12">
            <p className="text-sm font-light text-gray-500">
              © {new Date().getFullYear()} Coompass. {copy.rightsReserved}
            </p>
            <LanguageSelector variant="light" />
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useNavigate } from "react-router-dom";
import { IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import { openConsentSettings } from "@/components/analytics/GoogleAnalytics";
import { useLocale } from "@/hooks/useLocale";
import { getUiCopy, NAV_LABELS } from "@/content/uiCopy";
import { localizePath } from "@/seo/localeRoutes";

export function Footer() {
  const navigate = useNavigate();
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const labels = NAV_LABELS[locale];

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  const linkClass = "text-gray-600 hover:text-gray-900 transition duration-300 cursor-pointer";

  return (
    <footer className="bg-white text-gray-700 pt-12 pb-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="mb-8">
            <div
              onClick={() => handleNavigation(localizePath("/", locale))}
              className="flex items-center mb-4 cursor-pointer"
            >
              <img
                src="/lovable-uploads/ed0df35e-439d-4191-8e03-881490d2a245.png"
                alt="Coompass Logo"
                className="h-8"
              />
            </div>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/company/coompass/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-700" aria-label="LinkedIn">
                <IconBrandLinkedin className="h-5 w-5" stroke={1.75} aria-hidden="true" />
              </a>
              <a href="https://x.com/coompassio" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-400" aria-label="X (Twitter)">
                <IconBrandX className="h-5 w-5" stroke={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">{copy.company}</h3>
            <ul className="space-y-2">
              <li><span onClick={() => handleNavigation(localizePath("/about-us", locale))} className={linkClass}>{copy.aboutUs}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/customer-stories", locale))} className={linkClass}>{copy.customerStories}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/blog", locale))} className={linkClass}>{copy.blog}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/pricing", locale))} className={linkClass}>{copy.pricing}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/services", locale))} className={linkClass}>{copy.services}</span></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">{copy.solutions}</h3>
            <ul className="space-y-2">
              <li><span onClick={() => handleNavigation(localizePath("/solutions/corporate-volunteering", locale))} className={linkClass}>{labels.corporateVolunteering}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/solutions/social-impact-management", locale))} className={linkClass}>{labels.socialImpactManagement}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/solutions/social-impact-reporting", locale))} className={linkClass}>{labels.socialImpactReporting}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/solutions/nonprofit-partnerships", locale))} className={linkClass}>{labels.nonprofitPartnerships}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/solutions/volunteer-management", locale))} className={linkClass}>{labels.volunteerManagement}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/personas/companies", locale))} className={linkClass}>{labels.companies}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/personas/nonprofits", locale))} className={linkClass}>{labels.nonprofits}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/personas/universities-schools", locale))} className={linkClass}>{labels.universities}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/personas/municipalities", locale))} className={linkClass}>{labels.municipalities}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/personas/investors-stakeholders", locale))} className={linkClass}>{labels.investors}</span></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">{copy.legal}</h3>
            <ul className="space-y-2">
              <li><span onClick={() => handleNavigation(localizePath("/help-center", locale))} className={linkClass}>{copy.helpCenter}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/terms-conditions", locale))} className={linkClass}>{copy.terms}</span></li>
              <li><span onClick={() => handleNavigation(localizePath("/privacy-policy", locale))} className={linkClass}>{copy.privacy}</span></li>
              <li>
                <a href="mailto:hello@coompass.org" className="text-gray-600 hover:text-gray-900 transition duration-300">{copy.contactUs}</a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openConsentSettings()}
                  className="text-gray-600 hover:text-gray-900 transition duration-300"
                >
                  {copy.cookieSettings}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10 pt-10 mb-10">
          <div className="flex items-center justify-center lg:justify-start">
            <h3 className="text-sm mr-3 text-gray-500 font-normal">{copy.takingAction}</h3>
            <a href="https://sdgs.un.org/goals" target="_blank" rel="noopener noreferrer">
              <img src="/lovable-uploads/58c6e50c-180f-41f3-b958-92a8386c8f35.png" alt="UN Sustainable Development Goals" className="h-6" />
            </a>
          </div>
          <div className="flex items-center justify-center">
            <h3 className="text-sm mr-3 font-normal text-gray-500">{copy.associatedWith}</h3>
            <a href="https://grace.pt/pt" target="_blank" rel="noopener noreferrer">
              <img src="/lovable-uploads/b67bd8ef-4464-49b8-a9ee-eacb70704a06.png" alt="GRACE" className="h-8" />
            </a>
          </div>
          <div className="flex items-center justify-center lg:justify-end">
            <h3 className="text-sm mr-3 text-gray-500 font-normal">{copy.legalAdvisedBy}</h3>
            <a href="https://vpa.pt/" target="_blank" rel="noopener noreferrer">
              <img src="/lovable-uploads/4e2fd2f8-821c-4c76-bd72-35c498d65bd6.png" alt="VPA Legal" className="h-8" />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6">
          <p className="text-sm text-gray-500 text-center">
            © {new Date().getFullYear()} Coompass. {copy.rightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
}

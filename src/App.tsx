import { ComponentType, ReactNode, Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Footer } from "@/components/home/Footer";
import { LanguageHydration } from "@/seo/LanguageHydration";
import { RouteSeo } from "@/seo/RouteSeo";
import { normalizePublicPath } from "@/seo/routes";
import { useTheme } from "@/hooks/useTheme";
import NotFound from "@/pages/NotFound";
import Homepage from "@/pages/Homepage";
import TermsConditions from "@/pages/TermsConditions";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import ForNonprofits from "@/pages/ForNonprofits";
import ForVolunteers from "@/pages/ForVolunteers";
import AboutUs from "@/pages/AboutUs";
import Pricing from "@/pages/Pricing";
import Services from "@/pages/Services";
import CompaniesPersona from "@/pages/personas/CompaniesPersona";
import NonprofitsPersona from "@/pages/personas/NonprofitsPersona";
import MunicipalitiesPersona from "@/pages/personas/MunicipalitiesPersona";
import UniversitiesSchoolsPersona from "@/pages/personas/UniversitiesSchoolsPersona";
import InvestorsStakeholdersPersona from "@/pages/personas/InvestorsStakeholdersPersona";
import HelpCenter from "@/pages/HelpCenter";
import CustomerStories from "@/pages/CustomerStories";
import CustomerStoryDetail from "@/pages/CustomerStoryDetail";
import { ThankYouContact, ThankYouDemo } from "@/pages/ThankYou";
import SolutionLandingPage from "@/pages/solutions/SolutionLandingPage";
import { getRegisteredBlogArticlePage, getRegisteredBlogPage } from "@/content/blog/pageRegistry";

const LazyBlog = lazy(() => import("@/pages/Blog"));
const LazyBlogArticle = lazy(() => import("@/pages/BlogArticle"));

function BlogRoute() {
  const Blog = getRegisteredBlogPage() ?? LazyBlog;
  return (
    <Suspense fallback={null}>
      <Blog />
    </Suspense>
  );
}

function BlogArticleRoute() {
  const BlogArticle = (getRegisteredBlogArticlePage() ?? LazyBlogArticle) as ComponentType<{ slug?: string }>;
  return (
    <Suspense fallback={null}>
      <BlogArticle />
    </Suspense>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function AppTree() {
  const location = useLocation();
  const normalizedPath = normalizePublicPath(location.pathname);
  const routeLocation = normalizedPath === location.pathname ? location : { ...location, pathname: normalizedPath };

  return (
    <LanguageHydration>
      <ScrollToTop />
      <GoogleAnalytics />
      <RouteSeo />
      <Routes location={routeLocation}>
          <Route path="/" element={<Homepage />} />
          <Route path="/landing" element={<Navigate to="/" replace />} />
          <Route path="/landing-brisa" element={<Navigate to="/" replace />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/services" element={<Services />} />
          <Route path="/personas" element={<Navigate to="/personas/companies" replace />} />
          <Route path="/personas/companies" element={<CompaniesPersona />} />
          <Route path="/personas/nonprofits" element={<NonprofitsPersona />} />
          <Route path="/personas/universities-schools" element={<UniversitiesSchoolsPersona />} />
          <Route path="/personas/municipalities" element={<MunicipalitiesPersona />} />
          <Route path="/personas/investors-stakeholders" element={<InvestorsStakeholdersPersona />} />
          <Route path="/for-companies" element={<Navigate to="/personas/companies" replace />} />
          <Route path="/for-nonprofits" element={<ForNonprofits />} />
          <Route path="/for-volunteers" element={<ForVolunteers />} />
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/customer-stories" element={<CustomerStories />} />
          <Route path="/customer-stories/brisa" element={<CustomerStoryDetail slug="brisa" />} />
          <Route path="/customer-stories/cruz-vermelha-sonae-sierra" element={<CustomerStoryDetail slug="cruz-vermelha-sonae-sierra" />} />
          <Route path="/customer-stories/iseg" element={<CustomerStoryDetail slug="iseg" />} />
          <Route path="/customer-stories/grace" element={<CustomerStoryDetail slug="grace" />} />
          <Route path="/blog" element={<BlogRoute />} />
          <Route path="/blog/:slug" element={<BlogArticleRoute />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/solutions/corporate-volunteering" element={<SolutionLandingPage slug="corporate-volunteering" />} />
          <Route path="/solutions/social-impact-management" element={<SolutionLandingPage slug="social-impact-management" />} />
          <Route path="/solutions/social-impact-reporting" element={<SolutionLandingPage slug="social-impact-reporting" />} />
          <Route path="/solutions/nonprofit-partnerships" element={<SolutionLandingPage slug="nonprofit-partnerships" />} />
          <Route path="/solutions/volunteer-management" element={<SolutionLandingPage slug="volunteer-management" />} />
          <Route path="/thank-you/demo" element={<ThankYouDemo />} />
          <Route path="/thank-you/contact" element={<ThankYouContact />} />
          <Route path="/pt" element={<Homepage />} />
          <Route path="/pt/sobre-nos" element={<AboutUs />} />
          <Route path="/pt/precos" element={<Pricing />} />
          <Route path="/pt/servicos" element={<Services />} />
          <Route path="/pt/para-empresas" element={<CompaniesPersona />} />
          <Route path="/pt/para-organizacoes-sociais" element={<NonprofitsPersona />} />
          <Route path="/pt/para-universidades-e-escolas" element={<UniversitiesSchoolsPersona />} />
          <Route path="/pt/para-municipios" element={<MunicipalitiesPersona />} />
          <Route path="/pt/para-investidores-e-parceiros" element={<InvestorsStakeholdersPersona />} />
          <Route path="/pt/programas-organizacoes-sociais" element={<ForNonprofits />} />
          <Route path="/pt/informacao-voluntariado" element={<ForVolunteers />} />
          <Route path="/pt/centro-de-ajuda" element={<HelpCenter />} />
          <Route path="/pt/casos-de-sucesso" element={<CustomerStories />} />
          <Route path="/pt/casos-de-sucesso/brisa" element={<CustomerStoryDetail slug="brisa" />} />
          <Route path="/pt/casos-de-sucesso/cruz-vermelha-sonae-sierra" element={<CustomerStoryDetail slug="cruz-vermelha-sonae-sierra" />} />
          <Route path="/pt/casos-de-sucesso/iseg" element={<CustomerStoryDetail slug="iseg" />} />
          <Route path="/pt/casos-de-sucesso/grace" element={<CustomerStoryDetail slug="grace" />} />
          <Route path="/pt/blog" element={<BlogRoute />} />
          <Route path="/pt/blog/:slug" element={<BlogArticleRoute />} />
          <Route path="/pt/termos-e-condicoes" element={<TermsConditions />} />
          <Route path="/pt/politica-de-privacidade" element={<PrivacyPolicy />} />
          <Route path="/pt/solucoes/voluntariado-empresarial" element={<SolutionLandingPage slug="corporate-volunteering" />} />
          <Route path="/pt/solucoes/gestao-de-impacto-social" element={<SolutionLandingPage slug="social-impact-management" />} />
          <Route path="/pt/solucoes/medicao-e-reporting-de-impacto-social" element={<SolutionLandingPage slug="social-impact-reporting" />} />
          <Route path="/pt/solucoes/parcerias-sociais" element={<SolutionLandingPage slug="nonprofit-partnerships" />} />
          <Route path="/pt/solucoes/gestao-de-voluntariado" element={<SolutionLandingPage slug="volunteer-management" />} />
          <Route path="/pt/obrigado/demonstracao" element={<ThankYouDemo />} />
          <Route path="/pt/obrigado/contacto" element={<ThankYouContact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
    </LanguageHydration>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  useTheme();
  return (
    <TooltipProvider>
      {children}
      <Toaster />
    </TooltipProvider>
  );
}

export default function App() {
  return (
    <AppShell>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppTree />
      </BrowserRouter>
    </AppShell>
  );
}

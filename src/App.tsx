import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Footer } from "@/components/home/Footer";
import NotFound from "@/pages/NotFound";
import Homepage from "@/pages/Homepage";
import TermsConditions from "@/pages/TermsConditions";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import ForCompanies from "@/pages/ForCompanies";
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

function App() {
  return (
    <TooltipProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <GoogleAnalytics />
        <Routes>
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
          <Route path="/for-companies" element={<ForCompanies />} />
          <Route path="/for-nonprofits" element={<ForNonprofits />} />
          <Route path="/for-volunteers" element={<ForVolunteers />} />
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <Toaster />
      </Router>
    </TooltipProvider>
  );
}

export default App;

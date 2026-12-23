import { Link } from "react-router-dom";
import { CompaniesPersonaHowItWorks } from "@/components/for-pages/companies/CompaniesPersonaHowItWorks";
import { CompaniesCsrResourcesSection } from "@/components/personas/CompaniesCsrResourcesSection";
import PersonaLandingTemplate from "@/pages/personas/PersonaLandingTemplate";

export default function CompaniesPersona() {
  return (
    <PersonaLandingTemplate
      seoTitle="Coompass for Companies"
      seoDescription="Manage corporate volunteering, employee engagement, partner collaboration and impact reporting in one platform."
      canonicalUrl="/personas/companies"
      heroTitle="Social impact management for company teams."
      heroDescription="Coompass helps companies engage employees, run volunteering, collaborate with nonprofit partners and keep structured records for reporting."
      heroBackgroundImageSrc="/covers/companies-csr-hero.png"
      heroBackgroundSize="80% auto"
      heroBackgroundPosition="right center"
      heroBackgroundFadeLeft
      hideWhyCard
      centerFeatureHeading
      featureTitle="Less complexity. More action."
      features={[
        {
          title: "Program automation",
          description: "Reduce administrative overhead with structured workflows, reminders and standardized records.",
          iconSrc: "/covers/companies-feature-program-automation.png",
          iconAlt: "Program automation icon",
        },
        {
          title: "Employee experience",
          description: "Give teams an easy way to discover opportunities and register participation in one place.",
          iconSrc: "/covers/companies-feature-employee-experience.png",
          iconAlt: "Employee experience icon",
        },
        {
          title: "Impact visibility",
          description: "Track volunteer activity and engagement trends with practical dashboards for decision-making.",
          iconSrc: "/covers/companies-feature-impact-visibility.png",
          iconAlt: "Impact visibility icon",
        },
      ]}
      platformSectionTitle="The Infrastructure for Corporate Impact"
      platformSectionSubtitle="One connected flow for volunteering, partnerships, and reporting, so teams spend less time on admin and more time on outcomes."
      platformHubLogoSrc="/covers/coompass-platform-hub-logo.png"
      platformHubLogoAlt="Coompass compass logo"
      platformFeatures={[
        {
          title: "Employee Engagement Hub",
          description:
            "Boost team morale and retention by enabling employees to participate in causes aligned with their values, skills, and interests.",
          tag: "Employee participation",
          previewImageSrc: "/covers/platform-card-employee-engagement.png",
          previewImageAlt: "Employee engagement icon",
        },
        {
          title: "ESG Metrics",
          description:
            "Track participation and social impact activity, then share structured updates with internal stakeholders.",
          tag: "Real-time reporting",
          previewImageSrc: "/covers/platform-card-esg-metrics.png",
          previewImageAlt: "ESG metrics icon",
        },
        {
          title: "Mission Builder",
          description:
            "Create custom volunteering missions aligned with your company values and the UN Sustainable Development Goals.",
          tag: "Customizable templates",
          previewImageSrc: "/covers/platform-card-mission-builder.png",
          previewImageAlt: "Mission builder icon",
        },
        {
          title: "Partnership Ecosystem",
          description:
            "Coordinate with nonprofit partners and service providers on initiatives that align with your company's priorities.",
          tag: "Partner collaboration",
          previewImageSrc: "/covers/platform-card-partnership.png",
          previewImageAlt: "Partnership network icon",
        },
        {
          title: "Recognition & Rewards",
          description:
            "Celebrate employee contributions with badges, certificates, and leaderboards that showcase individual and team impact across your organization.",
          tag: "Gamified engagement",
          previewImageSrc: "/covers/platform-card-recognition.png",
          previewImageAlt: "Recognition and rewards icon",
        },
        {
          title: "Impact Verification",
          description:
            "Measure and report social impact with transparent data, verified activities, and easy-to-share reports.",
          tag: "Activity records",
          previewImageSrc: "/covers/platform-card-impact-verification.png",
          previewImageAlt: "Impact verification icon",
        },
        {
          title: "Program Management",
          description:
            "Organize company-wide volunteering days and team-building activities with our intuitive scheduling and project management tools.",
          tag: "Integrated calendar",
          previewImageSrc: "/covers/platform-card-events.png",
          previewImageAlt: "Program management icon",
        },
        {
          title: "Analytics Dashboard",
          description:
            "Gain actionable insights from comprehensive reports and visualizations showing the impact of your CSR initiatives across regions, teams, and causes.",
          tag: "Custom reporting",
          previewImageSrc: "/covers/platform-card-analytics.png",
          previewImageAlt: "Analytics dashboard icon",
        },
      ]}
      afterPlatformSection={
        <>
          <CompaniesPersonaHowItWorks />
          <CompaniesCsrResourcesSection />
          <section className="bg-white py-12">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
              <h2 className="text-2xl font-light text-[#111827]">Related commercial solutions</h2>
              <p className="mt-3 max-w-3xl text-sm font-light leading-relaxed text-slate-600">
                Company teams often start with a specific operating need.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link to="/solutions/corporate-volunteering" className="text-[#0f5f4d] underline-offset-4 hover:underline">
                    Corporate volunteering software
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/nonprofit-partnerships" className="text-[#0f5f4d] underline-offset-4 hover:underline">
                    Nonprofit partnership software
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/social-impact-reporting" className="text-[#0f5f4d] underline-offset-4 hover:underline">
                    Social impact measurement and reporting
                  </Link>
                </li>
              </ul>
            </div>
          </section>
        </>
      }
      ctaTitle="See Coompass in action for your company"
      ctaDescription="Book a demo focused on volunteering, employee engagement, partner collaboration and reporting needs."
    />
  );
}

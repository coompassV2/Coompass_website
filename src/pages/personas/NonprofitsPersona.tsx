import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import PersonaLandingTemplate from "@/pages/personas/PersonaLandingTemplate";

export default function NonprofitsPersona() {
  return (
    <PersonaLandingTemplate
      seoTitle="Coompass for Nonprofits"
      seoDescription="Coordinate volunteers, partners and programs with better operational visibility and less friction."
      canonicalUrl="/personas/nonprofits"
      heroTitle="Coordinate your programs and impact from one single place."
      heroDescription="Coompass helps nonprofits organize field activity, partner collaboration and volunteer operations with traceable and reliable data."
      whyTitle="Why nonprofits use Coompass"
      whyPoints={[
        "Manage volunteers, missions and partnerships in one operational flow.",
        "Reduce spreadsheet dependency with structured process tracking.",
        "Share outcomes and progress clearly with sponsors and stakeholders.",
      ]}
      featureTitle="The Solution for Nonprofit Program Management."
      featureSubtitle="Built for nonprofits, our tools and management resources help organizations streamline their work, embrace digital transformation, and increase their impact with flexible, scalable solutions that adapt to their needs."
      centerFeatureHeading
      features={[
        {
          title: "Volunteer coordination",
          iconSrc: "/covers/nonprofits-feature-volunteer-coordination.png",
          iconAlt: "Volunteer coordination icon",
          description: "Track assignments, hours and progress with a clear, shared workflow for your team.",
        },
        {
          title: "Program management",
          iconSrc: "/covers/nonprofits-feature-program-management.png",
          iconAlt: "Program management icon",
          description: "Organize activities, beneficiaries and milestones with better consistency across initiatives.",
        },
        {
          title: "Reporting clarity",
          iconSrc: "/covers/nonprofits-feature-reporting-clarity.png",
          iconAlt: "Reporting clarity icon",
          description: "Provide reliable program updates backed by activity and participation evidence.",
        },
      ]}
      resultsSectionTitle="Get Powerful Results."
      resultsImageSrc="/covers/nonprofit-powerful-results.png"
      resultsImageAlt="Coompass nonprofit results overview"
      processSectionTitle="How It Works"
      processSectionDescription="See how a nonprofit can use Coompass to coordinate volunteers, partners and reporting."
      processSteps={[
        { number: 1, title: "Sign up and create your organization's public profile." },
        { number: 2, title: "Post new projects or missions with your current needs." },
        { number: 3, title: "Respond to companies or volunteers who apply to help." },
        { number: 4, title: "Track volunteer involvement and manage partners." },
        { number: 5, title: "Downlod reports anytime to share your impact." },
        { number: 6, title: "Share activity updates with partners and supporters." },
      ]}
      ctaTitle="See how Coompass supports your nonprofit"
      ctaDescription="Book a walkthrough of the nonprofit workflow and reporting model aligned to your mission delivery."
      icon={Users}
      afterPlatformSection={
        <section className="bg-white py-12">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <h2 className="text-2xl font-light text-[#111827]">Related commercial solutions</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/solutions/volunteer-management" className="text-[#0f5f4d] underline-offset-4 hover:underline">
                  Volunteer management software
                </Link>
              </li>
              <li>
                <Link to="/solutions/social-impact-management" className="text-[#0f5f4d] underline-offset-4 hover:underline">
                  Social impact management software
                </Link>
              </li>
            </ul>
          </div>
        </section>
      }
      hideWhyCard
      heroBackgroundImageSrc="/covers/nonprofit-hero-handshake.png"
      heroBackgroundSize="100% auto"
      heroBackgroundPosition="right center"
      heroBackgroundFadeLeft
    />
  );
}

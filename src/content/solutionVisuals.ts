import { SOLUTION_VISUALS_PT } from "@/content/solutionVisuals.pt";

export type SolutionImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  source: string;
  license: string;
};

export type SolutionDiagram =
  | "corporate-process"
  | "ecosystem"
  | "reporting-flow"
  | "partnership-flow"
  | "volunteer-flow";

export type SolutionVisual = {
  heroImage: SolutionImage;
  editorialImage: SolutionImage;
  secondaryCta: { href: string; label: string };
  processTitle: string;
  processIntro: string;
  process: { title: string; body: string }[];
  diagram: SolutionDiagram;
  diagramTitle: string;
  diagramIntro: string;
};

const APPROVED_LOCAL = "Approved Coompass website asset, reused locally";

export const SOLUTION_VISUALS: Record<string, SolutionVisual> = {
  "corporate-volunteering": {
    heroImage: {
      src: "/images/marketing/v2/solutions/corporate-volunteering-hero.webp",
      alt: "People sorting donated clothes and supplies together in a community workspace",
      width: 1400,
      height: 933,
      source: "/for-nonprofits-hero.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/volunteer-editorial.webp",
      alt: "A volunteer group gathered beside a van during a community activity",
      width: 1200,
      height: 869,
      source: "/for-volunteers-hero.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: { href: "/customer-stories/brisa", label: "Read the BRISA story" },
    processTitle: "From commitment to participation",
    processIntro:
      "A corporate volunteering programme becomes easier to run when opportunities, people and partner activity stay in one operating sequence.",
    process: [
      { title: "Publish opportunities", body: "Open missions that employees can find and join." },
      { title: "Engage employees", body: "Give people a clear way to register participation." },
      { title: "Coordinate partners", body: "Keep nonprofit collaboration visible to the programme team." },
      { title: "Monitor activity", body: "Review participation, causes and partnerships from shared records." },
    ],
    diagram: "corporate-process",
    diagramTitle: "How a corporate volunteering programme moves",
    diagramIntro:
      "The sequence below is an operating view of the work. It is not a product screenshot.",
  },
  "social-impact-management": {
    heroImage: {
      src: "/images/marketing/v2/solutions/social-impact-management-hero.webp",
      alt: "Two colleagues discussing work across laptops in a bright meeting room",
      width: 1200,
      height: 800,
      source: "/images/marketing/v1/what-we-do-execute.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/management-editorial.webp",
      alt: "Community volunteers preparing donations together around a work table",
      width: 1200,
      height: 800,
      source: "/for-nonprofits-hero.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: { href: "/pricing", label: "Explore pricing" },
    processTitle: "A shared operating structure",
    processIntro:
      "Social impact management connects the organisations, people and programmes involved in delivery.",
    process: [
      { title: "Plan initiatives", body: "Keep programmes, projects and missions in one operating view." },
      { title: "Engage people", body: "Let participants find opportunities and keep participation records." },
      { title: "Coordinate partners", body: "Connect companies, nonprofits and institutions around shared activity." },
      { title: "Review results", body: "Use dashboards and structured reports for internal and external updates." },
    ],
    diagram: "ecosystem",
    diagramTitle: "People, organisations and programmes in one structure",
    diagramIntro:
      "This conceptual diagram shows relationships. It is not a technical architecture or a map of named product modules.",
  },
  "social-impact-reporting": {
    heroImage: {
      src: "/images/marketing/v2/solutions/social-impact-reporting-hero.webp",
      alt: "A team reviewing printed charts and notes around a meeting table",
      width: 1400,
      height: 788,
      source: "/images/marketing/v1/home-cta.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/reporting-editorial.webp",
      alt: "Colleagues comparing programme notes and charts during a review meeting",
      width: 1200,
      height: 675,
      source: "/images/marketing/v1/home-cta.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: { href: "/customer-stories/brisa", label: "See a reporting example" },
    processTitle: "From social action to evidence",
    processIntro:
      "Measurement starts with programme activity, then participation, then structured indicators that teams can use as social impact evidence.",
    process: [
      { title: "Social initiatives", body: "Missions, partnerships and programme activity create the source record." },
      { title: "Participation", body: "People join, attend and, where supported, record volunteering hours." },
      { title: "Structured indicators", body: "Teams review beneficiaries, causes, partners and programme activity." },
      { title: "Social impact evidence", body: "Structured reports support internal reviews and external communication." },
    ],
    diagram: "reporting-flow",
    diagramTitle: "Social initiatives to social impact evidence",
    diagramIntro:
      "The flow is conceptual. Supported indicators are listed below; approved customer figures keep their published meaning in the evidence section.",
  },
  "nonprofit-partnerships": {
    heroImage: {
      src: "/images/marketing/v2/solutions/nonprofit-partnerships-hero.webp",
      alt: "Two people working side by side while preparing community supplies",
      width: 1293,
      height: 1050,
      source: "/for-nonprofits-hero.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/partnerships-editorial.webp",
      alt: "Two professionals discussing work together at a table",
      width: 1200,
      height: 800,
      source: "/images/marketing/v1/what-we-do-execute.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: { href: "/customer-stories/grace", label: "Read the GRACE story" },
    processTitle: "From collaboration need to partnership",
    processIntro:
      "The sequence is informed by the approved GRACE / Plataforma +Impacto story. Catalogue matching and human review are GRACE programme capabilities, not a universal claim for every customer.",
    process: [
      { title: "Collaboration needs", body: "A company or network defines the cause, geography or type of action it wants to support." },
      { title: "Potential social partners", body: "Where a curated catalogue is part of the programme, teams can explore relevant organizations." },
      { title: "Structured matching and review", body: "In Plataforma +Impacto, GRACE combines structured matching with human review." },
      { title: "Partnership proposal", body: "Companies can receive proposals with selected organizations and collaboration opportunities." },
      { title: "Collaboration", body: "Confirmed work can continue through missions, participation records and reporting." },
    ],
    diagram: "partnership-flow",
    diagramTitle: "A structured path to collaboration",
    diagramIntro:
      "This process view is conceptual and informed by the GRACE story. It is not a product interface.",
  },
  "volunteer-management": {
    heroImage: {
      src: "/images/marketing/v2/solutions/volunteer-management-hero.webp",
      alt: "Volunteers standing together beside a van before a community activity",
      width: 1400,
      height: 1014,
      source: "/for-volunteers-hero.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/management-editorial.webp",
      alt: "People preparing community supplies together around a work table",
      width: 1200,
      height: 800,
      source: "/for-nonprofits-hero.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: {
      href: "/customer-stories/cruz-vermelha-sonae-sierra",
      label: "Read the Geração Futuro story",
    },
    processTitle: "Coordinate volunteering without scattered lists",
    processIntro:
      "Volunteer operations stay clearer when opportunities, applications, participation and hours follow one sequence.",
    process: [
      { title: "Publish opportunities", body: "Open missions that volunteers can find." },
      { title: "Receive applications", body: "Let people apply through the programme, rather than informal channels." },
      { title: "Coordinate participation", body: "Local teams can manage volunteers and follow who takes part." },
      { title: "Record activity and hours", body: "Keep participation and volunteering hours against programme activity." },
      { title: "Monitor results", body: "Administrators can review users, missions, projects and results." },
    ],
    diagram: "volunteer-flow",
    diagramTitle: "Volunteer operations in five steps",
    diagramIntro:
      "The workflow reflects verified programme activities. It is not a product screenshot.",
  },
};

export function getSolutionVisual(slug: string, locale: "en" | "pt-PT" = "en"): SolutionVisual | undefined {
  if (locale === "pt-PT") {
    return SOLUTION_VISUALS_PT[slug];
  }
  return SOLUTION_VISUALS[slug];
}

import { canReviewUnpublishedContent } from "@/content/publication";
import type { SiteLocale } from "@/i18n/locale";
import { localizeCustomerStory } from "@/content/customerStories.pt";

export type PublicationStatus = "draft" | "approved";
export type RelationshipType = "customer" | "project-partner" | "institutional";
export type VerificationStatus = "pending" | "verified";
export type KpiKind = "result" | "network" | "target";

export type CustomerStoryKpi = {
  id: string;
  label: string;
  value: string | null;
  definition: string;
  measurementPeriod: string | null;
  dataSource: string | null;
  verificationStatus: VerificationStatus;
  featured: boolean;
  primary: boolean;
  kind: KpiKind;
};

export type CustomerStoryImage = {
  src: string;
  alt: string;
};

export type CustomerStoryTestimonial = {
  quote: string;
  attribution: string;
  role: string | null;
};

export type CustomerStory = {
  slug: string;
  path: string;
  publicationStatus: PublicationStatus;
  publicationAuthorized: boolean;
  customerName: string;
  projectName: string | null;
  displayName: string;
  logoSrc: string;
  logoAlt: string;
  relationshipType: RelationshipType;
  industry: string;
  headline: string | null;
  overview: string | null;
  overviewParagraphs: string[];
  platformRole: string | null;
  challenge: string | null;
  solution: string | null;
  capabilities: string[];
  results: string | null;
  kpis: CustomerStoryKpi[];
  testimonial: CustomerStoryTestimonial | null;
  images: CustomerStoryImage[];
  seoTitle: string;
  seoDescription: string;
  featuredOnHomepage: boolean;
};

const FOUNDER_CONFIRMED_SOURCE = "Founder-confirmed customer metrics";
const CUMULATIVE_SINCE_LAUNCH = "Cumulative since project launch";

function draftKpi(
  id: string,
  label: string,
  value: string | null,
  definition: string,
  options: {
    featured?: boolean;
    primary?: boolean;
    kind?: KpiKind;
    measurementPeriod?: string | null;
    verified?: boolean;
  } = {},
): CustomerStoryKpi {
  return {
    id,
    label,
    value,
    definition,
    measurementPeriod: options.measurementPeriod ?? (value ? CUMULATIVE_SINCE_LAUNCH : null),
    dataSource: value ? FOUNDER_CONFIRMED_SOURCE : null,
    verificationStatus: options.verified || value ? "verified" : "pending",
    featured: options.featured ?? false,
    primary: options.primary ?? false,
    kind: options.kind ?? "result",
  };
}

export const customerStories: CustomerStory[] = [
  {
    slug: "brisa",
    path: "/customer-stories/brisa",
    publicationStatus: "approved",
    publicationAuthorized: true,
    customerName: "Grupo BRISA",
    projectName: "Impact+",
    displayName: "Grupo BRISA / Impact+",
    logoSrc: "/logos/trusted/v1/brisa.png",
    logoAlt: "Grupo BRISA logo",
    relationshipType: "customer",
    industry: "Corporate Volunteering & Social Impact",
    headline: "Connecting an entire corporate group through social impact.",
    overview:
      "Impact+ is Grupo Brisa's digital infrastructure for social impact. Across the group, it connects employees, partner nonprofits and the causes that matter to the communities Brisa serves.",
    overviewParagraphs: [
      "Impact+ is Grupo Brisa's digital infrastructure for social impact. Across the group, it connects employees, partner nonprofits and the causes that matter to the communities Brisa serves.",
      "Employees join volunteering missions, partner organizations deliver activities on the ground, and internal teams can create their own impact programmes.",
      "Activity is monitored and consolidated into automated reports, providing visibility into beneficiaries, causes, participation and partnerships across a shared group-wide programme.",
    ],
    platformRole:
      "Impact+ is Grupo Brisa's digital infrastructure for social impact. Activity is monitored and consolidated into automated reports, providing visibility into beneficiaries, causes, participation and partnerships across a shared group-wide programme.",
    challenge: null,
    solution: null,
    capabilities: [
      "Employee volunteering missions",
      "Partner nonprofit collaboration",
      "Internal impact programmes",
      "Automated group-wide reporting",
    ],
    results:
      "Confirmed programme figures: 4,837 beneficiaries reached, 50+ partner nonprofits and 17 social causes supported. Beneficiary counts are reported by social organizations through the platform, cumulative since project launch, and are not presented as deduplicated individuals or as outcomes delivered by Coompass alone.",
    kpis: [
      draftKpi(
        "beneficiaries-reached",
        "Beneficiaries reached",
        "4,837",
        "Beneficiaries reported by social organizations through the platform. Cumulative since project launch. This figure is not presented as a count of deduplicated individuals.",
        { featured: true, primary: true, kind: "result" },
      ),
      draftKpi(
        "partner-nonprofits",
        "Partner nonprofits",
        "50+",
        "Partner nonprofit organizations connected to Impact+. Cumulative since project launch.",
        { featured: true, kind: "network" },
      ),
      draftKpi(
        "social-causes-supported",
        "Social causes supported",
        "17",
        "Social causes supported through Impact+ programme activity. Cumulative since project launch.",
        { featured: true, kind: "result" },
      ),
    ],
    testimonial: null,
    images: [],
    seoTitle: "Grupo BRISA Impact+ | Coompass Customer Story",
    seoDescription: "Connecting an entire corporate group through social impact.",
    featuredOnHomepage: true,
  },
  {
    slug: "cruz-vermelha-sonae-sierra",
    path: "/customer-stories/cruz-vermelha-sonae-sierra",
    publicationStatus: "approved",
    publicationAuthorized: true,
    customerName: "Portuguese Red Cross / Sonae Sierra",
    projectName: "Geração Futuro",
    displayName: "Portuguese Red Cross / Sonae Sierra - Geração Futuro",
    logoSrc: "/logos/trusted/cruz-vermelha-portuguesa.png",
    logoAlt: "Portuguese Red Cross logo",
    relationshipType: "project-partner",
    industry: "Cross-organization Collaboration",
    headline: "Connecting volunteers and communities to support the next generation.",
    overview:
      "Geração Futuro is a social impact programme of the Portuguese Red Cross and the shopping centres managed by Sonae Sierra.",
    overviewParagraphs: [
      "Geração Futuro is a social impact programme of the Portuguese Red Cross and the shopping centres managed by Sonae Sierra.",
      "It supports children aged 5 to 12 in vulnerable situations through activities covering mental health, inclusion and diversity, bullying and cyberbullying, wellbeing, basic life support and first aid.",
      "Activities take place in shopping centres, schools and local communities, with young volunteers trained and coordinated by Portuguese Red Cross Youth.",
      "The digital platform supports the operation of the programme. Volunteers can find missions, apply, track participation and record their volunteering hours.",
      "Delegations manage volunteers, publish missions and monitor activities. Programme administrators oversee users, missions, projects and results through dashboards and structured reporting.",
    ],
    platformRole:
      "The digital platform supports the operation of the programme. Volunteers can find missions, apply, track participation and record their volunteering hours. Delegations manage volunteers, publish missions and monitor activities. Programme administrators oversee users, missions, projects and results through dashboards and structured reporting.",
    challenge: null,
    solution: null,
    capabilities: [
      "Volunteer mission discovery and applications",
      "Participation and hours records",
      "Delegation mission management",
      "Dashboards and structured reporting",
    ],
    results:
      "Confirmed programme figures: 1,000+ children reached, 13 shopping centres and 80+ labs delivered. Beneficiary counts are reported by social organizations through the platform, cumulative since project launch, and are not presented as deduplicated individuals or as outcomes delivered by Coompass alone.",
    kpis: [
      draftKpi(
        "children-reached",
        "Children reached",
        "1,000+",
        "Children reached as reported by social organizations through the platform. Cumulative since project launch. This figure is not presented as a count of deduplicated individuals.",
        { featured: true, primary: true, kind: "result" },
      ),
      draftKpi(
        "shopping-centres",
        "Shopping centres",
        "13",
        "Shopping centres managed by Sonae Sierra where programme activity takes place. Cumulative since project launch.",
        { featured: true, kind: "network" },
      ),
      draftKpi(
        "labs",
        "Labs delivered",
        "80+",
        "Labs delivered through the programme. Cumulative since project launch.",
        { featured: true, kind: "result" },
      ),
      draftKpi(
        "children-targeted",
        "Children targeted over two years",
        "6,900",
        "Future programme objective. This is a target, not an achieved result.",
        { kind: "target", measurementPeriod: "Two-year programme objective" },
      ),
    ],
    testimonial: null,
    images: [],
    seoTitle: "Geração Futuro | Portuguese Red Cross and Sonae Sierra | Coompass",
    seoDescription: "Connecting volunteers and communities to support the next generation.",
    featuredOnHomepage: true,
  },
  {
    slug: "grace",
    path: "/customer-stories/grace",
    publicationStatus: "approved",
    publicationAuthorized: true,
    customerName: "GRACE",
    projectName: "Plataforma +Impacto",
    displayName: "GRACE / Plataforma +Impacto",
    logoSrc: "/lovable-uploads/b67bd8ef-4464-49b8-a9ee-eacb70704a06.png",
    logoAlt: "GRACE logo",
    relationshipType: "institutional",
    industry: "Collaborative Impact Ecosystem",
    headline: "Turning corporate intentions into meaningful partnerships.",
    overview:
      "Plataforma +Impacto is GRACE's digital gateway between companies and civil-society organizations.",
    overviewParagraphs: [
      "Plataforma +Impacto is GRACE's digital gateway between companies and civil-society organizations.",
      "Member companies explore a curated catalogue of partners, identify organizations aligned with their social impact goals and submit collaboration requests.",
      "The GRACE team evaluates potential matches based on geography, social cause and the type of action, combining structured matching with human review.",
      "Companies receive proposals containing selected organizations, contacts and collaboration opportunities relevant to their requests.",
      "From the initial idea to the confirmed partnership, requests, matching, proposals and resulting partnerships are managed within one structured process.",
    ],
    platformRole:
      "Plataforma +Impacto is GRACE's digital gateway between companies and civil-society organizations. Member companies explore a curated catalogue of partners, submit collaboration requests and receive proposals. The GRACE team evaluates potential matches based on geography, social cause and the type of action, combining structured matching with human review.",
    challenge: null,
    solution: null,
    capabilities: [
      "Curated partner catalogue",
      "Collaboration requests",
      "Structured matching with human review",
      "Proposal and partnership tracking",
    ],
    results:
      "Confirmed network figures: 379 member companies with platform access and 202 nonprofit partners. All GRACE member companies have access to the platform through the GRACE hub. These figures are not presented as active users, paying customers or registered platform users. The 202 nonprofits are GRACE social partners available for potential collaboration with member companies.",
    kpis: [
      draftKpi(
        "member-companies-with-platform-access",
        "Member companies with platform access",
        "379",
        "GRACE member companies with access to the platform through the GRACE hub. Cumulative since project launch. This figure is not presented as active users, paying customers or registered platform users.",
        { featured: true, primary: true, kind: "network" },
      ),
      draftKpi(
        "nonprofit-partners",
        "Nonprofit partners",
        "202",
        "GRACE social partners available for potential collaboration with member companies. Cumulative since project launch. This is network size, not a count of completed partnerships.",
        { featured: true, kind: "network" },
      ),
    ],
    testimonial: null,
    images: [],
    seoTitle: "GRACE Plataforma +Impacto | Coompass Customer Story",
    seoDescription: "Turning corporate intentions into meaningful partnerships.",
    featuredOnHomepage: true,
  },
  {
    slug: "iseg",
    path: "/customer-stories/iseg",
    publicationStatus: "draft",
    publicationAuthorized: false,
    customerName: "ISEG",
    projectName: "Civic Scholar Programme",
    displayName: "ISEG / Civic Scholar Programme",
    logoSrc: "/logos/trusted/v1/iseg.png",
    logoAlt: "ISEG logo",
    relationshipType: "institutional",
    industry: "Higher education",
    headline: null,
    overview:
      "ISEG publicly describes Coompass as the technology platform supporting its Civic Scholar Programme for civic engagement and recognition.",
    overviewParagraphs: [
      "ISEG publicly describes Coompass as the technology platform supporting its Civic Scholar Programme for civic engagement and recognition.",
    ],
    platformRole: null,
    challenge: null,
    solution: null,
    capabilities: [
      "Student participation tracking",
      "Partner collaboration",
      "Volunteering hours",
      "Impact reporting",
    ],
    results: null,
    kpis: [
      draftKpi("registered-community-members", "Registered community members", null, "Students or community members registered in the programme.", { featured: true }),
      draftKpi("active-participants", "Active participants", null, "Registered members with recorded participation in the measurement period.", { featured: true }),
      draftKpi("volunteering-hours", "Volunteering hours", null, "Recorded volunteering hours in the measurement period.", { featured: true }),
      draftKpi("partner-organizations", "Partner organizations", null, "Organizations connected to programme activities."),
      draftKpi("volunteering-opportunities", "Volunteering opportunities", null, "Opportunities made available to participants."),
      draftKpi("completed-activities", "Completed activities", null, "Activities marked as completed in the measurement period."),
    ],
    testimonial: null,
    images: [],
    seoTitle: "ISEG Civic Scholar Programme | Coompass Customer Story",
    seoDescription: "How ISEG uses Coompass to coordinate social engagement in higher education.",
    featuredOnHomepage: false,
  },
];

export function isStoryPublic(story: CustomerStory): boolean {
  return story.publicationStatus === "approved" && story.publicationAuthorized;
}

export function getVisibleCustomerStories(locale: SiteLocale = "en"): CustomerStory[] {
  const stories = canReviewUnpublishedContent() ? customerStories : customerStories.filter(isStoryPublic);
  return stories.map((story) => localizeCustomerStory(story, locale));
}

export function getCustomerStoryBySlug(slug: string, locale: SiteLocale = "en"): CustomerStory | undefined {
  return getVisibleCustomerStories(locale).find((story) => story.slug === slug);
}

export function getPublishedCustomerStories(locale: SiteLocale = "en"): CustomerStory[] {
  return customerStories.filter(isStoryPublic).map((story) => localizeCustomerStory(story, locale));
}

export function getFeaturedHomepageStories(locale: SiteLocale = "en"): CustomerStory[] {
  return getVisibleCustomerStories(locale).filter((story) => story.featuredOnHomepage);
}

export function getFeaturedKpis(story: CustomerStory): CustomerStoryKpi[] {
  return story.kpis.filter((kpi) => kpi.featured && kpi.kind !== "target").slice(0, 3);
}

export function getFutureTargets(story: CustomerStory): CustomerStoryKpi[] {
  return story.kpis.filter((kpi) => kpi.kind === "target");
}

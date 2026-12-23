import { SOLUTION_PAGES_PT } from "@/content/solutionPages.pt";

export type SolutionFaq = {
  question: string;
  answer: string;
};

export type SolutionLink = {
  href: string;
  label: string;
};

export type SolutionEvidence = {
  storyPath: string;
  storyLabel: string;
  summary: string;
  metrics: { value: string; label: string; note: string }[];
};

export type SolutionPageContent = {
  slug: string;
  path: string;
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  definition: string;
  audience: string;
  problemsTitle: string;
  problems: { title: string; body: string }[];
  approachTitle: string;
  approach: string[];
  capabilitiesTitle: string;
  capabilities: { title: string; body: string }[];
  useCasesTitle: string;
  useCases: { title: string; body: string }[];
  evidenceTitle: string;
  evidenceIntro: string;
  evidence: SolutionEvidence[];
  faqs: SolutionFaq[];
  relatedLinks: SolutionLink[];
  blogLinks: SolutionLink[];
};

export const SOLUTION_PAGES: SolutionPageContent[] = [
  {
    slug: "corporate-volunteering",
    path: "/solutions/corporate-volunteering",
    navLabel: "Corporate Volunteering",
    seoTitle: "Corporate Volunteering Software | Coompass",
    seoDescription:
      "Run employee volunteering programmes with clearer missions, participation records and partner coordination. Book a Coompass demo.",
    eyebrow: "Corporate volunteering",
    h1: "Corporate volunteering software for employee programmes",
    definition:
      "Coompass is corporate volunteering software for companies that want employees to take part in structured social initiatives, with missions, participation records and partner coordination in one place.",
    audience:
      "It is built for CSR, ESG, Sustainability, HR, People & Culture and Social Impact teams that need to run volunteering as an operating programme, rather than as a series of disconnected events.",
    problemsTitle: "Problems this solution addresses",
    problems: [
      {
        title: "Programmes live in spreadsheets and email",
        body: "Teams struggle to see which missions are open, who registered and what was delivered across offices or group companies.",
      },
      {
        title: "Employees cannot find relevant opportunities",
        body: "Without a shared catalogue of missions, participation depends on informal invitations and last-minute coordination.",
      },
      {
        title: "Partner delivery is hard to follow",
        body: "CSR teams need a clearer view of nonprofit collaboration, causes supported and activity completed with partners.",
      },
      {
        title: "Leadership asks for evidence, not anecdotes",
        body: "People and sustainability leads need participation, hours and programme activity they can share internally.",
      },
    ],
    approachTitle: "How Coompass supports corporate volunteering",
    approach: [
      "Companies can create volunteering missions, invite employees to take part and keep participation in a shared record.",
      "Partner nonprofits can collaborate on delivery, while internal teams retain visibility of activity across the programme.",
      "Dashboards and structured reports help teams review participation, causes and partnerships without rebuilding the story from scattered files.",
    ],
    capabilitiesTitle: "Verified capabilities",
    capabilities: [
      {
        title: "Employee volunteering missions",
        body: "Publish missions and give employees a way to discover opportunities and register participation.",
      },
      {
        title: "Partner nonprofit collaboration",
        body: "Coordinate activities with social organizations involved in programme delivery.",
      },
      {
        title: "Internal impact programmes",
        body: "Let internal teams create and run their own impact initiatives inside the same operating structure.",
      },
      {
        title: "Participation and reporting",
        body: "Monitor activity and consolidate records into reports covering participation, causes and partnerships.",
      },
    ],
    useCasesTitle: "Practical use cases",
    useCases: [
      {
        title: "Group-wide employee volunteering",
        body: "A corporate group can connect employees, partner nonprofits and causes across companies in one programme.",
      },
      {
        title: "Local team volunteering days",
        body: "HR and CSR teams can open missions for specific sites, track who joined and keep a record of what was delivered.",
      },
      {
        title: "Ongoing cause programmes",
        body: "Teams can run recurring initiatives with partners instead of treating volunteering as a single annual event.",
      },
    ],
    evidenceTitle: "Customer evidence",
    evidenceIntro:
      "Grupo BRISA uses Coompass as the digital infrastructure for Impact+, its group-wide social impact programme.",
    evidence: [
      {
        storyPath: "/customer-stories/brisa",
        storyLabel: "Grupo BRISA / Impact+",
        summary:
          "Impact+ connects employees, partner nonprofits and the causes that matter to the communities Brisa serves. Employees join volunteering missions, partner organizations deliver activities, and internal teams can create their own impact programmes.",
        metrics: [
          {
            value: "4,837",
            label: "Beneficiaries reached",
            note: "Reported by social organizations through the platform. Cumulative since project launch. Not a count of deduplicated individuals.",
          },
          {
            value: "50+",
            label: "Partner nonprofits",
            note: "Partner nonprofit organizations connected to Impact+. Cumulative since project launch.",
          },
          {
            value: "17",
            label: "Social causes supported",
            note: "Social causes supported through Impact+ programme activity. Cumulative since project launch.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What is corporate volunteering software?",
        answer:
          "It is a platform that helps a company publish volunteering opportunities, register employee participation and keep programme records with partner organizations.",
      },
      {
        question: "Who uses Coompass for corporate volunteering?",
        answer:
          "CSR, ESG, Sustainability, HR, People & Culture and Social Impact teams use it to run employee volunteering and keep structured participation records.",
      },
      {
        question: "Does Coompass replace nonprofit partners?",
        answer:
          "No. Partner organizations still deliver activities. Coompass helps the company coordinate missions, participation and reporting around that collaboration.",
      },
      {
        question: "Can the information support ESG or sustainability reporting?",
        answer:
          "Yes, as a downstream use. Coompass generates social impact data and evidence, such as participation and programme activity, that can support broader sustainability and ESG reporting. It is not ESG compliance software.",
      },
    ],
    relatedLinks: [
      { href: "/personas/companies", label: "Social impact management for companies" },
      { href: "/solutions/volunteer-management", label: "Volunteer management software" },
      { href: "/solutions/nonprofit-partnerships", label: "Nonprofit partnership software" },
      { href: "/pricing", label: "Plans and pricing" },
      { href: "/customer-stories/brisa", label: "Grupo BRISA / Impact+ customer story" },
    ],
    blogLinks: [
      { href: "/blog/the-rise-of-impactful-volunteering", label: "The Rise of Impactful Volunteering" },
      {
        href: "/blog/route-to-impact-a-successful-testbed-collaboration-with-grupo-brisa",
        label: "Route to Impact: collaboration with Grupo BRISA",
      },
    ],
  },
  {
    slug: "social-impact-management",
    path: "/solutions/social-impact-management",
    navLabel: "Social Impact Management",
    seoTitle: "Social Impact Management Software | Coompass",
    seoDescription:
      "Manage social impact initiatives, people, partners and programme records in one operating platform. For companies, nonprofits and institutions.",
    eyebrow: "Social impact management",
    h1: "Social impact management software for programmes and partners",
    definition:
      "Coompass is social impact management software that helps organizations plan initiatives, engage people, coordinate partners and keep structured records of programme activity.",
    audience:
      "It serves companies, nonprofits, universities, municipalities, foundations and other organizations that manage social impact programmes across teams or sectors.",
    problemsTitle: "Problems this solution addresses",
    problems: [
      {
        title: "Initiatives are scattered across teams",
        body: "Volunteering, partnerships and internal programmes often sit in separate files, with no shared view of what is running.",
      },
      {
        title: "Cross-sector work is hard to coordinate",
        body: "Companies, nonprofits and institutions need a common place to follow missions, participation and partner activity.",
      },
      {
        title: "Operational follow-up depends on manual chasing",
        body: "Without structured workflows, teams spend time reconstructing who took part and what was delivered.",
      },
      {
        title: "Stakeholders need a clearer operating picture",
        body: "Leaders ask for programme visibility, not only a year-end narrative.",
      },
    ],
    approachTitle: "How Coompass supports social impact management",
    approach: [
      "Organizations can centralize initiatives, missions and partner collaboration in one platform.",
      "People can discover opportunities, apply or register, and keep participation records.",
      "Programme teams can monitor activity and produce structured updates for internal and external audiences.",
    ],
    capabilitiesTitle: "Verified capabilities",
    capabilities: [
      {
        title: "Initiative and mission management",
        body: "Create and follow programmes, projects and missions with clearer operational records.",
      },
      {
        title: "People engagement",
        body: "Give employees, volunteers or community participants a way to find missions and record participation.",
      },
      {
        title: "Partner coordination",
        body: "Connect companies, nonprofits and institutional teams around shared programme activity.",
      },
      {
        title: "Dashboards and structured reporting",
        body: "Review users, missions, projects and results through dashboards and structured reports.",
      },
    ],
    useCasesTitle: "Practical use cases",
    useCases: [
      {
        title: "Corporate social impact operations",
        body: "A company or group can run volunteering, partner work and internal programmes from one operating view.",
      },
      {
        title: "Institutional programmes",
        body: "Universities, municipalities and foundations can coordinate initiatives, partners and participation records.",
      },
      {
        title: "Cross-organization programmes",
        body: "A programme involving a nonprofit and a corporate partner can keep missions, volunteers and results in one process.",
      },
    ],
    evidenceTitle: "Customer evidence",
    evidenceIntro:
      "Approved stories show Coompass used as operating infrastructure for corporate, nonprofit and institutional programmes.",
    evidence: [
      {
        storyPath: "/customer-stories/brisa",
        storyLabel: "Grupo BRISA / Impact+",
        summary:
          "Impact+ is Grupo Brisa's digital infrastructure for social impact, connecting employees, partner nonprofits and causes across the group.",
        metrics: [
          {
            value: "4,837",
            label: "Beneficiaries reached",
            note: "Reported by social organizations through the platform. Cumulative since project launch. Not a count of deduplicated individuals.",
          },
          {
            value: "50+",
            label: "Partner nonprofits",
            note: "Partner nonprofit organizations connected to Impact+. Cumulative since project launch.",
          },
        ],
      },
      {
        storyPath: "/customer-stories/cruz-vermelha-sonae-sierra",
        storyLabel: "Portuguese Red Cross / Sonae Sierra - Geração Futuro",
        summary:
          "The digital platform supports programme operations: volunteers find missions, apply, track participation and record hours. Delegations manage volunteers and missions. Administrators oversee users, missions, projects and results.",
        metrics: [
          {
            value: "1,000+",
            label: "Children reached",
            note: "Reported by social organizations through the platform. Cumulative since project launch. Not a count of deduplicated individuals.",
          },
          {
            value: "80+",
            label: "Labs delivered",
            note: "Labs delivered through the programme. Cumulative since project launch.",
          },
        ],
      },
      {
        storyPath: "/customer-stories/grace",
        storyLabel: "GRACE / Plataforma +Impacto",
        summary:
          "Plataforma +Impacto is GRACE's digital gateway between companies and civil-society organizations. Member companies explore a curated catalogue, submit collaboration requests and receive proposals.",
        metrics: [
          {
            value: "379",
            label: "Member companies with platform access",
            note: "GRACE member companies with access through the GRACE hub. Not presented as active users, paying customers or registered platform users.",
          },
          {
            value: "202",
            label: "Nonprofit partners",
            note: "GRACE social partners available for potential collaboration. This is network size, not a count of completed partnerships.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What is social impact management software?",
        answer:
          "It is software that helps an organization run social initiatives, coordinate the people and partners involved, and keep structured records of programme activity.",
      },
      {
        question: "Is Coompass only for companies?",
        answer:
          "No. Companies are a core commercial audience. Nonprofits, universities, municipalities and foundations can also use Coompass to coordinate programmes, partners and reporting.",
      },
      {
        question: "How is this different from the Companies page?",
        answer:
          "The Companies page describes Coompass for company teams. This page explains the social impact management use case across organizations that need to operate programmes, people and partners together.",
      },
      {
        question: "Does Coompass provide ESG compliance software?",
        answer:
          "No. Coompass provides operational technology for social impact programmes. The resulting data and evidence can support broader sustainability and ESG reporting, particularly the social dimension.",
      },
    ],
    relatedLinks: [
      { href: "/services", label: "Platform services overview" },
      { href: "/personas/companies", label: "Solutions for companies" },
      { href: "/personas/nonprofits", label: "Solutions for nonprofits" },
      { href: "/personas/municipalities", label: "Solutions for municipalities" },
      { href: "/pricing", label: "Plans and pricing" },
      { href: "/customer-stories", label: "Customer stories" },
    ],
    blogLinks: [
      {
        href: "/blog/empowering-an-entire-ecosystem-onboarding-ngos-companies-and-their-workforce",
        label: "Empowering an entire ecosystem",
      },
      { href: "/blog/the-challenge-the-problem-the-solution", label: "The Challenge, The Problem, The Solution" },
    ],
  },
  {
    slug: "social-impact-reporting",
    path: "/solutions/social-impact-reporting",
    navLabel: "Social Impact Reporting",
    seoTitle: "Social Impact Measurement & Reporting | Coompass",
    seoDescription:
      "Measure volunteering hours, participation, beneficiaries, causes and partnerships, and produce structured social impact reports. Not ESG compliance software.",
    eyebrow: "Social Impact Measurement & Reporting",
    h1: "Social Impact Measurement & Reporting",
    definition:
      "Coompass helps organizations measure social impact activity and produce structured reports from programme records, including participation, volunteering hours, beneficiaries, causes and partnerships.",
    audience:
      "It is for CSR, Sustainability, Social Impact and programme teams that need reliable social data for internal reviews and external communication. Coompass helps organizations generate the social impact data and evidence that can support broader sustainability and ESG reporting efforts.",
    problemsTitle: "Problems this solution addresses",
    problems: [
      {
        title: "Impact figures are rebuilt at the last minute",
        body: "Teams collect hours, attendance and partner updates from different sources when a report is due.",
      },
      {
        title: "Indicators are mixed without definitions",
        body: "Beneficiaries, access figures and future targets are easy to confuse unless each metric keeps its meaning.",
      },
      {
        title: "Programme activity is hard to evidence",
        body: "Stakeholders ask what was delivered, who took part and which causes or partners were involved.",
      },
      {
        title: "Reporting is treated as a compliance product",
        body: "Many tools promise regulatory coverage. Buyers still need operational records of social programmes first.",
      },
    ],
    approachTitle: "How Coompass supports measurement and reporting",
    approach: [
      "Activity recorded in missions, participation and partner collaboration becomes the source for dashboards and structured reports.",
      "Teams can review volunteering hours, participation, programme outcomes and partnership activity without assembling the record by hand.",
      "The resulting information can support internal reporting and broader sustainability or ESG processes. Coompass does not certify, guarantee or automate regulatory compliance.",
    ],
    capabilitiesTitle: "Verified capabilities",
    capabilities: [
      {
        title: "Social impact indicators",
        body: "Track programme indicators such as participation, causes supported and reported beneficiaries.",
      },
      {
        title: "Volunteering hours and participation",
        body: "Keep records of who took part and the volunteering hours recorded against missions.",
      },
      {
        title: "Reported beneficiaries reached",
        body: "Capture beneficiary figures reported by social organizations through the platform, with the published definition of each metric.",
      },
      {
        title: "Causes, partnerships and programme outcomes",
        body: "Report social causes supported, nonprofit partnerships and programme activity for internal and external audiences.",
      },
    ],
    useCasesTitle: "Practical use cases",
    useCases: [
      {
        title: "Internal programme reviews",
        body: "CSR and Social Impact teams can share participation, hours and partnership activity with leadership.",
      },
      {
        title: "Partner and sponsor updates",
        body: "Programme administrators can use dashboards and structured reports to explain what was delivered.",
      },
      {
        title: "Support for broader sustainability reporting",
        body: "Social data generated in Coompass can inform the social dimension of wider sustainability and ESG reporting prepared elsewhere.",
      },
    ],
    evidenceTitle: "Customer evidence",
    evidenceIntro:
      "Published metrics keep their original meaning. Reported beneficiaries, network access figures and future targets are not interchangeable.",
    evidence: [
      {
        storyPath: "/customer-stories/brisa",
        storyLabel: "Grupo BRISA / Impact+",
        summary:
          "Activity is monitored and consolidated into automated reports, with visibility into beneficiaries, causes, participation and partnerships.",
        metrics: [
          {
            value: "4,837",
            label: "Beneficiaries reached",
            note: "Reported by social organizations through the platform. Cumulative since project launch. Not a count of deduplicated individuals, and not an outcome delivered by Coompass alone.",
          },
          {
            value: "17",
            label: "Social causes supported",
            note: "Social causes supported through Impact+ programme activity. Cumulative since project launch.",
          },
        ],
      },
      {
        storyPath: "/customer-stories/cruz-vermelha-sonae-sierra",
        storyLabel: "Portuguese Red Cross / Sonae Sierra - Geração Futuro",
        summary:
          "Programme administrators oversee users, missions, projects and results through dashboards and structured reporting.",
        metrics: [
          {
            value: "1,000+",
            label: "Children reached",
            note: "Reported by social organizations through the platform. Cumulative since project launch. Not a count of deduplicated individuals.",
          },
          {
            value: "6,900",
            label: "Children targeted over two years",
            note: "Future programme objective. This is a target, not an achieved result.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What does social impact measurement and reporting cover in Coompass?",
        answer:
          "It covers structured records of programme activity, including volunteering hours, participation, reported beneficiaries, social causes, nonprofit partnerships and outcomes that teams can use in internal and external reporting.",
      },
      {
        question: "Is Coompass an ESG or CSRD compliance platform?",
        answer:
          "No. Coompass is not an ESG compliance platform, regulatory reporting solution, CSRD compliance tool or ESG certification provider. It provides operational technology for social impact programmes.",
      },
      {
        question: "Can Coompass data support sustainability reporting?",
        answer:
          "Yes. Coompass helps organizations generate the social impact data and evidence that can support broader sustainability and ESG reporting efforts, particularly the social dimension. That is a downstream use of the information, not a compliance product.",
      },
      {
        question: "How should beneficiary figures be read?",
        answer:
          "Published beneficiary counts are reported by social organizations through the platform, cumulative since project launch. They are not presented as deduplicated individuals or as outcomes delivered by Coompass alone.",
      },
    ],
    relatedLinks: [
      { href: "/solutions/social-impact-management", label: "Social impact management software" },
      { href: "/personas/investors-stakeholders", label: "Information for investors and stakeholders" },
      { href: "/pricing", label: "Plans and pricing" },
      { href: "/customer-stories", label: "Customer stories" },
      { href: "/customer-stories/brisa", label: "Grupo BRISA / Impact+ reporting example" },
    ],
    blogLinks: [
      { href: "/blog/the-esg-reporting-countdown-a-detailed-overview", label: "The ESG Reporting Countdown" },
      { href: "/blog/why-esg-adoption-is-here", label: "Why ESG Adoption Is Here" },
    ],
  },
  {
    slug: "nonprofit-partnerships",
    path: "/solutions/nonprofit-partnerships",
    navLabel: "Nonprofit Partnerships",
    seoTitle: "Nonprofit Partnership Software | Coompass",
    seoDescription:
      "Help companies and institutions find, request and coordinate collaboration with nonprofit partners. See how GRACE uses Plataforma +Impacto.",
    eyebrow: "Nonprofit partnerships",
    h1: "Nonprofit partnership software for companies and social programmes",
    definition:
      "Coompass supports nonprofit partnership work by helping organizations explore collaboration opportunities, submit requests and keep partnership activity in a structured process.",
    audience:
      "It is for CSR, Social Impact and partnership teams in companies, and for networks or institutions that connect member organizations with social partners.",
    problemsTitle: "Problems this solution addresses",
    problems: [
      {
        title: "Partner search is informal",
        body: "Companies often rely on personal networks to find social organizations aligned with geography, cause or type of action.",
      },
      {
        title: "Requests and follow-up are fragmented",
        body: "Collaboration ideas, introductions and confirmed partnerships can sit in separate inboxes.",
      },
      {
        title: "Networks need a shared catalogue",
        body: "Membership organizations need a structured way for companies to explore partners without treating access as completed collaboration.",
      },
      {
        title: "Delivery still needs operational follow-through",
        body: "After a partnership starts, teams need visibility of missions, participation and programme activity.",
      },
    ],
    approachTitle: "How Coompass supports nonprofit partnerships",
    approach: [
      "Organizations can keep partner collaboration inside the same platform used for missions and programme records.",
      "Where a curated catalogue is part of the programme, companies can explore partners, submit collaboration requests and receive proposals.",
      "Confirmed work can then continue through volunteering missions, participation records and reporting.",
    ],
    capabilitiesTitle: "Verified capabilities",
    capabilities: [
      {
        title: "Partner collaboration",
        body: "Coordinate initiatives with nonprofit partners involved in programme delivery.",
      },
      {
        title: "Curated partner catalogue",
        body: "In Plataforma +Impacto, member companies explore a catalogue of partners aligned with social impact goals.",
      },
      {
        title: "Collaboration requests and proposals",
        body: "Companies can submit requests and receive proposals with selected organizations, contacts and collaboration opportunities.",
      },
      {
        title: "Partnership tracking",
        body: "Requests, matching, proposals and resulting partnerships can be followed in one structured process.",
      },
    ],
    useCasesTitle: "Practical use cases",
    useCases: [
      {
        title: "Company partner discovery",
        body: "A CSR team can look for social organizations aligned with cause, geography and the type of action it wants to support.",
      },
      {
        title: "Membership network collaboration",
        body: "An institutional network can give member companies access to social partners and a structured request process.",
      },
      {
        title: "From partnership to programme delivery",
        body: "After a partner is identified, teams can run missions and keep participation records with that organization.",
      },
    ],
    evidenceTitle: "Customer evidence",
    evidenceIntro:
      "GRACE / Plataforma +Impacto is the approved partnership story. Access and network figures are not active-user counts.",
    evidence: [
      {
        storyPath: "/customer-stories/grace",
        storyLabel: "GRACE / Plataforma +Impacto",
        summary:
          "Plataforma +Impacto is GRACE's digital gateway between companies and civil-society organizations. Member companies explore a curated catalogue, submit collaboration requests and receive proposals. The GRACE team evaluates matches by geography, social cause and type of action, combining structured matching with human review.",
        metrics: [
          {
            value: "379",
            label: "Member companies with platform access",
            note: "GRACE member companies with access through the GRACE hub. Not presented as active users, paying customers or registered platform users.",
          },
          {
            value: "202",
            label: "Nonprofit partners",
            note: "GRACE social partners available for potential collaboration. This is network size, not a count of completed partnerships.",
          },
        ],
      },
      {
        storyPath: "/customer-stories/brisa",
        storyLabel: "Grupo BRISA / Impact+",
        summary:
          "Impact+ connects employees with partner nonprofits that deliver activities on the ground.",
        metrics: [
          {
            value: "50+",
            label: "Partner nonprofits",
            note: "Partner nonprofit organizations connected to Impact+. Cumulative since project launch.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What is nonprofit partnership software?",
        answer:
          "It helps organizations find or coordinate social partners, manage collaboration requests and keep partnership activity connected to programme delivery.",
      },
      {
        question: "Is this page for nonprofits looking for a management tool?",
        answer:
          "Nonprofits can use Coompass to coordinate programmes and volunteers. This page is aimed at companies, networks and institutions that need to structure collaboration with nonprofit partners.",
      },
      {
        question: "Do 379 GRACE member companies mean 379 active users?",
        answer:
          "No. The published figure is member companies with platform access through the GRACE hub. It is not presented as active users, paying customers or registered platform users.",
      },
      {
        question: "Does Coompass guarantee a completed partnership?",
        answer:
          "No. The platform supports discovery, requests, proposals and tracking. Matching in Plataforma +Impacto also includes human review by the GRACE team.",
      },
    ],
    relatedLinks: [
      { href: "/personas/nonprofits", label: "Coompass for nonprofit organizations" },
      { href: "/personas/companies", label: "Coompass for companies" },
      { href: "/solutions/corporate-volunteering", label: "Corporate volunteering software" },
      { href: "/pricing", label: "Plans and pricing" },
      { href: "/customer-stories/grace", label: "GRACE / Plataforma +Impacto customer story" },
    ],
    blogLinks: [
      { href: "/blog/coompass-joins-grace-empresas-responsaveis", label: "Coompass Joins GRACE" },
      {
        href: "/blog/spotlight-on-impact-meet-inspiring-social-organizations-lisbon-project",
        label: "Spotlight On Impact: Lisbon Project",
      },
    ],
  },
  {
    slug: "volunteer-management",
    path: "/solutions/volunteer-management",
    navLabel: "Volunteer Management",
    seoTitle: "Volunteer Management Software | Coompass",
    seoDescription:
      "Coordinate volunteer missions, applications, participation and hours for nonprofits, institutions and programme teams. Book a Coompass demo.",
    eyebrow: "Volunteer management",
    h1: "Volunteer management software for missions, participation and hours",
    definition:
      "Coompass is volunteer management software that helps programme teams publish missions, receive applications, follow participation and record volunteering hours.",
    audience:
      "It is for nonprofit, institutional and programme teams that coordinate volunteers, including cross-organization programmes. Corporate volunteering focuses on employee programmes; this page focuses on volunteer operations.",
    problemsTitle: "Problems this solution addresses",
    problems: [
      {
        title: "Volunteer coordination is manual",
        body: "Teams manage applications, attendance and hours in separate lists, which makes follow-up slow.",
      },
      {
        title: "Volunteers cannot see open missions clearly",
        body: "Without a shared mission list, people miss opportunities or apply through informal channels.",
      },
      {
        title: "Local teams and central administrators need different views",
        body: "Delegations manage day-to-day volunteers and missions, while administrators need users, projects and results.",
      },
      {
        title: "Hours and participation are hard to evidence later",
        body: "Programme leads need records they can use for operations and reporting, not only a final headcount.",
      },
    ],
    approachTitle: "How Coompass supports volunteer management",
    approach: [
      "Volunteers can find missions, apply, track participation and record hours.",
      "Local teams can manage volunteers, publish missions and monitor activities.",
      "Programme administrators can oversee users, missions, projects and results through dashboards and structured reporting.",
    ],
    capabilitiesTitle: "Verified capabilities",
    capabilities: [
      {
        title: "Mission discovery and applications",
        body: "Publish missions so volunteers can find opportunities and apply.",
      },
      {
        title: "Participation and hours records",
        body: "Keep a record of participation and volunteering hours against programme activity.",
      },
      {
        title: "Local mission management",
        body: "Let delegations or local teams manage volunteers, publish missions and monitor activities.",
      },
      {
        title: "Programme dashboards",
        body: "Give administrators visibility of users, missions, projects and results.",
      },
    ],
    useCasesTitle: "Practical use cases",
    useCases: [
      {
        title: "Nonprofit volunteer operations",
        body: "A social organization can publish missions, follow applications and keep hours records for its programmes.",
      },
      {
        title: "Youth volunteer programmes",
        body: "A programme such as Geração Futuro can coordinate trained volunteers across shopping centres, schools and communities.",
      },
      {
        title: "Institutional volunteering",
        body: "Universities or foundations can keep student or community participation and hours in one operational record.",
      },
    ],
    evidenceTitle: "Customer evidence",
    evidenceIntro:
      "Geração Futuro is the approved volunteer-operations story. The 6,900 figure is a future target, not an achieved result.",
    evidence: [
      {
        storyPath: "/customer-stories/cruz-vermelha-sonae-sierra",
        storyLabel: "Portuguese Red Cross / Sonae Sierra - Geração Futuro",
        summary:
          "Geração Futuro supports children aged 5 to 12 in vulnerable situations. Young volunteers are trained and coordinated by Portuguese Red Cross Youth. Volunteers find missions, apply, track participation and record hours. Delegations manage volunteers and missions.",
        metrics: [
          {
            value: "1,000+",
            label: "Children reached",
            note: "Reported by social organizations through the platform. Cumulative since project launch. Not a count of deduplicated individuals.",
          },
          {
            value: "13",
            label: "Shopping centres",
            note: "Shopping centres managed by Sonae Sierra where programme activity takes place. Cumulative since project launch.",
          },
          {
            value: "80+",
            label: "Labs delivered",
            note: "Labs delivered through the programme. Cumulative since project launch.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What is volunteer management software?",
        answer:
          "It helps a programme team publish missions, manage applications, follow participation and record volunteering hours.",
      },
      {
        question: "How is this different from corporate volunteering?",
        answer:
          "Corporate volunteering focuses on employee programmes inside a company. Volunteer management focuses on coordinating volunteers, missions and hours for nonprofits, institutions and programme operators.",
      },
      {
        question: "Can volunteers record their own hours?",
        answer:
          "Yes. In the Geração Futuro programme, volunteers can find missions, apply, track participation and record their volunteering hours.",
      },
      {
        question: "Is the 6,900 children figure an achieved result?",
        answer:
          "No. 6,900 children targeted over two years is a future programme objective. The achieved figure published for the story is 1,000+ children reached, as reported by social organizations through the platform.",
      },
    ],
    relatedLinks: [
      { href: "/personas/nonprofits", label: "Coompass for nonprofit organizations" },
      { href: "/for-volunteers", label: "Volunteering information for individuals" },
      { href: "/solutions/corporate-volunteering", label: "Corporate volunteering software" },
      { href: "/pricing", label: "Plans and pricing" },
      {
        href: "/customer-stories/cruz-vermelha-sonae-sierra",
        label: "Geração Futuro customer story",
      },
    ],
    blogLinks: [
      { href: "/blog/the-rise-of-impactful-volunteering", label: "The Rise of Impactful Volunteering" },
      {
        href: "/blog/spotlight-on-impact-meet-inspiring-social-organizations-pedalar-sem-idade",
        label: "Spotlight On Impact: Pedalar Sem Idade",
      },
    ],
  },
];

export function getSolutionPage(slug: string, locale: "en" | "pt-PT" = "en"): SolutionPageContent | undefined {
  const pages = locale === "pt-PT" ? SOLUTION_PAGES_PT : SOLUTION_PAGES;
  return pages.find((page) => page.slug === slug);
}

export function getSolutionPageByPath(path: string): SolutionPageContent | undefined {
  return [...SOLUTION_PAGES, ...SOLUTION_PAGES_PT].find((page) => page.path === path);
}

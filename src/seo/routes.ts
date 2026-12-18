export const SITE_ORIGIN = "https://coompass.org";
export const OG_IMAGE_URL = "https://i.ibb.co/G43g8L2j/lovable-thumbnail-join-coompass.png";

export type PublicRouteSeo = {
  path: string;
  title: string;
  description: string;
  canonical: string;
  jsonLd: Record<string, unknown>[];
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Coompass",
  url: `${SITE_ORIGIN}/`,
  email: "hello@coompass.org",
};

function webPage(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: "Coompass",
      url: `${SITE_ORIGIN}/`,
    },
  };
}

function route(
  path: string,
  title: string,
  description: string,
  jsonLd: Record<string, unknown>[] = [],
): PublicRouteSeo {
  const canonical = path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
  return {
    path,
    title,
    description,
    canonical,
    jsonLd: [webPage(title, description, canonical), ...jsonLd],
  };
}

export const publicRoutes: PublicRouteSeo[] = [
  route(
    "/",
    "Social Impact Platform for Companies | Coompass",
    "Coompass helps companies organize volunteering, partnerships and impact reporting in one platform.",
    [organization],
  ),
  route(
    "/about-us",
    "About Us - Technology for Social Impact | Coompass",
    "Coompass builds the infrastructure companies use to run social impact operations.",
  ),
  route(
    "/services",
    "Social Impact Management Platform | Coompass",
    "Structure, run and report social impact programs with one operating platform.",
  ),
  route(
    "/pricing",
    "Plans & Pricing | Coompass",
    "Public plans for companies, nonprofits and individuals, with a conversation for company rollouts.",
  ),
  route(
    "/personas/companies",
    "Corporate Volunteering & CSR Platform | Coompass",
    "Run corporate volunteering and employee participation with clearer records and less administration.",
  ),
  route(
    "/personas/nonprofits",
    "Social Impact Platform for Nonprofits | Coompass",
    "Coordinate programs, partners and volunteers with clearer operational records.",
  ),
  route(
    "/personas/universities-schools",
    "Social Impact for Universities & Schools | Coompass",
    "Coordinate student and institutional social impact initiatives, participation and reporting.",
  ),
  route(
    "/personas/municipalities",
    "Community Impact for Municipalities | Coompass",
    "Coordinate local partners and social programs across a territory.",
  ),
  route(
    "/personas/investors-stakeholders",
    "Social Impact for Investors & Stakeholders | Coompass",
    "Give boards and stakeholders a clearer view of social impact programs and participation.",
  ),
  route(
    "/for-companies",
    "Employee Engagement & Impact Programs | Coompass",
    "How companies use Coompass for employee engagement and CSR program management.",
  ),
  route(
    "/for-nonprofits",
    "Nonprofit Programs & Collaboration | Coompass",
    "How nonprofits present programs and connect with companies and volunteers.",
  ),
  route(
    "/for-volunteers",
    "Volunteering Information | Coompass",
    "How individuals can take part in volunteering through Coompass.",
  ),
  route(
    "/help-center",
    "Help Center | Coompass",
    "Support information and a way to contact Coompass.",
  ),
  route(
    "/terms-conditions",
    "Terms & Conditions | Coompass",
    "Terms for using the Coompass website and services.",
  ),
  route(
    "/privacy-policy",
    "Privacy Policy | Coompass",
    "How Coompass describes the handling of personal information on this website.",
  ),
];

export function normalizePublicPath(pathname: string): string {
  const withoutHtml = pathname.endsWith(".html") ? pathname.slice(0, -".html".length) : pathname;
  const collapsed = withoutHtml === "/index" ? "/" : withoutHtml;
  if (collapsed.length > 1 && collapsed.endsWith("/")) return collapsed.slice(0, -1);
  return collapsed || "/";
}

export function getPublicRoute(pathname: string): PublicRouteSeo | undefined {
  const path = normalizePublicPath(pathname);
  return publicRoutes.find((entry) => entry.path === path);
}

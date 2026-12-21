export type ProductShowcaseItem = {
  id: string;
  title: string;
  description: string;
  screenshotSrc: string | null;
  screenshotAlt: string;
};

export const productShowcaseItems: ProductShowcaseItem[] = [
  {
    id: "impact-dashboard",
    title: "Impact Dashboard",
    description:
      "Track participation and social impact activity, then share structured updates with internal stakeholders.",
    screenshotSrc: null,
    screenshotAlt: "Coompass impact dashboard screenshot",
  },
  {
    id: "volunteering-management",
    title: "Volunteering Management",
    description:
      "Organize volunteering initiatives, missions and team activities with clearer ownership and records.",
    screenshotSrc: null,
    screenshotAlt: "Coompass volunteering management screenshot",
  },
  {
    id: "employee-engagement",
    title: "Employee Engagement",
    description:
      "Give employees a clear way to discover opportunities and register participation in one place.",
    screenshotSrc: null,
    screenshotAlt: "Coompass employee engagement screenshot",
  },
  {
    id: "partner-collaboration",
    title: "Partner Collaboration",
    description:
      "Coordinate with nonprofit partners and keep partnership activity visible to the teams involved.",
    screenshotSrc: null,
    screenshotAlt: "Coompass partner collaboration screenshot",
  },
];

export type CredibilityGroupId = "featured-projects" | "brisa-companies";

export type CredibilityLogo = {
  src: string;
  alt: string;
  name: string;
  group: CredibilityGroupId;
  className?: string;
};

export const credibilityGroups: { id: CredibilityGroupId; label: string }[] = [
  { id: "featured-projects", label: "Featured projects" },
  { id: "brisa-companies", label: "Grupo BRISA companies" },
];

export const credibilityLogos: CredibilityLogo[] = [
  { src: "/logos/trusted/brisa.png", alt: "Grupo BRISA logo", name: "Grupo BRISA", group: "featured-projects", className: "h-12" },
  { src: "/logos/trusted/iseg.png", alt: "ISEG logo", name: "ISEG", group: "featured-projects", className: "h-10" },
  { src: "/logos/trusted/cruz-vermelha-portuguesa.png", alt: "Cruz Vermelha Portuguesa logo", name: "Cruz Vermelha Portuguesa", group: "featured-projects" },
  { src: "/logos/trusted/sierra-sonae.png", alt: "SONAE Sierra logo", name: "SONAE Sierra", group: "featured-projects", className: "h-10" },
  { src: "/logos/trusted/via-verde.png", alt: "Via Verde logo", name: "Via Verde", group: "brisa-companies", className: "h-12" },
  { src: "/logos/trusted/a-to-be.png", alt: "A-to-Be logo", name: "A-to-Be", group: "brisa-companies", className: "h-12" },
  { src: "/logos/trusted/controlauto.png", alt: "Controlauto logo", name: "Controlauto", group: "brisa-companies" },
  { src: "/logos/trusted/colibri.png", alt: "Colibri logo", name: "Colibri", group: "brisa-companies", className: "h-12" },
];

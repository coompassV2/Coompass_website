import { useState } from "react";
import { PageLayout } from "@/components/for-pages/PageLayout";
import { HelpSidebar } from "@/components/help-center/HelpSidebar";
import { HelpContent } from "@/components/help-center/HelpContent";
import { PersonaType } from "@/utils/personaLabels";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { getHelpCopy } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

export type CategoryType = "getting-started" | "features" | "troubleshooting" | "faq" | "bookmarked" | "guides" | "faqs";

export interface HelpContentProps {
  category: string;
  persona: PersonaType | null;
  searchQuery: string;
}

export interface HelpSidebarProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  activePersona: PersonaType | null;
  setActivePersona: (persona: PersonaType) => void;
}

function HelpCenterHero() {
  const copy = getHelpCopy(useLocale());
  return (
    <div
      className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center"
      style={{
        backgroundImage: "url('/help-center-hero.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          {copy.title}
        </h1>
        <p className="text-lg md:text-2xl font-light drop-shadow">
          {copy.subtitle}
        </p>
      </div>
    </div>
  );
}

export default function HelpCenter() {
  const copy = getHelpCopy(useLocale());
  const [activeCategory, setActiveCategory] = useState<string>("getting-started");
  const [activePersona, setActivePersona] = useState<PersonaType>("company");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  const handlePersonaChange = (persona: PersonaType) => {
    setActivePersona(persona);
  };

  return (
    <>
      <HelpCenterHero />
      <PageLayout
        title={copy.title}
        subtitle={copy.subtitle}
        hideCallToAction={true}
      >
        <div className="relative w-full">
          <AnimatedGridPattern className="absolute inset-0 w-full h-full z-0" />
          <div className="relative z-10 py-16">
            <div className="container mx-auto px-4 py-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/4">
                  <HelpSidebar 
                    activeCategory={activeCategory} 
                    setActiveCategory={handleCategoryChange}
                    activePersona={activePersona}
                    setActivePersona={handlePersonaChange}
                  />
                </div>
                <div className="w-full md:w-3/4 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                  <HelpContent 
                    category={activeCategory}
                    persona={activePersona}
                    searchQuery={searchQuery}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageLayout>
    </>
  );
}

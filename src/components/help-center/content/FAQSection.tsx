import { useState } from "react";
import { PersonaType } from "@/utils/personaLabels";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { getHelpCopy, helpPersonaKey } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

interface FAQSectionProps {
  persona: PersonaType;
  searchQuery: string;
}

export function FAQSection({ persona, searchQuery }: FAQSectionProps) {
  const copy = getHelpCopy(useLocale());
  const [localSearch, setLocalSearch] = useState("");
  const personaKey = helpPersonaKey(persona);
  const combinedFaqs = [...copy.faqsByPersona.general, ...(copy.faqsByPersona[personaKey] ?? [])];
  const effectiveSearchTerm = searchQuery || localSearch;
  const filteredFaqs = effectiveSearchTerm 
    ? combinedFaqs.filter(faq => 
        faq.question.toLowerCase().includes(effectiveSearchTerm.toLowerCase()) || 
        faq.answer.toLowerCase().includes(effectiveSearchTerm.toLowerCase())
      )
    : combinedFaqs;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{copy.faqTitle}</h1>
      
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder={copy.searchFaqs}
          className="pl-10"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
        />
      </div>
      
      {filteredFaqs.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">{copy.noFaqs}</p>
        </div>
      ) : (
        <Accordion type="single" collapsible className="w-full">
          {filteredFaqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-medium">{faq.question}</AccordionTrigger>
              <AccordionContent>
                <p className="text-gray-700">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
      
      <div className="mt-8 text-center">
        <p className="text-gray-600">
          {copy.stillQuestions}{" "}
          <a href="https://tally.so/r/3xYk7o" target="_blank" rel="noopener noreferrer" className="text-coompass-success hover:underline">{copy.contactSupport}</a>
        </p>
      </div>
    </div>
  );
}

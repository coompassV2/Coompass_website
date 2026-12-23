import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion";
import { getHomeCopy } from "@/content/homeCopy";
import { useLocale } from "@/hooks/useLocale";

const faqItems = [
  {
    question: "What is Coompass?",
    answer:
      "Coompass is a social impact management platform. It helps organizations plan initiatives, engage employees and volunteers, collaborate with partners, and report participation and activity in one place.",
  },
  {
    question: "What can companies do with Coompass?",
    answer:
      "Companies use Coompass to run volunteering and employee engagement, coordinate nonprofit partners, and keep structured records for internal reporting.",
  },
  {
    question: "Does Coompass offer customised solutions?",
    answer:
      "Yes. Coompass is designed to adapt to each organisation. We work closely with companies to shape solutions that match their structure, goals and internal processes.",
  },
  {
    question: "Is Coompass only for large enterprises?",
    answer:
      "No. While Coompass is built with enterprise needs in mind, it can be adapted to organisations of different sizes looking to structure and scale their impact operations.",
  },
  {
    question: "Is Coompass only for companies?",
    answer:
      "No. Companies are the primary commercial focus. Nonprofits, universities, municipalities and foundations can also use Coompass to coordinate programs, partners and reporting.",
  },
];

export function HomepageFaqSection() {
  const home = getHomeCopy(useLocale());
  const faqItemsLocalized = home.faqs;
  return (
    <Reveal as="section" className="bg-white">
      <div className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 sm:py-20 lg:px-12">
        <Reveal>
          <span className="inline-flex rounded-full border border-[#161616]/15 bg-[#161616]/[0.03] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#161616]/75">
            {home.faqEyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-[#161616] md:text-[38px] lg:text-[40px]">
            {home.faqTitle}
          </h2>
        </Reveal>

        <RevealStagger className="mt-10 w-full" stagger={0.08}>
          <Accordion type="single" collapsible className="w-full">
            {faqItemsLocalized.map((item, index) => (
              <RevealItem key={item.question}>
                <AccordionItem value={`faq-${index}`} className="border-black/10">
                  <AccordionTrigger className="py-6 text-left text-[19px] font-medium leading-[1.35] text-[#161616] hover:no-underline md:text-[21px]">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <p className="max-w-[920px] text-[16px] font-normal leading-[1.7] text-[#161616]/75">{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              </RevealItem>
            ))}
          </Accordion>
        </RevealStagger>
      </div>
    </Reveal>
  );
}

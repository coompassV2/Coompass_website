import { Reveal, RevealItem, RevealStagger } from "@/components/motion";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

interface HomeCtaSectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  ctaLocation?: string;
  ctaId?: string;
}

export function HomeCtaSection({
  title,
  description,
  buttonText,
  buttonHref = "https://cal.com/coompass/30min",
  ctaLocation = "home_cta",
  ctaId = "home_cta:book_demo",
}: HomeCtaSectionProps) {
  const copy = getUiCopy(useLocale());
  const resolvedTitle = title ?? copy.homeCtaTitle;
  const resolvedDescription = description ?? copy.homeCtaBody;
  const resolvedButton = buttonText ?? copy.bookDemo;
  return (
    <Reveal as="section" className="bg-white">
      <div className="mx-auto mb-[37px] mt-[37px] w-full max-w-7xl px-4 pb-12 pt-4 sm:px-6 lg:px-12 lg:pb-16">
        <Reveal variant="scaleIn" className="relative overflow-hidden rounded-[28px] bg-[#93eac1] md:rounded-[30px]">
          <img
            src="/images/marketing/v1/home-cta.webp"
            alt={copy.bookDemo === "Marcar demonstração" ? "Equipa a colaborar em torno de gráficos" : "Team collaborating around charts"}
            className="absolute inset-0 h-full w-full object-cover object-right [mask-repeat:no-repeat] [-webkit-mask-repeat:no-repeat] md:[mask-image:linear-gradient(to_left,rgba(0,0,0,1)_0%,rgba(0,0,0,0)_100%)] md:[-webkit-mask-image:linear-gradient(to_left,rgba(0,0,0,1)_0%,rgba(0,0,0,0)_100%)]"
            loading="lazy"
          />

          <div className="relative z-10 flex min-h-[260px] items-center md:min-h-[300px]">
            <RevealStagger className="w-full max-w-xl px-6 py-9 sm:px-8 md:px-12 md:py-12">
              <RevealItem>
                <h2 className="text-4xl font-light leading-[0.95] text-[#2f3542] sm:text-[44px] md:text-[58px]">
                  {resolvedTitle}
                </h2>
              </RevealItem>
              <RevealItem>
                <p className="mt-4 max-w-[520px] text-sm font-light leading-relaxed text-[#2f3542]/85 sm:text-base">
                  {resolvedDescription}
                </p>
              </RevealItem>
              <RevealItem>
                <a
                  href={buttonHref}
                  data-cta-location={ctaLocation}
                  data-cta-id={ctaId}
                  className="mt-7 inline-flex items-center justify-center rounded-full border border-[#2f3542] bg-[#2f3542] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3b4252]"
                >
                  {resolvedButton}
                </a>
              </RevealItem>
            </RevealStagger>
          </div>
        </Reveal>
      </div>
    </Reveal>
  );
}

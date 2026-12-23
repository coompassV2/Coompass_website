import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { motion } from "framer-motion";
import { getAboutCopy } from "@/content/institutionalCopy";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function AboutUs() {
  const locale = useLocale();
  const about = getAboutCopy(locale);
  const copy = getUiCopy(locale);
  const aboutHeroImageSrc = "/about-hero.png";
  const aboutFoundersImageSrc = "/about-founders.png";
  const aboutVisionImageSrc = "/about-vision-road.png";

  return (
      <div className="min-h-screen relative bg-white">
        <Header />

        <main className="relative z-10">
          <motion.section data-static-reveal="true"
            className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)]"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mx-auto w-full max-w-7xl px-8 pb-20 pt-40 lg:px-12 lg:pb-24 lg:pt-48">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_420px]">
                <motion.div data-static-reveal="true" variants={fadeInUp}>
                  <p className="mb-5 text-sm font-light tracking-[0.14em] text-white/75">{about.eyebrow}</p>
                  <h1 className="max-w-4xl text-5xl font-light leading-[0.95] tracking-[-0.02em] text-white md:text-6xl lg:text-[72px]">
                    {about.title}
                  </h1>
                  <p className="mt-8 max-w-3xl text-lg font-light leading-relaxed text-white/85 md:text-xl">
                    {about.body}
                  </p>
                  <a
                    href="https://cal.com/coompass/30min"
                    className="mt-8 inline-flex items-center justify-center rounded-full border border-white/65 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
                  >
                    {copy.bookDemo}
                  </a>
                </motion.div>
                <motion.div data-static-reveal="true"
                  className="mx-auto w-full max-w-[360px] overflow-hidden rounded-3xl border border-white/25 shadow-[0_28px_50px_-30px_rgba(0,0,0,0.7)] sm:max-w-[420px] lg:mx-0 lg:max-w-[420px]"
                  variants={fadeInUp}
                >
                  <img
                    src={aboutHeroImageSrc}
                    alt={about.heroAlt}
                    className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                    loading="lazy"
                  />
                </motion.div>
              </div>
            </div>
          </motion.section>

          <motion.section data-static-reveal="true"
            className="bg-[#e8f6ea]"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="mx-auto w-full max-w-7xl px-8 py-20 lg:px-12 lg:py-24">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-light tracking-[0.08em] text-[#185b45]">{about.visionEyebrow}</p>
                <h2 className="mt-4 text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[#0f5a46] md:text-5xl lg:text-6xl">
                  {about.visionTitle}
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-[#0f5a46]/85 md:text-lg">
                  {about.visionBody}
                </p>
              </div>
            </div>
          </motion.section>

          <motion.section data-static-reveal="true"
            className="border-t border-gray-100 bg-white"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mx-auto w-full max-w-7xl px-8 py-20 lg:px-12 lg:py-24">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
                <motion.div data-static-reveal="true" variants={fadeInUp} className="min-w-0">
                  <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] md:text-[40px]">{about.whyTitle}</h2>
                  <div className="mt-8 space-y-6 text-base font-light leading-relaxed text-gray-700 md:text-lg">
                    {about.whyParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </motion.div>
                <motion.div data-static-reveal="true"
                  className="mx-auto w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-[0_22px_45px_-28px_rgba(15,23,42,0.45)] lg:mx-0"
                  variants={fadeInUp}
                >
                  <img
                    src={aboutFoundersImageSrc}
                    alt={about.foundersAlt}
                    className="h-auto w-full object-contain"
                    loading="lazy"
                  />
                </motion.div>
              </div>
            </div>
          </motion.section>

          <motion.section data-static-reveal="true"
            className="border-t border-gray-100 bg-[#f5f5f5]"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mx-auto w-full max-w-7xl px-8 py-20 lg:px-12 lg:py-24">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[420px_minmax(0,1fr)] lg:items-center">
                <motion.div data-static-reveal="true"
                  className="order-2 mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl border border-gray-200 shadow-[0_22px_45px_-28px_rgba(15,23,42,0.45)] lg:order-1 lg:mx-0"
                  variants={fadeInUp}
                >
                  <img
                    src={aboutVisionImageSrc}
                    alt={about.roadAlt}
                    className="h-[280px] w-full object-cover sm:h-[320px] lg:h-[360px]"
                    loading="lazy"
                  />
                </motion.div>
                <motion.div data-static-reveal="true" className="order-1 lg:order-2 lg:text-left" variants={fadeInUp}>
                  <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] md:text-[40px]">{about.goingTitle}</h2>
                  <div className="mt-8 space-y-6 text-base font-light leading-relaxed text-gray-700 md:text-lg">
                    {about.goingParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>

          <HomeCtaSection
            title={about.ctaTitle}
            description={about.ctaBody}
            buttonText={copy.bookDemo}
            buttonHref="https://cal.com/coompass/30min"
          />
        </main>
      </div>
  );
}

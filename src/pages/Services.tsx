import { type ComponentType } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  GraduationCap,
  Handshake,
  Landmark,
  Layers3,
  LineChart,
  UserCheck,
  Users,
} from "lucide-react";
import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { ServicesHeroVisual } from "@/components/services/ServicesHeroVisual";
import { getPublishedCustomerStories } from "@/content/customerStories";
import { getServicesCopy } from "@/content/institutionalCopy";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";
import { localizePath } from "@/seo/localeRoutes";

const talkToUsUrl = "https://cal.com/coompass/30min";

const orgIcons: ComponentType<{ className?: string }>[] = [
  Building2,
  Users,
  GraduationCap,
  Landmark,
  LineChart,
];
const orgImages = [
  "/covers/services-org-companies.png",
  "/covers/services-org-nonprofits.png",
  "/covers/universities-schools-hero.png",
  "/covers/services-org-municipalities.png",
  "/covers/services-org-stakeholders.png",
];

const solutionIcons = [Users, Layers3, BarChart3, Handshake, UserCheck];
const toolIcons = [Users, Handshake, Layers3, UserCheck, BarChart3, Building2];

export default function Services() {
  const locale = useLocale();
  const services = getServicesCopy(locale);
  const copy = getUiCopy(locale);
  const stories = getPublishedCustomerStories(locale);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        <section className="bg-[#10241f] pb-16 pt-28 lg:pb-20">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:px-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#93eac1]">{services.eyebrow}</p>
              <h1 className="mt-4 text-4xl font-light leading-[1.05] tracking-[-0.02em] text-white md:text-5xl lg:text-6xl">
                {services.title}
              </h1>
              <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-white/75 md:text-lg">{services.body}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={talkToUsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location="services_hero"
                  data-cta-id="services_hero:book_demo"
                  className="inline-flex items-center justify-center rounded-full bg-[#93eac1] px-6 py-3 text-sm font-medium text-[#10241f] transition hover:bg-[#7fe0b3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93eac1]"
                >
                  {copy.bookDemo}
                </a>
                <a
                  href="#commercial-solutions"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93eac1]"
                >
                  {services.exploreSolutions}
                </a>
              </div>
            </div>

            <ServicesHeroVisual
              caption={services.visualCaption}
              flow={services.visualFlow}
              note={services.visualNote}
              capabilities={services.heroCapabilities}
            />
          </div>
        </section>

        <section className="bg-[#f7f8f6] py-16 lg:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-light tracking-[-0.02em] text-[#10241f] md:text-4xl">{services.builtFor}</h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#10241f]/75 md:text-base">{services.builtForBody}</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {services.orgs.map((item, index) => {
                const Icon = orgIcons[index];
                return (
                  <article key={item.title} className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white">
                    <div className="h-40 w-full overflow-hidden border-b border-black/10">
                      <img src={orgImages[index]} alt={item.imageAlt} className="h-full w-full object-cover" loading="lazy" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#93eac1]/35">
                        <Icon className="h-5 w-5 text-[#0f5f4d]" />
                      </div>
                      <h3 className="mt-4 text-xl font-medium text-[#10241f]">{item.title}</h3>
                      <p className="mt-2 flex-1 text-sm font-light leading-relaxed text-[#10241f]/75">{item.description}</p>
                      <Link
                        to={localizePath(item.href, locale)}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#0f5f4d] transition-colors hover:text-[#10241f]"
                      >
                        {services.viewAudience}
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-light tracking-[-0.02em] text-[#10241f] md:text-4xl">{services.clarityTitle}</h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#10241f]/75 md:text-base">{services.clarityBody}</p>
            </div>

            <div className="mt-10 space-y-5">
              <article className="overflow-hidden rounded-2xl border border-black/10 bg-[#f7f8f6] p-5 md:p-6">
                <div className="grid gap-6 lg:grid-cols-[1.2fr_1.8fr] lg:items-center">
                  <div>
                    <h3 className="text-2xl font-light tracking-[-0.02em] text-[#10241f] md:text-3xl">{services.movementsTitle}</h3>
                    <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-[#10241f]/75">{services.movementsBody}</p>
                  </div>
                  <div className="rounded-xl border border-black/10 bg-white p-4">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-sm font-medium text-[#10241f]">{services.recentActivity}</h4>
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#0f5f4d]">
                        {services.illustrativeLabel}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {services.recentItems.map((item) => (
                        <li key={item} className="rounded-lg border border-black/10 bg-[#f7f8f6] px-3 py-2 text-sm text-[#10241f]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>

              <div className="grid gap-5 lg:grid-cols-2">
                <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                  <div className="grid gap-0 sm:grid-cols-[180px_minmax(0,1fr)]">
                    <img
                      src="/covers/services-support-collab.png"
                      alt={services.supportAlt}
                      className="h-44 w-full object-cover sm:h-full"
                      loading="lazy"
                    />
                    <div className="p-5 md:p-6">
                      <h3 className="text-2xl font-light tracking-[-0.02em] text-[#10241f] md:text-3xl">{services.supportTitle}</h3>
                      <p className="mt-4 text-sm font-light leading-relaxed text-[#10241f]/75">{services.supportBody}</p>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl bg-[#10241f] p-5 text-white md:p-6">
                  <h3 className="text-2xl font-light tracking-[-0.02em] md:text-3xl">{services.workflowsTitle}</h3>
                  <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-white/75">{services.workflowsBody}</p>
                  <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="px-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#93eac1]">
                      {services.illustrativeLabel}
                    </p>
                    <ul className="mt-2 space-y-2">
                      {services.workflowItems.map((item) => (
                        <li key={item} className="rounded-lg bg-white/5 px-3 py-2 text-sm text-white/90">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>

              <article className="overflow-hidden rounded-2xl border border-black/10 bg-[#f7f8f6] p-5 md:p-6">
                <div className="grid gap-6 lg:grid-cols-[1.2fr_1.8fr] lg:items-center">
                  <div>
                    <h3 className="text-2xl font-light tracking-[-0.02em] text-[#10241f] md:text-3xl">{services.informedTitle}</h3>
                    <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-[#10241f]/75">{services.informedBody}</p>
                  </div>
                  <div className="rounded-xl border border-black/10 bg-white p-4">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-sm font-medium text-[#10241f]">{services.activityRecords}</h4>
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#0f5f4d]">
                        {services.illustrativeLabel}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {services.notificationItems.map((item) => (
                        <li key={item} className="flex items-center justify-between gap-3 rounded-lg border border-black/10 px-3 py-2 text-sm text-[#10241f]">
                          <span>{item}</span>
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f5f4d]" aria-hidden />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>

              <div className="grid gap-5 lg:grid-cols-2">
                <article className="rounded-2xl bg-[#0f5f4d] p-5 text-white md:p-6">
                  <h3 className="max-w-sm text-2xl font-light tracking-[-0.02em] md:text-3xl">{services.reportingTitle}</h3>
                  <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-white/80">{services.reportingBody}</p>
                  <div className="mt-5 grid gap-2 rounded-xl border border-white/15 bg-white/10 p-3">
                    <p className="px-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#93eac1]">
                      {services.illustrativeLabel}
                    </p>
                    {services.reportingItems.map((item) => (
                      <div key={item} className="rounded-lg bg-white/5 px-3 py-2 text-sm">
                        {item}
                      </div>
                    ))}
                  </div>
                </article>

                <article className="rounded-2xl border border-black/10 bg-white p-5 md:p-6">
                  <h3 className="max-w-sm text-2xl font-light tracking-[-0.02em] text-[#10241f] md:text-3xl">{services.toolsTitle}</h3>
                  <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-[#10241f]/75">{services.toolsBody}</p>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {services.toolLabels.map((label, index) => {
                      const Icon = toolIcons[index];
                      return (
                        <div key={label} className="rounded-lg border border-black/10 bg-[#f7f8f6] p-3 text-center">
                          <Icon className="mx-auto h-4 w-4 text-[#0f5f4d]" />
                          <p className="mt-2 text-xs font-medium text-[#10241f]">{label}</p>
                        </div>
                      );
                    })}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="commercial-solutions" className="scroll-mt-28 bg-[#f7f8f6] py-16 lg:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-light tracking-[-0.02em] text-[#10241f] md:text-4xl">{services.commercialTitle}</h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#10241f]/75 md:text-base">{services.commercialBody}</p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {services.commercialLinks.map((link, index) => {
                const Icon = solutionIcons[index];
                return (
                  <Link
                    key={link.href}
                    to={localizePath(link.href, locale)}
                    className="flex h-full flex-col rounded-2xl border border-black/10 bg-white p-5 transition hover:border-[#0f5f4d]/30"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#93eac1]/35">
                      <Icon className="h-5 w-5 text-[#0f5f4d]" />
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-[#10241f]">{link.label}</h3>
                    <p className="mt-2 flex-1 text-sm font-light leading-relaxed text-[#10241f]/75">{link.body}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0f5f4d]">
                      {services.viewSolution}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:px-12">
            <div>
              <h2 className="text-3xl font-light tracking-[-0.02em] text-[#10241f] md:text-4xl">{services.whyTitle}</h2>
              <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-[#10241f]/80">
                {services.whyParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-black/10 bg-[#f7f8f6] p-5">
              <div className="grid gap-3">
                {services.pills.map((pill) => (
                  <div key={pill} className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-medium text-[#10241f]">
                    {pill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {stories.length > 0 ? (
          <section className="bg-[#f7f8f6] py-16 lg:py-20">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-light tracking-[-0.02em] text-[#10241f] md:text-4xl">{services.evidenceTitle}</h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#10241f]/75 md:text-base">{services.evidenceBody}</p>
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {stories.map((story) => (
                  <Link
                    key={story.slug}
                    to={localizePath(story.path, locale)}
                    className="rounded-2xl border border-black/10 bg-white p-5 transition hover:border-[#0f5f4d]/30"
                  >
                    <p className="text-sm font-medium text-[#10241f]">{story.displayName}</p>
                    {story.headline ? (
                      <p className="mt-2 text-sm font-light leading-relaxed text-[#10241f]/75">{story.headline}</p>
                    ) : null}
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0f5f4d]">
                      {copy.viewStory}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                to={localizePath("/customer-stories", locale)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#0f5f4d] hover:text-[#10241f]"
              >
                {services.storiesCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </section>
        ) : null}

        <HomeCtaSection
          title={services.ctaTitle}
          description={services.ctaBody}
          buttonText={copy.bookDemo}
          ctaLocation="services_cta"
          ctaId="services_cta:book_demo"
        />
      </main>
    </div>
  );
}

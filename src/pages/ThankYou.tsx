import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Header } from "@/components/home/Header";
import { stripThankYouQuery } from "@/analytics/conversion";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";
import { localizePath } from "@/seo/localeRoutes";

type ThankYouPageProps = {
  heading: string;
  body: string;
};

function ThankYouPage({ heading, body }: ThankYouPageProps) {
  const { pathname } = useLocation();
  const locale = useLocale();
  const copy = getUiCopy(locale);

  useEffect(() => {
    stripThankYouQuery(pathname);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)] pb-16 pt-36">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <h1 className="max-w-3xl text-4xl font-light leading-tight text-white md:text-6xl">{heading}</h1>
            <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-white/85 md:text-lg">{body}</p>
            <nav className="mt-8 flex flex-col gap-3 text-sm font-light text-white sm:flex-row sm:flex-wrap sm:gap-6">
              <Link to={localizePath("/customer-stories", locale)} className="underline decoration-white/50 underline-offset-4 hover:decoration-white">
                {copy.customerStories}
              </Link>
              <Link to={localizePath("/blog", locale)} className="underline decoration-white/50 underline-offset-4 hover:decoration-white">
                {copy.blog}
              </Link>
              <Link to={localizePath("/", locale)} className="underline decoration-white/50 underline-offset-4 hover:decoration-white">
                {copy.homepage}
              </Link>
            </nav>
          </div>
        </section>
      </main>
    </div>
  );
}

export function ThankYouDemo() {
  const copy = getUiCopy(useLocale());
  return (
    <ThankYouPage
      heading={copy.thankYouDemoTitle}
      body={copy.thankYouDemoBody}
    />
  );
}

export function ThankYouContact() {
  const copy = getUiCopy(useLocale());
  return (
    <ThankYouPage
      heading={copy.thankYouContactTitle}
      body={copy.thankYouContactBody}
    />
  );
}

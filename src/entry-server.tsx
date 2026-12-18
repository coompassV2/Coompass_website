import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import { AppShell, AppTree } from "@/App";
import { publicRoutes } from "@/seo/routes";
import "@/i18n";

export const publicPaths = publicRoutes.map((route) => route.path);

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <AppShell>
        <StaticRouter location={url}>
          <AppTree />
        </StaticRouter>
      </AppShell>
    </HelmetProvider>
  );

  const helmet = helmetContext.helmet;
  if (!helmet) {
    throw new Error(`Helmet context missing for ${url}`);
  }

  return {
    html,
    head: [helmet.title.toString(), helmet.meta.toString(), helmet.link.toString(), helmet.script.toString()].join("\n"),
    htmlAttributes: helmet.htmlAttributes.toString(),
  };
}

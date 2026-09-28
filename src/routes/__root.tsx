import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LanguageProvider, useT, e } from "@/i18n";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CookieNotice } from "@/components/site/CookieNotice";

function NotFoundComponent() {
  const t = useT();
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="label-caps text-primary/70">404</p>
        <h1 className="mt-6 font-display text-5xl text-primary">
          {t(e("Seite nicht gefunden", "Page not found"))}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {t(
            e(
              "Diese Seite existiert nicht oder wurde verschoben.",
              "This page doesn&apos;t exist or has been moved.",
            ),
          )}
        </p>
        <Link
          to="/"
          className="label-caps mt-8 inline-flex min-h-11 items-center border border-primary/40 px-6 text-[0.65rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          {t(e("Zur Startseite", "Go home"))}
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const t = useT();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl text-primary">
          {t(e("Diese Seite konnte nicht geladen werden", "This page could not be loaded"))}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {t(e("Bitte versuche es erneut.", "Please try again."))}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="label-caps min-h-11 bg-primary px-6 text-[0.65rem] text-primary-foreground"
          >
            {t(e("Erneut versuchen", "Try again"))}
          </button>
          <a
            href="/"
            className="label-caps inline-flex min-h-11 items-center border border-primary/40 px-6 text-[0.65rem] text-primary"
          >
            {t(e("Startseite", "Home"))}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Hanna Roth — Worte aus dem Herzen" },
      {
        name: "description",
        content:
          "Offizielle Website der österreichischen Autorin, Dichterin und Illustratorin Hanna Roth.",
      },
      { name: "author", content: "Hanna Roth" },
      { property: "og:site_name", content: "Hanna Roth" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=League+Spartan:wght@300;400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <Header />
        <main id="main">
          <Outlet />
        </main>
        <Footer />
        <CookieNotice />
      </LanguageProvider>
    </QueryClientProvider>
  );
}

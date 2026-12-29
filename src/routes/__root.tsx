import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "../components/ui/sonner";
import { reportLovableError } from "../lib/lovable-error-reporting";

const pill =
  "inline-flex h-12 items-center justify-center rounded-full px-7 text-[0.95rem] tracking-wide transition-colors";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <p className="font-display text-8xl italic text-clay">404</p>
        <h1 className="mt-6 text-4xl text-foreground">Diese Seite gibt es leider nicht.</h1>
        <p className="mt-4 text-muted-foreground">
          Vielleicht wurde sie verschoben. Auf der Startseite finden Sie alles Wichtige.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className={`${pill} bg-primary text-primary-foreground hover:bg-forest-deep`}
          >
            Zur Startseite
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <h1 className="text-4xl text-foreground">Die Seite konnte nicht geladen werden.</h1>
        <p className="mt-4 text-muted-foreground">
          Bitte versuchen Sie es noch einmal oder kehren Sie zur Startseite zurück.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className={`${pill} cursor-pointer bg-primary text-primary-foreground hover:bg-forest-deep`}
          >
            Erneut versuchen
          </button>
          <a
            href="/"
            className={`${pill} border border-primary/35 text-primary hover:bg-primary hover:text-primary-foreground`}
          >
            Zur Startseite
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
      { title: "Die Alltagsengel – Ambulanter Betreuungsdienst in Lilienthal" },
      {
        name: "description",
        content:
          "Die Alltagsengel: Alltagsbegleitung, Beratung und die Senioren-Wohngemeinschaft im Klosterhof Lilienthal. Für ein sorgenfreies Leben!",
      },
      { name: "author", content: "Die Alltagsengel" },
      { name: "theme-color", content: "#1E3A2F" },
      { property: "og:site_name", content: "Die Alltagsengel" },
      { property: "og:locale", content: "de_DE" },
      {
        property: "og:title",
        content: "Die Alltagsengel – Ambulanter Betreuungsdienst in Lilienthal",
      },
      {
        property: "og:description",
        content:
          "Alltagsbegleitung, Beratung und die Senioren-Wohngemeinschaft im Klosterhof Lilienthal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Outfit:wght@300..600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster position="bottom-right" />
    </QueryClientProvider>
  );
}

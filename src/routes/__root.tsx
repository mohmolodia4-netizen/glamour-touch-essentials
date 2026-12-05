import type { ErrorComponentProps } from "@tanstack/react-router";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { PixelLoader } from "@/components/site/PixelLoader";
import { CartProvider } from "@/lib/cart";
import { I18nProvider } from "@/lib/i18n";
import { publicSettingsQuery } from "@/lib/store";
import { getPreferredLanguage } from "@/lib/language.functions";
import { FONT_PRELOADS, fontLoaderSource } from "@/lib/fonts";

const PwaInstall = lazy(() =>
  import("@/components/site/PwaInstall").then((m) => ({ default: m.PwaInstall })),
);

const LANGUAGE_SCRIPT = `(function(){try{var stored=window.localStorage.getItem("glamour-touch-lang");var match=document.cookie.match(/(?:^|; )glamour-touch-lang=(ar|fr)(?:;|$)/);var lang=stored==="ar"||stored==="fr"?stored:(match?match[1]:"fr");document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.cookie="glamour-touch-lang="+lang+"; Path=/; Max-Age=31536000; SameSite=Lax";}catch(e){}})();${fontLoaderSource('document.documentElement.lang')}`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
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
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async ({ context }) => {
    const [lang] = await Promise.all([
      getPreferredLanguage(),
      context.queryClient.ensureQueryData(publicSettingsQuery()),
    ]);
    return { lang, dehydratedState: dehydrate(context.queryClient) };
  },
  staleTime: Infinity,
  head: ({ loaderData }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Glamour Touch — Sacs & Accessoires de Luxe" },
      {
        name: "description",
        content:
          "Sacs à main, bijoux, montres et accessoires de luxe pour femme. Livraison 58 wilayas, paiement à la livraison.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Font CSS is injected by LANGUAGE_SCRIPT (non-blocking); preload the active language's files.
      ...FONT_PRELOADS[loaderData?.lang ?? "fr"].map((href) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href,
        crossOrigin: "anonymous" as const,
      })),
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
    scripts: [{ children: LANGUAGE_SCRIPT }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});


function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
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
  const { lang: initialLang, dehydratedState } = Route.useLoaderData();

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={dehydratedState}>
        <BrandColor />
        <PixelLoader />
        <Toaster position="top-center" richColors />
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <I18nProvider initialLang={initialLang}>
          <CartProvider>
            <Outlet />
            <Suspense fallback={null}>
              <PwaInstall />
            </Suspense>
          </CartProvider>
        </I18nProvider>
      </HydrationBoundary>
    </QueryClientProvider>
  );
}

function BrandColor() {
  const { data: settings } = useQuery(publicSettingsQuery());
  const color = settings?.primary_color;
  if (!color || !/^#[0-9a-fA-F]{6}$/.test(color)) return null;

  // Server-render the override so the brand color is present before first paint.
  return <style>{`:root{--brand-primary:${color}}`}</style>;
}

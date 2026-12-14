import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { EnquiryModalProvider } from "../components/site/EnquiryModal";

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

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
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

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Startup Setup",
  url: "https://startupsetup.in/",
  logo: "https://startupsetup.in/apple-touch-icon.png",
  description:
    "Startup Setup is a digital product studio building custom websites, business software, automation and AI-powered systems for growing businesses.",
  sameAs: [
    "https://www.instagram.com/startupsetup.in",
    "https://www.facebook.com/profile.php?id=61577756885015",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Startup Setup",
  url: "https://startupsetup.in/",
  publisher: { "@type": "Organization", name: "Startup Setup" },
  inLanguage: "en-IN",
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Startup Setup: Custom Websites, Software & Digital Systems" },
      {
        name: "description",
        content:
          "Startup Setup is a digital product studio building custom websites, business software, automation and AI-powered systems for growing businesses.",
      },
      { name: "author", content: "Startup Setup" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "theme-color", content: "#0f0f0f" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Startup Setup" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: "https://startupsetup.in/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://startupsetup.in/og-image.png" },
      { "script:ld+json": orgJsonLd },
      { "script:ld+json": websiteJsonLd },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Poppins:wght@700&display=swap",
      },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.ico?v=2`, type: "image/x-icon" },
      {
        rel: "icon",
        href: `${import.meta.env.BASE_URL}icon-512.png?v=2`,
        type: "image/png",
        sizes: "512x512",
      },
      { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}apple-touch-icon.png?v=2` },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Skip the initial mount so a hard refresh mid-scroll isn't yanked to
    // the top; every subsequent route change (nav click, CTA) starts fresh.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    // Explicit "instant" overrides the global smooth scroll-behavior (used
    // for in-page motion) so route changes land at the top immediately.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    // Phones (iOS especially) "bounce" past the page edges and show the canvas
    // colour there. The body is ivory, so pages ending on the dark footer showed
    // a white strip below it. Near the bottom, paint the canvas with the last
    // section's background; near the top, leave it ivory.
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      let color = "";
      if (max > 0 && window.scrollY > max / 2) {
        const sections = document.querySelectorAll("section");
        const last = sections[sections.length - 1];
        const bg = last ? getComputedStyle(last).backgroundColor : "";
        if (bg && bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") color = bg;
      }
      if (root.style.backgroundColor !== color) root.style.backgroundColor = color;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.style.backgroundColor = "";
    };
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <EnquiryModalProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </EnquiryModalProvider>
    </QueryClientProvider>
  );
}

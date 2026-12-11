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
            type="button"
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
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title:
          "NVT Under the Open Sky | Premium 4 BHK Triplex Villas at Budigere Cross, Near Whitefield, Bengaluru",
      },
      {
        name: "description",
        content:
          "Live Beyond Four Walls. Live Under the Open Sky. Experience thoughtfully designed 4 BHK luxury triplex villas at Budigere Cross, near Whitefield, Bengaluru. Starting at ₹5.7 Cr*.",
      },
      {
        name: "keywords",
        content:
          "NVT Under the Open Sky, NVT Quality Lifestyle, 4 BHK Triplex Villas, Budigere Cross, Whitefield Bengaluru, Luxury Villas in East Bengaluru",
      },
      { name: "author", content: "NVT Quality Lifestyle" },
      {
        property: "og:title",
        content: "NVT Under the Open Sky — Premium 4 BHK Triplex Villas, Budigere Cross, Near Whitefield",
      },
      {
        property: "og:description",
        content:
          "Live Beyond Four Walls. Live Under the Open Sky. 74 exclusive 4 BHK triplex villas across 6.5 acres at Budigere Cross, near Whitefield, Bengaluru. Starting at ₹5.7 Cr*.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/nvt/hero-1.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "NVT Under the Open Sky — Premium 4 BHK Triplex Villas, Budigere Cross",
      },
      {
        name: "twitter:description",
        content:
          "Live Beyond Four Walls. Live Under the Open Sky. Experience thoughtfully designed 4 BHK luxury triplex villas at Budigere Cross, near Whitefield, Bengaluru.",
      },
      { name: "twitter:image", content: "/nvt/hero-1.jpg" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/nvt-favicon.png", type: "image/png" },
      { rel: "shortcut icon", href: "/nvt-favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/nvt-favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: RootComponent,
  errorComponent: ErrorComponent,
  notFoundComponent: NotFoundComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <RootDocument>
        <Outlet />
      </RootDocument>
    </QueryClientProvider>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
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

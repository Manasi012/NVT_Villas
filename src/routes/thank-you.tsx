import { createFileRoute, Link } from "@tanstack/react-router";
import ogLogo from "@/assets/og-logo.png";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You | The O.G. by Habulus" },
      {
        name: "description",
        content:
          "Thank you for registering your interest in The O.G. by Habulus. Our team will reach out shortly with pre-launch details.",
      },
      { property: "og:title", content: "Thank You | The O.G. by Habulus" },
      {
        property: "og:description",
        content:
          "You're on the list. Our team will reach out shortly with pre-launch details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ThankYouPage,
  errorComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      Something went wrong.
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      Page not found.
    </div>
  ),
});

function ThankYouPage() {
  return (
    <main className="min-h-screen bg-cream flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-[640px] text-center">
        <img
          src={ogLogo}
          alt="The O.G. by Habulus"
          className="mx-auto mb-10 h-24 md:h-28 w-auto"
        />
        <h1 className="font-serif text-[40px] md:text-[56px] leading-[1.1] text-ink mb-5">
          You're on the list.
        </h1>
        <p className="text-[15px] md:text-[16px] text-ink-soft mb-10">
          Thank you. Our team will reach out shortly with pre-launch details.
        </p>
        <Link
          to="/"
          className="inline-block rounded-pill bg-gold px-8 py-4 text-[13px] font-semibold tracking-[0.18em] text-white hover:opacity-90 transition"
        >
          BACK TO HOME
        </Link>
      </div>
    </main>
  );
}

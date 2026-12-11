import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You | NVT Under the Open Sky" },
      {
        name: "description",
        content:
          "Thank you for your interest in NVT Under the Open Sky. Our Villa Advisor will connect with you shortly.",
      },
      { property: "og:title", content: "Thank You | NVT Under the Open Sky" },
      {
        property: "og:description",
        content:
          "Thank you for your interest in NVT Under the Open Sky. Our Villa Advisor will connect with you shortly.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ThankYouPage,
  errorComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-cream text-ink">
      Something went wrong.
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-cream text-ink">
      Page not found.
    </div>
  ),
});

function ThankYouPage() {
  return (
    <main className="min-h-screen bg-cream flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-[640px] text-center">
        <div className="mx-auto mb-8 flex flex-col items-center gap-3">
          <img
            src="/nvt/logo-dark.png"
            alt="NVT Under the Open Sky"
            className="h-20 w-auto"
          />
          <div className="heading-5 tracking-wide text-ink">
            NVT UNDER THE OPEN SKY
          </div>
          <div className="caption-3 tracking-widest text-gold-soft uppercase">
            Premium 4 BHK Triplex Villas &nbsp;|&nbsp; Budigere Cross, Near Whitefield
          </div>
        </div>
        <h1 className="heading-3 md:heading-2 text-ink mb-5">
          Thank you for your interest in{" "}
          <span className="text-gold-soft">NVT Under the Open Sky</span>.
        </h1>
        <p className="body-3 text-ink-soft mb-10">
          An NVT Quality Lifestyle Advisor will connect with you shortly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="rounded-pill bg-onyx px-7 py-3.5 button-sm tracking-wider text-white uppercase hover:opacity-90 transition"
          >
            ← Back to Home
          </Link>
          <a
            href="/nvt-under-the-open-sky-brochure.pdf"
            download="NVT-Under-The-Open-Sky-Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-pill border border-onyx px-7 py-3.5 button-sm tracking-wider text-ink uppercase hover:bg-onyx hover:text-white transition"
          >
            Download Brochure
          </a>
        </div>
      </div>
    </main>
  );
}

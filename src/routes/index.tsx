import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import hero1Asset from "@/assets/hero-1.jpg";
import hero2Asset from "@/assets/hero-2.jpg";
import hero3Asset from "@/assets/hero-3.jpg";
const hero1 = hero1Asset;
const hero2 = hero2Asset;
const hero3 = hero3Asset;
import habulusLogo from "@/assets/habulus-logo.png";
import ogLogo from "@/assets/og-logo.png";
import xanaduLogo from "@/assets/xanadu-logo.png";
import towerRenderAsset from "@/assets/tower-render.jpg";
const towerRender = towerRenderAsset;
import galleryG1 from "@/assets/gallery/g1.jpg";
import galleryG2 from "@/assets/gallery/g2.jpg";
import amClub from "@/assets/amenity-clubhouse.jpg";
import amPool from "@/assets/amenity-pool.jpg";
import amAmphi from "@/assets/amenity-amphitheater.jpg";
import amButterfly from "@/assets/amenity-butterfly-park.jpg";
import amOrchard from "@/assets/amenity-fruit-orchard.jpg";
import amTrail from "@/assets/amenity-nature-trail.jpg";
import amRock from "@/assets/amenity-rock-climbing.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const heroSlides = [
  {
    image: hero1,
    isFirst: true,
    eyebrow: "",
    headline: null as null | ReactNode,
    sub: (
      <>
        Every generation has one landmark.
        <br />
        Some follow trends. Others define them.
      </>
    ),
  },
  {
    image: hero2,
    isFirst: false,
    eyebrow: "THE NEIGHBOURHOOD",
    headline: (
      <>
        A skyline built by{" "}
        <em className="font-serif italic font-medium text-gold">global giants,</em>
        <br />
        now home to yours.
      </>
    ),
    sub: "Steps from Infosys, Wipro, TCS and HCL — Electronic City's original address, reimagined.",
  },
  {
    image: hero3,
    isFirst: false,
    eyebrow: "NOW OPEN",
    headline: (
      <>
        Expression of{" "}
        <em className="font-serif italic font-medium text-gold">Interest</em>
      </>
    ),
    sub: "Reserve your address at The O.G. before it's announced.",
  },
];

const amenitiesImages = [
  { image: amClub, label: "Signature Clubhouse" },
  { image: amPool, label: "Swimming Pool" },
  { image: amAmphi, label: "Outdoor Amphitheater" },
  { image: amButterfly, label: "Butterfly Park" },
  { image: amOrchard, label: "Fruit Orchard" },
  { image: amTrail, label: "Nature Trail" },
  { image: amRock, label: "Rock Climbing Wall" },
];

const statBlocks = [
  { num: "10", suffix: " Acres", label: "CURATED LIVING", split: false },
  { num: "5", suffix: "", label: "Towers", split: true },
  { num: "100", suffix: "+", label: "LIFESTYLE EXPERIENCES", split: false },
  { num: "42,000", suffix: " Sq. Ft.", label: "CLUBHOUSE", split: false },
];

const districtCards = [
  { city: "Mumbai", district: "BKC.", dark: false },
  { city: "Hyderabad", district: "HITEC City.", dark: false },
  { city: "Gurugram", district: "Cyber City.", dark: false },
  { city: "Bengaluru", district: "Electronic City.", dark: true },
];

const companies = [
  "Infosys",
  "Wipro",
  "TCS",
  "Siemens",
  "HP",
  "Bosch",
  "HCL",
  "Tech Mahindra",
  "Biocon",
  "CGI",
  "Continental",
];

const eoiChecklist = [
  "Beat the queue.",
  "Introductory pricing",
  "First choice of inventory",
  "Benefits worth ₹5,00,000*",
];

const masterPillars = [
  { letter: "♪", name: "Amphitheatre" },
  { letter: "F", name: "Football Court" },
  { letter: "P", name: "Pickleball Court" },
  { letter: "❋", name: "Yoga Pods" },
  { letter: "B", name: "Butterfly Park" },
  { letter: "≈", name: "Resort Style Pool" },
  { letter: "W", name: "Wellness Gardens" },
  { letter: "▲", name: "Rock Climbing Wall" },
  { letter: "K", name: "Kids Zone" },
];

const devStats = [
  { num: "35", suffix: "+", label: "Projects Completed" },
  { num: "1,200", suffix: "+", label: "Happy Families" },
  { num: "100", suffix: "%", label: "E-City Focused" },
  { num: "11", suffix: "+", label: "Years In Industry" },
  { num: "3", suffix: "+", label: "Ongoing Projects" },
];

const galleryData = [
  { image: galleryG1, title: "The OG Residences", caption: "A glimpse into the community" },
  { image: galleryG2, title: "Signature Living", caption: "Crafted for the extraordinary" },
];

function GalleryCarousel({
  active,
  setActive,
}: {
  active: number;
  setActive: (i: number) => void;
}) {
  const [paused, setPaused] = useState(false);
  const count = galleryData.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((active + 1) % count);
    }, 4000);
    return () => clearInterval(id);
  }, [active, paused, count, setActive]);

  const go = (dir: number) => setActive((active + dir + count) % count);

  return (
    <div
      className="relative mx-auto max-w-[1180px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-[20px] md:rounded-[24px] h-[380px] md:h-[520px]">
        {galleryData.map((g, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-700 ease-out"
            style={{ opacity: i === active ? 1 : 0, pointerEvents: i === active ? "auto" : "none" }}
          >
            <img src={g.image} alt={g.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/8 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <div className="mb-1 font-serif text-[20px] md:text-[24px] font-semibold text-white">
                {g.title}
              </div>
              <div className="text-[13px] md:text-[14px] text-[#e8e2d4]">{g.caption}</div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous image"
        onClick={() => go(-1)}
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/70 backdrop-blur-md border border-white/60 text-onyx shadow-soft hover:bg-white transition"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={() => go(1)}
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/70 backdrop-blur-md border border-white/60 text-onyx shadow-soft hover:bg-white transition"
      >
        ›
      </button>

      <div className="mt-5 flex justify-center gap-2">
        {galleryData.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all ${i === active ? "w-8 bg-onyx" : "w-2 bg-onyx/30"}`}
          />
        ))}
      </div>
    </div>
  );
}



declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const GOOGLE_CONVERSION_PIXEL = "AW-18179432783/KTxYCMuk0LQcEM_C0NxD";
const DEFAULT_WEBHOOK = "https://hook.eu1.make.com/6qqj371lzd2i4d8yavbur3nb8htxcs34";

const CAMPAIGN_WEBHOOKS: Record<string, string> = {
  HabulusoasisGSNBrand: "https://hook.eu1.make.com/6qqj371lzd2i4d8yavbur3nb8htxcs34",
  HabulusoasisGSNGeneric: "https://hook.eu1.make.com/uggptjk3sebemk1dyayfhxugbxx1hsac",
  HabulusoasisDemandGen: "https://hook.eu1.make.com/k76776lwan8w3j9h9ur7u3vh9udccl4b",
};

function getUtmParams() {
  if (typeof window === "undefined") {
    return { utm_source: "", utm_campaign: "", utm_content: "", utm_term: "" };
  }
  const params = new URL(window.location.href).searchParams;
  console.log("Params",params)
  return {
    utm_source: params.get("utm_source") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
    utm_content: params.get("utm_content") ?? "",
    utm_term: params.get("utm_term") ?? "",
  };
}

function LeadForm({
  title,
  onClose,
}: {
  title: ReactNode;
  onClose?: () => void;
}) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address.";
    if (!form.phone.trim()) e.phone = "Please enter your phone number.";
    else if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "")))
      e.phone = "Enter a valid 10-digit number.";
    return e;
  };

  const onSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setErrors({});
    setSubmitting(true);

    const utm = getUtmParams();
    const webhookUrl = CAMPAIGN_WEBHOOKS[utm.utm_campaign] ?? DEFAULT_WEBHOOK;
    console.log("webhook", webhookUrl)

    if (typeof window !== "undefined") {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...utm }),
        keepalive: true,
      }).catch((err) => console.error("Lead webhook failed", err));

      if (typeof window.gtag === "function") {
        window.gtag("event", "conversion", { send_to: GOOGLE_CONVERSION_PIXEL });
      }
    }

    setSubmitted(true);

    if (typeof window !== "undefined") {
      window.location.href = "/thank-you";
    }
  };

  return (
    <div className="relative rounded-[24px] bg-cream p-6 md:p-9 shadow-elevated">
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[15px] text-ink/60 hover:bg-black/5 hover:text-ink transition"
        >
          ✕
        </button>
      )}
      {!submitted ? (
        <>
          <h3 className="mb-2 font-serif text-[24px] md:text-[26px] font-semibold">
            {title}
          </h3>
          <p className="mb-6 text-[14px] leading-[1.6] text-muted-foreground">
            Share your details and our team will reach out with pre-launch access.
          </p>

          {(["name", "email", "phone"] as const).map((k) => (
            <div key={k} className="mb-4">
              <label className="text-[11px] tracking-[0.15em] font-semibold text-muted-foreground">
                {k === "name" ? "NAME" : k === "email" ? "EMAIL ID" : "PHONE NUMBER"}{" "}
                <span className="text-destructive">*</span>
              </label>
              <input
                value={form[k]}
                onChange={(e) => {
                  setForm({ ...form, [k]: e.target.value });
                  setErrors({ ...errors, [k]: undefined });
                }}
                placeholder={
                  k === "name" ? "Your name" : k === "email" ? "you@email.com" : "9876543210"
                }
                className="mt-2 w-full rounded-[16px] border bg-white px-4 py-3.5 text-[15px] outline-none focus:border-onyx transition"
                style={{
                  borderColor: errors[k] ? "var(--destructive)" : "rgba(26,26,26,0.15)",
                }}
              />
              {errors[k] && (
                <div className="mt-1 text-[12px] text-destructive">{errors[k]}</div>
              )}
            </div>
          ))}

          <button
            onClick={onSubmit}
            disabled={submitting}
            className="mb-4 w-full rounded-pill bg-onyx px-4 py-4 text-[14px] font-semibold text-white hover:opacity-90 transition disabled:opacity-60"
          >
            {submitting ? "Submitting…" : "Submit"}
          </button>

          <a
            href="tel:+91-9880008731"
            className="mb-3 flex items-center justify-center gap-3 rounded-pill bg-white px-4 py-3.5 text-[15px] font-semibold"
          >
            <span>☎</span>
            <span>+91-9880008731</span>
          </a>
          <p className="text-center text-[12px] text-ink-soft">
            Limited pre-launch allocation · We never share your details.
          </p>
        </>
      ) : (
        <div className="px-2 py-10 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-[26px] text-onyx">
            ✓
          </div>
          <h3 className="mb-2 font-serif text-[24px] font-semibold">
            Thank you, {form.name}.
          </h3>
          <p className="mb-6 text-[14px] leading-[1.7] text-muted-foreground">
            Your interest has been registered. Our team will reach out shortly with
            pre-launch access details.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({ name: "", email: "", phone: "" });
            }}
            className="rounded-pill border border-onyx px-6 py-3 text-[13px] font-semibold hover:bg-onyx hover:text-white transition"
          >
            Submit another
          </button>
        </div>
      )}
    </div>
  );
}

function Logo({ small = false }: { small?: boolean }) {
  return (
    <img
      src={habulusLogo}
      alt="Habulus — Building Tomorrow"
      className={small ? "h-7 w-auto" : "h-10 w-auto"}
    />
  );
}

function OGMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center font-serif italic font-semibold text-gold-soft ${className}`}
      style={{ letterSpacing: "-0.02em" }}
    >
      O.G.
    </span>
  );
}

function Index() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [amenitiesSlide, setAmenitiesSlide] = useState(0);
  const [galleryActive, setGalleryActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const h = setInterval(() => setHeroSlide((s) => (s + 1) % heroSlides.length), 6000);
    const a = setInterval(
      () => setAmenitiesSlide((s) => (s + 1) % amenitiesImages.length),
      4000,
    );
    return () => {
      clearInterval(h);
      clearInterval(a);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.localStorage.getItem("og-popup-closed") !== "1") {
      setShowPopup(true);
    }
  }, []);

  const closePopup = () => {
    setShowPopup(false);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("og-popup-closed", "1");
    }
  };

  useEffect(() => {
    document.body.style.overflow = showPopup ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showPopup]);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#location", label: "Location" },
    { href: "#amenities", label: "Amenities" },
    { href: "#gallery", label: "Gallery" },
    { href: "#developer", label: "About Us" },
  ];

  return (
    <div className="w-full overflow-x-hidden bg-background text-ink font-sans">
      {/* HEADER */}
      <header className="fixed top-4 left-4 right-4 z-50">
        <div
          className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 rounded-pill bg-surface pl-6 pr-3 py-3 shadow-soft transition-all duration-300"
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex-shrink-0"
          >
            <Logo />
          </a>
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13.5px] font-medium text-ink hover:text-gold-soft transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a
              href="#eoi"
              className="rounded-pill bg-onyx px-5 md:px-6 py-3 text-[13px] font-medium tracking-wide text-white whitespace-nowrap hover:opacity-90 transition"
            >
              Register interest
            </a>
            <div className="hidden md:flex flex-col items-center gap-1">
              <span className="text-[9px] tracking-[0.15em] font-semibold text-muted">
                MANDATE PARTNER
              </span>
              <img
                src={xanaduLogo}
                alt="Xanadu — Inspiring Momentum"
                className="h-6 w-auto"
              />
            </div>
          </div>
        </div>
      </header>

      {/* POPUP LEAD FORM */}
      {showPopup && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.currentTarget === e.target) closePopup();
          }}
        >
          <div className="w-full max-w-[480px]">
            <LeadForm
              title="Become part of the OG"
              onClose={closePopup}
            />
          </div>
        </div>
      )}

      {/* VERTICAL ENQUIRE BUTTON */}
      <a
        href="#eoi"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 rounded-l-xl bg-onyx px-3 py-3 text-[13px] font-medium tracking-wide text-white shadow-lg hover:bg-onyx/90 transition-colors"
        style={{ writingMode: "vertical-rl" }}
      >
        Enquire Now
      </a>

      {/* HERO */}
      <section className="px-4 md:px-6 pt-28">
        <div className="relative mx-auto flex h-[560px] max-w-[1280px] overflow-hidden rounded-[32px] bg-[#2c2620]">
          {heroSlides.map((s, i) => (
            <img
              key={i}
              src={s.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1100ms] ease-in-out"
              style={{ opacity: i === heroSlide ? 1 : 0 }}
            />
          ))}
          {/* Directional overlay for text legibility */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,8,6,0.55)_0%,rgba(10,8,6,0.30)_45%,rgba(10,8,6,0.10)_72%,rgba(10,8,6,0)_100%)]" />
          {/* Bottom vignette to lift content off busy lower halves */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(10,8,6,0)_0%,rgba(10,8,6,0.15)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,rgba(10,8,6,0.30)_0%,rgba(10,8,6,0)_100%)]" />

          <div className="relative z-10 flex h-full w-full max-w-[1280px] mx-auto flex-col justify-between px-6 md:px-14 py-14">
            <div className="flex-1 flex flex-col justify-center">
              {heroSlides.map(
                (s, i) =>
                  i === heroSlide && (
                    <div key={i} className="animate-fade-up">
                      {s.isFirst ? (
                        <>
                          <img
                            src={ogLogo}
                            alt="The O.G. E-City, Phase 1"
                            className="mb-6 h-24 md:h-40 w-auto max-w-[90%] drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
                          />
                          <p className="max-w-[520px] text-[15px] leading-[1.75] text-[#f7f2e8] text-shadow-md">
                            {s.sub}
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="mb-4 text-[12px] tracking-[0.28em] font-semibold text-gold text-shadow-sm">
                            {s.eyebrow}
                          </div>
                          <h1 className="font-serif text-[36px] md:text-[52px] font-semibold leading-[1.15] text-white max-w-[900px] mb-4 text-shadow-lg">
                            {s.headline}
                          </h1>
                          <p className="max-w-[520px] text-[15px] leading-[1.75] text-[#efe8d8] text-shadow-md">
                            {s.sub}
                          </p>
                        </>
                      )}
                    </div>
                  ),
              )}
            </div>

            <div>
              <div
                className="mb-8 inline-flex flex-col md:flex-row md:items-center gap-4 md:gap-6 rounded-[14px] border border-gold/55 bg-black/30 px-5 md:px-7 py-4 md:py-[18px] shadow-[0_12px_40px_rgba(0,0,0,0.35)] text-shadow-sm"
                style={{ backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)" } as CSSProperties}
              >
                <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3">
                  <span className="text-[11px] md:text-[12px] tracking-[0.16em] font-semibold text-[#e5dccf]">
                    2 BED HOMES STARTS
                  </span>
                  <span className="text-[18px] md:text-[20px] font-bold text-white">
                    ₹1.13 Cr<sup className="text-[10px]">*</sup>
                  </span>
                </div>
                <div className="hidden md:block h-8 w-px bg-gold/45" />
                <div className="block md:hidden h-px w-full bg-gold/45" />
                <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3">
                  <span className="text-[11px] md:text-[12px] tracking-[0.16em] font-semibold text-[#e5dccf]">
                    3 BED HOMES STARTS
                  </span>
                  <span className="text-[18px] md:text-[20px] font-bold text-white">
                    ₹1.35 Cr<sup className="text-[10px]">*</sup>
                  </span>
                </div>
              </div>

              <div>
                <a
                  href="#eoi"
                  className="inline-block rounded-pill bg-white px-8 py-4 text-[14px] font-semibold text-onyx hover:bg-cream transition"
                >
                  Download brochure
                </a>
              </div>
            </div>
          </div>

          <button
            aria-label="Previous slide"
            onClick={() => setHeroSlide((s) => (s + heroSlides.length - 1) % heroSlides.length)}
            className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-white/50 bg-white/10 text-white text-xl hover:bg-white/20 transition"
          >
            ‹
          </button>
          <button
            aria-label="Next slide"
            onClick={() => setHeroSlide((s) => (s + 1) % heroSlides.length)}
            className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-white/50 bg-white/10 text-white text-xl hover:bg-white/20 transition"
          >
            ›
          </button>

          <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setHeroSlide(i)}
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: i === heroSlide ? "22px" : "8px",
                  background: i === heroSlide ? "#D9A441" : "rgba(255,255,255,0.5)",
                }}
              />
            ))}
          </div>

          <div className="absolute bottom-5 right-5 md:bottom-6 md:right-8 z-20 text-[10px] md:text-[11px] text-white/70">
            T&C Apply
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-4 md:px-6 pt-10 pb-5">
        <div className="mx-auto grid max-w-[1100px] grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {statBlocks.map((s) => (
            <div
              key={s.label}
              className="rounded-[24px] bg-surface px-4 py-9 text-center shadow-soft"
            >
              <div className="font-serif text-[clamp(24px,3.2vw,44px)] text-ink whitespace-nowrap">
                {s.num}
                {!s.split && <span className="italic text-ink-soft text-[0.7em]">{s.suffix}</span>}
              </div>
              <div className="mt-2 text-[11.5px] md:text-[12.5px] tracking-[0.1em] font-medium text-muted">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT INTRO */}
      <section id="about" className="px-4 md:px-6 py-14">
        <div className="mx-auto grid max-w-[1180px] items-stretch gap-10 md:gap-16 md:grid-cols-[0.85fr_1fr]">
          <div
            className="relative h-full min-h-[320px] overflow-hidden rounded-[32px] bg-cover bg-center"
            style={{ backgroundImage: `url(${towerRender})` }}
          />
          <div>
            <div className="mb-4 text-[13px] tracking-[0.2em] font-semibold text-muted">
              THE PROJECT
            </div>
            <h2 className="font-serif text-[30px] md:text-[38px] font-semibold leading-[1.2] mb-7">
              Introducing <OGMark className="text-[1.1em] mx-1" /> of Electronic City Phase 1
            </h2>
            {[
              "The OG by Habulus brings together thoughtful planning, contemporary architecture and everyday comfort in one of Bengaluru's most established technology corridors.",
              "Every residence is designed to maximise space, natural light and functionality while offering a lifestyle enriched by landscaped greens, modern amenities and seamless connectivity.",
              "Whether you're looking for your first home, upgrading your lifestyle or investing in Bengaluru's most established growth corridor, the project offers an address built for the future.",
              "Spread across 10 acres with 5 towers, The O.G. is designed on the philosophy of master life.",
            ].map((p, i) => (
              <p key={i} className="mb-4 text-[15px] md:text-[16px] leading-[1.85] text-ink-soft">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="px-4 md:px-6 py-14 text-center">
        <div className="mx-auto max-w-[900px]">
          <div className="mb-4 text-[13px] tracking-[0.2em] font-semibold text-muted">
            THE LOCATION STORY
          </div>
          <h2 className="font-serif text-[32px] md:text-[40px] font-semibold mb-12">
            Every city has a district that{" "}
            <em className="italic text-gold-soft">defines</em> it
          </h2>
        </div>

        <div className="mx-auto mb-14 flex max-w-[980px] flex-wrap justify-center gap-4">
          {districtCards.map((d) => (
            <div
              key={d.city}
              className={`rounded-pill px-8 md:px-10 py-5 text-center ${
                d.dark ? "bg-onyx" : "bg-surface"
              }`}
            >
              <div className={`text-[15px] ${d.dark ? "text-[#cfc6b8]" : "text-muted-foreground"}`}>
                {d.city} has
              </div>
              <div className={`text-[17px] font-bold ${d.dark ? "text-gold" : "text-gold-soft"}`}>
                {d.district}
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto max-w-[760px] text-[15px] md:text-[16px] leading-[1.85] text-ink-soft mb-12">
          Today, Electronic City Phase 1 continues to stand as the city's original hub of
          innovation, opportunity and enduring growth.
        </p>

        <div className="mb-6 text-[12.5px] tracking-[0.15em] font-semibold text-muted">
          A NEIGHBOURHOOD OF GLOBAL COMPANIES
        </div>
        <div className="mx-auto flex max-w-[840px] flex-wrap justify-center gap-3">
          {companies.map((c) => (
            <div
              key={c}
              className="rounded-pill bg-white/70 px-6 py-3 text-[14px] text-ink shadow-soft/50 backdrop-blur-md border border-white/50"
            >
              {c}
            </div>
          ))}
        </div>
      </section>

      {/* EOI */}
      <section id="eoi" className="px-4 md:px-6 py-14">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 md:gap-16 rounded-[32px] bg-onyx p-8 md:p-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-5 text-[13px] tracking-[0.2em] font-semibold text-gold">
              EXPRESSION OF INTEREST
            </div>
            <h2 className="mb-5 font-serif text-[34px] md:text-[42px] font-semibold text-white">
              EOI is now <em className="italic text-gold">open</em>.
            </h2>
            <p className="mb-7 max-w-[480px] text-[15px] md:text-[16px] leading-[1.8] text-[#cfc6b8]">
              Be among the first at{" "}
              <strong className="text-white">The OG by Habulus</strong>. Register your interest to
              unlock pre-launch access — no commitment, just a head start.
            </p>
            <div className="flex flex-col gap-3">
              {eoiChecklist.map((item) => (
                <div key={item} className="flex items-baseline gap-3 text-[15px] text-[#f1ece0]">
                  <span className="text-[#8fae6f]">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <LeadForm title="Register your interest" />
        </div>
      </section>

      {/* AMENITIES */}
      <section id="amenities" className="px-4 md:px-6 py-8 text-center">
        <div className="mb-2 text-[13px] tracking-[0.2em] font-semibold text-muted">
          AMENITIES
        </div>
        <h2 className="mb-2 flex items-center justify-center gap-3 font-serif text-[32px] md:text-[40px] font-semibold">
          The <OGMark className="text-[1.1em]" /> life
        </h2>
        <p className="mx-auto mb-6 max-w-[560px] text-center text-[15px] md:text-[16px] leading-[1.7] text-ink-soft">
          Because life happens beyond four walls. More than amenities, it's a lifestyle shaped by{" "}
          <span className="font-bold text-ink">100+ curated amenities</span>.
        </p>

        <div className="mx-auto grid max-w-[1280px] items-stretch justify-center gap-6 md:gap-8 md:grid-cols-[0.9fr_1fr]">
          <div className="relative overflow-hidden rounded-[28px] min-h-[280px] md:min-h-[380px]">
            {amenitiesImages.map((a, i) => (
              <img
                key={i}
                src={a.image}
                alt={a.label}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
                style={{ opacity: i === amenitiesSlide ? 1 : 0 }}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            <div className="absolute right-4 top-4 flex gap-2">
              <button
                aria-label="Previous amenity"
                onClick={() =>
                  setAmenitiesSlide(
                    (s) => (s + amenitiesImages.length - 1) % amenitiesImages.length,
                  )
                }
                className="h-9 w-9 rounded-full border border-white/60 bg-black/35 text-white hover:bg-black/60 transition"
              >
                ‹
              </button>
              <button
                aria-label="Next amenity"
                onClick={() => setAmenitiesSlide((s) => (s + 1) % amenitiesImages.length)}
                className="h-9 w-9 rounded-full border border-white/60 bg-black/35 text-white hover:bg-black/60 transition"
              >
                ›
              </button>
            </div>
            <div className="absolute left-4 top-4 rounded-pill bg-black/35 px-3 py-1 text-[12px] tracking-[0.05em] text-white">
              {String(amenitiesSlide + 1).padStart(2, "0")} /{" "}
              {String(amenitiesImages.length).padStart(2, "0")}
            </div>
            <div className="absolute bottom-4 left-4 rounded-pill bg-white/95 px-3.5 py-1.5 text-[13px] font-medium text-onyx">
              {amenitiesImages[amenitiesSlide].label}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 place-items-center">
            {masterPillars.map((p) => (
              <div
                key={p.name}
                className="rounded-[18px] border border-gold-soft/35 bg-surface p-3 text-center w-full"
              >
                <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-gold-soft">
                  <span className="font-serif text-[18px] font-semibold text-gold-soft">
                    {p.letter}
                  </span>
                </div>
                <div className="text-[14px] font-semibold text-ink leading-tight">{p.name}</div>
              </div>
            ))}
            <p className="col-span-3 text-center text-[13px] text-ink-soft">
              ... and many more.
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="px-4 md:px-6 py-14 text-center">
        <div className="mb-4 text-[13px] tracking-[0.2em] font-semibold text-muted">GALLERY</div>
        <h2 className="mb-14 flex items-center justify-center gap-3 font-serif text-[32px] md:text-[40px] font-semibold">
          A glimpse into <OGMark className="text-[1.1em]" />
        </h2>

        <GalleryCarousel active={galleryActive} setActive={setGalleryActive} />

      </section>

      {/* DEVELOPER */}
      <section id="developer" className="px-4 md:px-6 py-14">
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 md:gap-16 md:grid-cols-[1fr_0.9fr]">
          <div>
            <div className="mb-6 text-[13px] tracking-[0.2em] font-semibold text-muted">
              ABOUT US
            </div>
            <div className="mb-7">
              <Logo />
            </div>
            <p className="max-w-[520px] text-[15px] md:text-[16px] leading-[1.85] text-ink-soft">
              Rooted in Electronic City. Inspired by the world. Aiming for India. For over a
              decade, Habulus has shaped Electronic City's residential landscape through quality,
              consistency and deep market expertise.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {devStats.map((d) => (
              <div key={d.label} className="rounded-[20px] bg-surface p-6 text-center shadow-soft">
                <div className="font-serif text-[34px] md:text-[38px] font-semibold text-ink leading-none">
                  {d.num}
                  <span className="italic text-ink">{d.suffix}</span>
                </div>
                <div className="mt-2 text-[14px] font-medium text-ink-soft">{d.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-4 md:px-6 py-14 text-center">
        <div className="mx-auto max-w-[1280px] rounded-[32px] bg-onyx p-8 md:p-14">
          <div className="mb-4 text-[13px] tracking-[0.2em] font-semibold text-gold">
            GET IN TOUCH
          </div>
          <h2 className="mb-10 font-serif text-[30px] md:text-[38px] font-semibold text-white">
            Visit <em className="italic text-gold">The O.G.</em>
          </h2>

          <div className="mx-auto mb-8 max-w-[1080px] overflow-hidden rounded-[24px]">
            <iframe
              title="The O.G. by Habulus location map"
              src="https://www.google.com/maps?q=The+O.G.+by+Habulus,+Electronic+City+Phase+1,+Bangalore,+Karnataka+560105&output=embed"
              className="h-[240px] md:h-[360px] w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <p className="mb-6 text-[15px] md:text-[16px] font-medium text-[#e8e2d4]">
            <strong className="text-white">Sales Experience Center:</strong> The O.G. by Habulus, Electronic City Phase 1, Bangalore, Karnataka 560105
          </p>

          <a
            href="https://share.google/UfOlTK0L1TYEShgia"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-7 inline-block rounded-pill bg-white px-8 py-3.5 text-[13px] font-semibold text-onyx hover:bg-cream transition"
          >
            Open in Google Maps →
          </a>

          <p className="text-[15px] text-[#cfc6b8]">
            Call us:{" "}
            <a href="tel:+91-9880008731" className="font-semibold text-gold hover:underline">
              +91-9880008731
            </a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-4 md:px-6 pb-6">
        <div className="mx-auto max-w-[1280px] rounded-[28px] bg-surface p-8 md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-onyx/10 pb-7">
            <Logo small />
            <nav className="flex flex-wrap gap-6 text-[13px] text-muted-foreground">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="hover:text-ink transition">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <p className="mt-6 mb-4 text-[12px] leading-[1.8] text-muted">
            "The O.G. by Habulus" is a marketing identity used for promotional purposes only. The
            official name as registered with RERA is "HABULUS OASIS GROVE". The information
            provided on this website is for general purposes only. Prices are subject to change
            without prior notice, and property availability is not guaranteed. All images are for
            illustrative purposes and may not reflect the actual product or property. By using this
            website, you consent to receiving updates and notifications to the mobile number and/or
            email address you have registered with us.
          </p>
          <p className="mb-3 text-[12px] text-muted">
            RERA No.: PRM/KA/RERA/1251/308/PR/070526/008630
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[12px] text-muted/80">© 2026 Habulus Group. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <span className="text-[12px] text-muted-foreground">Mandate Partner</span>
              <img src={xanaduLogo} alt="Xanadu" className="h-8 w-auto" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

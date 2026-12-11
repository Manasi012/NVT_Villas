import { createFileRoute } from "@tanstack/react-router";
import {
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Flower2,
  Footprints,
  Gamepad2,
  HeartPulse,
  Landmark,
  PartyPopper,
  Phone,
  ShieldCheck,
  Smile,
  Sofa,
  Sparkles,
  Sun,
  Trees,
  Tv,
  Waves,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { mapMetaUtmIds, resolveWebhookForUtm, type UtmParams } from "@/data/metaUtmMappings";

export const Route = createFileRoute("/")({
  component: NvtVillasLandingPage,
});

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    _tfa?: Array<Record<string, unknown>>;
    save_data_in_optima?: (formData: Record<string, string>) => Promise<boolean>;
  }
}

const OPTIMA_WEBHOOK_URL = "https://propstory.com/optima/Leads_data";
const BROCHURE_URL = "/nvt-under-the-open-sky-brochure.pdf";
const GOOGLE_MAPS_URL = "https://maps.google.com/?q=NVT+Under+The+Open+Sky+Budigere+Cross+Bengaluru";
const PHONE_NUMBER = "+91 88846 66566";
const PHONE_HREF = "tel:+918884666566";
const RERA_NUMBER = "PRM/KA/RERA/1251/446/PR/200924/007053";

function getJsonDeviceInfo(): string {
  if (typeof window === "undefined") return "{}";
  try {
    return JSON.stringify({
      userAgent: window.navigator.userAgent,
      platform: window.navigator.platform,
      language: window.navigator.language,
      screenWidth: window.screen?.width ?? 0,
      screenHeight: window.screen?.height ?? 0,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      referrer: document.referrer || "",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
    });
  } catch {
    return "{}";
  }
}

async function save_data_in_optima(
  form_data: Record<string, string>,
): Promise<boolean> {
  if (typeof window === "undefined") return false;

  const payload: Record<string, string> = {
    ...form_data,
    json: getJsonDeviceInfo(),
    page_url: window.location.href,
    created_time: new Date().toISOString().slice(0, 19).replace("T", " "),
  };

  try {
    const body = new URLSearchParams(payload).toString();
    const response = await fetch(OPTIMA_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      },
      body,
      keepalive: true,
    });
    return response.ok;
  } catch (error) {
    console.error("Optima backup webhook error:", error);
    return false;
  }
}

const heroSlides: Array<{
  image: string;
  eyebrow: string;
  headline: ReactNode;
  altHeadline: ReactNode;
  sub: string;
  mobileSub: string;
}> = [
  {
    image: "/nvt/hero-1.jpg",
    eyebrow: "PREMIUM 4 BHK TRIPLEX VILLAS | BUDIGERE CROSS, NEAR WHITEFIELD",
    headline: (
      <>
        Live Beyond Four Walls.{" "}
        <span className="text-gold">Live Under the Open Sky.</span>
      </>
    ),
    altHeadline: (
      <>
        STARTING AT <span className="text-gold">₹5.7 CR*</span>
      </>
    ),
    sub: "Experience thoughtfully designed 4 BHK luxury triplex villas at Budigere Cross, near Whitefield, Bengaluru. Spread across 6.5 acres with 74 exclusive villas and possession starting December 2026.",
    mobileSub:
      "Experience thoughtfully designed 4 BHK luxury triplex villas at Budigere Cross, near Whitefield, Bengaluru.",
  },
  {
    image: "/nvt/hero-2.jpg",
    eyebrow: "A PRIVATE VILLA LIFESTYLE, DESIGNED AROUND YOU",
    headline: (
      <>
        A New Perspective on <span className="text-gold">Luxury Living.</span>
      </>
    ),
    altHeadline: (
      <>
        74 EXCLUSIVE <span className="text-gold">4 BHK TRIPLEX VILLAS.</span>
      </>
    ),
    sub: "Discover an exclusive villa community where space, privacy and thoughtful design come together across 6.5 acres, with built-up areas ranging from 3,446 to 4,240 sq. ft.",
    mobileSub:
      "74 exclusive 4 BHK triplex villas across 6.5 acres (3,446–4,240 sq. ft.) at Budigere Cross, Near Whitefield.",
  },
  {
    image: "/nvt/hero-3.jpg",
    eyebrow: "WORK FROM HOME · LOOK UP TO MORE",
    headline: (
      <>
        Your Own Villa. <span className="text-gold">Your Own Open Sky.</span>
      </>
    ),
    altHeadline: (
      <>
        POSSESSION: <span className="text-gold">DECEMBER 2026.</span>
      </>
    ),
    sub: "Enjoy a Dedicated Home Office, Exclusive Media Room, Sky Lounge and Private Backyard designed to bring you closer to the outdoors.",
    mobileSub:
      "Dedicated Home Office, Exclusive Media Room, Sky Lounge and private outdoor spaces. Possession Dec 2026.",
  },
];

const statBlocks = [
  { num: "6.5", suffix: " Acres", label: "DEVELOPMENT AREA" },
  { num: "74", suffix: " Villas", label: "EXCLUSIVE VILLAS" },
  { num: "4 BHK", suffix: " Triplex", label: "VILLA CONFIGURATION" },
  { num: "3,446–4,240", suffix: " Sq.Ft.", label: "BUILT-UP AREA" },
  { num: "₹5.7 Cr*", suffix: "", label: "STARTING PRICE" },
];

const lifestyleFeatures = [
  {
    num: "01",
    title: "NATURAL LIGHT, NATURALLY BETTER LIVING",
    description:
      "Thoughtfully designed spaces that invite natural light and create a bright, welcoming atmosphere throughout your triplex villa.",
    image: "/nvt/gallery-1.jpg",
  },
  {
    num: "02",
    title: "YOUR OWN BACKYARD FOR EVERY OCCASION",
    description:
      "A private outdoor space for morning coffees, weekend brunches and memorable family gatherings under the open sky.",
    image: "/nvt/gallery-2.jpg",
  },
  {
    num: "03",
    title: "SPACE TO LIVE ON YOUR OWN TERMS",
    description:
      "Experience the freedom of a 4 BHK triplex villa with thoughtfully planned spaces for every member of the family.",
    image: "/nvt/gallery-3.jpg",
  },
];

const villaConfigurations = [
  {
    name: "Celeste",
    type: "4 BHK Triplex Villa",
    area: "3,446 sq. ft.",
    price: "₹5.7 Cr* Onwards",
    highlights: [
      "Spacious Living & Dining Spaces",
      "Private Backyard & Sky-Lit Interiors",
      "Dedicated Work & Family Lounge Areas",
    ],
  },
  {
    name: "Breeze",
    type: "4 BHK Triplex Villa",
    area: "3,930 sq. ft.",
    price: "₹5.7 Cr* Onwards",
    highlights: [
      "Dedicated Home Office & Media Room",
      "Expansive Sky Lounge & Terrace",
      "Private Outdoor Garden & Double-Height Volumes",
    ],
  },
  {
    name: "Aurora",
    type: "4 BHK Triplex Villa",
    area: "4,240 sq. ft.",
    price: "₹5.7 Cr* Onwards",
    highlights: [
      "Flagship 4 BHK Triplex Villa Layout",
      "Dedicated Home Office, Media Room & Sky Lounge",
      "Large Private Backyard for Family Gatherings",
    ],
  },
];

const workFromHomeHighlights = [
  {
    title: "Dedicated Home Office",
    desc: "Quiet, sunlit private workspace designed for uninterrupted productivity and video calls.",
    image: "/nvt/gallery-4.jpg",
  },
  {
    title: "Exclusive Media Room",
    desc: "An acoustic-friendly private entertainment den for movie nights, gaming and unwinding.",
    image: "/nvt/gallery-5.jpg",
  },
  {
    title: "Sky Lounge",
    desc: "An elevated lounge opening to the sky for creative breaks, evening conversations and stargazing.",
    image: "/nvt/gallery-6.jpg",
  },
  {
    title: "Spacious Living Spaces",
    desc: "Seamless indoor-outdoor living and dining areas that balance work and personal time.",
    image: "/nvt/gallery-7.jpg",
  },
];

const districtCards = [
  { city: "Whitefield", district: "Established IT & Commercial Hub", dark: true },
  { city: "Old Madras Road", district: "Key Connectivity Corridor", dark: false },
  { city: "Budigere Cross", district: "Emerging Residential Destination", dark: false },
  { city: "East Bengaluru", district: "Growing Employment & Infra Hub", dark: false },
];

const locationHighlights = [
  "Proximity to Whitefield's IT Corridor",
  "Access to Established Employment Hubs",
  "Growing Residential Neighbourhood",
  "Connectivity Through Old Madras Road",
  "6.5-Acre Low-Density Villa Community",
  "Only 74 Exclusive 4 BHK Triplex Villas",
  "Possession: December 2026",
  "Starting at ₹5.7 Cr*",
];

const eoiChecklist = [
  "Budigere Cross, Near Whitefield, Bengaluru",
  "74 Exclusive 4 BHK Triplex Villas across 6.5 Acres",
  "Celeste (3,446 sq. ft.) · Breeze (3,930 sq. ft.) · Aurora (4,240 sq. ft.)",
  "Dedicated Home Office · Exclusive Media Room · Sky Lounge",
];

const amenitiesImages = [
  { image: "/nvt/gallery-1.jpg", label: "Contemporary Triplex Villa Architecture" },
  { image: "/nvt/gallery-2.jpg", label: "Private Backyard & Landscaped Outdoors" },
  { image: "/nvt/gallery-3.jpg", label: "Sky-Lit Living & Dining Spaces" },
  { image: "/nvt/gallery-4.jpg", label: "Dedicated Home Office & Sky Lounge" },
  { image: "/nvt/gallery-5.jpg", label: "Clubhouse & Lifestyle Amenities" },
  { image: "/nvt/gallery-6.jpg", label: "6.5-Acre Gated Villa Community" },
];

const masterPillars: Array<{ icon: LucideIcon; name: string }> = [
  { icon: Briefcase, name: "Dedicated Home Office" },
  { icon: Tv, name: "Exclusive Media Room" },
  { icon: Sparkles, name: "Sky Lounge" },
  { icon: Trees, name: "Private Backyard" },
  { icon: Sofa, name: "Spacious Living Spaces" },
  { icon: Sun, name: "Sky-Lit Courtyards" },
  { icon: Waves, name: "Swimming Pool & Deck" },
  { icon: Dumbbell, name: "Fitness Centre" },
  { icon: Flower2, name: "Landscaped Gardens" },
  { icon: Gamepad2, name: "Indoor Games Lounge" },
  { icon: Landmark, name: "Community Clubhouse" },
  { icon: Smile, name: "Children's Play Area" },
  { icon: Footprints, name: "Tree-Lined Walking Trails" },
  { icon: HeartPulse, name: "Outdoor Yoga Lawn" },
  { icon: PartyPopper, name: "Multipurpose Party Hall" },
  { icon: ShieldCheck, name: "24/7 Gated Security" },
];

const devStats = [
  { num: "6.5", suffix: " Ac", label: "Development Area" },
  { num: "74", suffix: "", label: "Exclusive 4 BHK Villas" },
  { num: "4,240", suffix: " Sq.Ft.", label: "Max Villa Built-up Area" },
  { num: "Dec '26", suffix: "", label: "Possession Timeline" },
];

const galleryData = [
  {
    image: "/nvt/gallery-1.jpg",
    title: "NVT Under the Open Sky",
    caption: "4 BHK Luxury Triplex Villas at Budigere Cross, Near Whitefield",
  },
  {
    image: "/nvt/gallery-2.jpg",
    title: "Your Own Private Backyard",
    caption: "Private outdoor spaces for morning coffees and family gatherings",
  },
  {
    image: "/nvt/gallery-3.jpg",
    title: "Natural Light & Skyward Design",
    caption: "Thoughtfully designed spaces that invite natural light indoors",
  },
  {
    image: "/nvt/gallery-8.jpg",
    title: "Work From Home · Look Up to More",
    caption: "Dedicated Home Office, Exclusive Media Room & Sky Lounge",
  },
  {
    image: "/nvt/gallery-9.jpg",
    title: "Spacious Triplex Living",
    caption: "Celeste (3,446 sq. ft.), Breeze (3,930 sq. ft.) & Aurora (4,240 sq. ft.)",
  },
  {
    image: "/nvt/gallery-10.jpg",
    title: "6.5-Acre Exclusive Community",
    caption: "Only 74 luxury villas crafted by NVT Quality Lifestyle",
  },
];

const faqItems = [
  {
    question: "Where is NVT Under the Open Sky located?",
    answer:
      "NVT Under the Open Sky is located at Budigere Cross, near Whitefield, Bengaluru, offering seamless access to Whitefield's IT corridor, Old Madras Road and East Bengaluru's social infrastructure.",
    defaultOpen: true,
  },
  {
    question: "What are the villa configurations and built-up areas?",
    answer:
      "The project offers 4 BHK luxury triplex villas in three thoughtfully designed configurations: Celeste (3,446 sq. ft.), Breeze (3,930 sq. ft.), and Aurora (4,240 sq. ft.).",
  },
  {
    question: "What is the starting price and possession date?",
    answer:
      "The 4 BHK triplex villas start at ₹5.7 Cr* onwards, with possession scheduled for December 2026.",
  },
  {
    question: "What special spaces are included for Work From Home & leisure?",
    answer:
      "Every villa is designed with dedicated spaces for productivity and relaxation, including a Dedicated Home Office, an Exclusive Media Room, a Sky Lounge, spacious living areas and a private backyard.",
  },
  {
    question: "Is NVT Under the Open Sky RERA registered?",
    answer: `Yes. The project is registered under Karnataka RERA with Registration No.: ${RERA_NUMBER}.`,
  },
];

const UTM_STORAGE_KEY = "nvt_utos_utm_params";

function getUtmParams(): UtmParams {
  const empty: UtmParams = {
    utm_source: "",
    utm_sub_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    utm_id: "",
    cstm_ppc_channel: "",
    cstm_media_type: "",
    cstm_media_sub_type: "",
    Agency_Partner: "Propstory",
  };
  if (typeof window === "undefined") return empty;

  const searchParams = new URLSearchParams(window.location.search);
  const hashQueryIndex = window.location.hash.indexOf("?");
  const hashParams =
    hashQueryIndex !== -1
      ? new URLSearchParams(window.location.hash.slice(hashQueryIndex + 1))
      : new URLSearchParams();

  let stored: Partial<UtmParams> = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(UTM_STORAGE_KEY) || "{}");
  } catch {
    stored = {};
  }

  const readParam = (keys: string[], fallbackKey: keyof UtmParams): string => {
    for (const k of keys) {
      const val = searchParams.get(k) ?? hashParams.get(k);
      if (val && val.trim()) return val.trim();
    }
    return (stored[fallbackKey] as string) || "";
  };

  const extracted: UtmParams = {
    utm_source: readParam(["utm_source", "cstm_ppc_channel"], "utm_source"),
    utm_sub_source: readParam(["utm_sub_source", "cstm_media_sub_type"], "utm_sub_source"),
    utm_medium: readParam(["utm_medium", "cstm_media_type"], "utm_medium"),
    utm_campaign: readParam(["utm_campaign", "cstm_ppc_campaign"], "utm_campaign"),
    utm_term: readParam(["utm_term", "cstm_ppc_keyword"], "utm_term"),
    utm_content: readParam(["utm_content", "cstm_ppc_ad", "cstm_ppc_placement"], "utm_content"),
    utm_id: readParam(["utm_id"], "utm_id"),
    cstm_ppc_channel: readParam(["cstm_ppc_channel", "utm_source"], "cstm_ppc_channel"),
    cstm_media_type: readParam(["cstm_media_type", "utm_medium"], "cstm_media_type"),
    cstm_media_sub_type: readParam(["cstm_media_sub_type"], "cstm_media_sub_type"),
    Agency_Partner: readParam(["Agency_Partner"], "Agency_Partner") || "Propstory",
  };

  const hasAny = Object.entries(extracted).some(
    ([key, value]) => key !== "Agency_Partner" && Boolean(value),
  );
  if (hasAny) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(extracted));
    } catch {
      // ignore storage errors
    }
  }

  return extracted;
}

function triggerFileDownload(url: string, filename: string) {
  if (typeof document === "undefined") return;
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function submitLeadPayload({
  name,
  phone,
  email,
  countryCode = "+91",
  interestedIn,
  formName,
}: {
  name: string;
  phone: string;
  email: string;
  countryCode?: string;
  interestedIn: string;
  formName: string;
}): Promise<void> {
  if (typeof window === "undefined") return;

  const rawUtm = getUtmParams();
  const utm = mapMetaUtmIds(rawUtm);
  const webhookUrl = resolveWebhookForUtm(utm);

  const trimmedName = name.trim();
  const trimmedPhone = phone.trim();
  const trimmedEmail = email.trim();
  const pageUrl = window.location.href;
  const submittedAt = new Date().toISOString();

  const submission = {
    name: trimmedName,
    full_name: trimmedName,
    phone: trimmedPhone,
    countryCode,
    country_code: countryCode,
    fullPhone: `${countryCode} ${trimmedPhone}`,
    email: trimmedEmail,
    project: "NVT Under the Open Sky",
    interested_in: interestedIn,
    configuration: interestedIn,
    intent: interestedIn,
    ...utm,
    utmSource: utm.utm_source,
    utmSubSource: utm.utm_sub_source,
    utmMedium: utm.utm_medium,
    utmCampaign: utm.utm_campaign,
    utmTerm: utm.utm_term,
    utmContent: utm.utm_content,
    form_submission: formName,
    page_url: pageUrl,
    pageUrl,
    page: pageUrl,
    submitted_at: submittedAt,
    submittedAt,
  };

  const optimaFormData: Record<string, string> = {
    name: trimmedName,
    full_name: trimmedName,
    phone: trimmedPhone,
    mobile: trimmedPhone,
    number: trimmedPhone,
    country_code: countryCode,
    email: trimmedEmail,
    project: "NVT Under the Open Sky",
    project_name: "NVT Under the Open Sky",
    interested_in: interestedIn,
    configuration: interestedIn,
    form_name: formName,
    form_submission: formName,
    utm_source: utm.utm_source,
    utm_sub_source: utm.utm_sub_source,
    utm_medium: utm.utm_medium,
    utm_campaign: utm.utm_campaign,
    utm_term: utm.utm_term,
    utm_content: utm.utm_content,
    utm_id: utm.utm_id,
    cstm_ppc_channel: utm.cstm_ppc_channel,
    cstm_media_type: utm.cstm_media_type,
    cstm_media_sub_type: utm.cstm_media_sub_type,
    Agency_Partner: utm.Agency_Partner || "Propstory",
  };

  const [, response] = await Promise.all([
    save_data_in_optima(optimaFormData),
    fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/plain, */*",
      },
      body: JSON.stringify(submission),
      keepalive: true,
    }),
  ]);

  if (!response.ok) {
    throw new Error(`Webhook responded with status ${response.status}`);
  }

  try {
    window.localStorage.setItem("nvt-lead-submitted", "1");
  } catch {
    // ignore storage errors
  }
}

const STICKY_COUNTRY_CODES = [
  { code: "+91", iso: "IN", label: "India", digits: 10 },
  { code: "+971", iso: "AE", label: "UAE", digits: 9 },
  { code: "+1", iso: "US", label: "USA / Canada", digits: 10 },
  { code: "+44", iso: "GB", label: "United Kingdom", digits: 10 },
  { code: "+65", iso: "SG", label: "Singapore", digits: 8 },
  { code: "+61", iso: "AU", label: "Australia", digits: 9 },
] as const;

function CountryFlag({ code }: { code: string }) {
  if (code === "+91") {
    return (
      <svg
        width="20"
        height="14"
        viewBox="0 0 21 15"
        aria-hidden="true"
        className="shrink-0 rounded-[2px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]"
      >
        <rect width="21" height="5" fill="#FF9933" />
        <rect y="5" width="21" height="5" fill="#FFFFFF" />
        <rect y="10" width="21" height="5" fill="#138808" />
        <circle cx="10.5" cy="7.5" r="1.7" fill="none" stroke="#000080" strokeWidth="0.65" />
      </svg>
    );
  }
  const match = STICKY_COUNTRY_CODES.find((c) => c.code === code);
  return (
    <span className="inline-flex h-4 items-center rounded bg-cream px-1 text-[10px] font-semibold text-ink">
      {match?.iso ?? code}
    </span>
  );
}

function DesktopStickyLeadBar({ hidden }: { hidden: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);

  if (hidden || dismissed) return null;

  const isIndia = countryCode === "+91";

  const validateField = (field: "name" | "email" | "phone", value: string): string | undefined => {
    if (field === "name") {
      return value.trim() ? undefined : "Please enter your full name.";
    }
    if (field === "email") {
      if (value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return "Enter a valid email address.";
      }
      return undefined;
    }
    const digits = value.replace(/\D/g, "");
    if (!digits) return "Please enter your mobile number.";
    if (isIndia && digits.length !== 10) return "Enter a valid 10-digit mobile number.";
    if (!isIndia && (digits.length < 7 || digits.length > 15)) {
      return "Enter a valid mobile number.";
    }
    return undefined;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const nextErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      phone: validateField("phone", phone),
    };

    if (nextErrors.name || nextErrors.email || nextErrors.phone) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitError("");
    setSubmitting(true);

    try {
      await submitLeadPayload({
        name,
        phone: phone.replace(/\D/g, ""),
        email,
        countryCode,
        interestedIn: "Callback Request — 4 BHK Triplex Villa",
        formName: "desktop_sticky_bottom_bar",
      });
      setSubmitted(true);
      setSubmitting(false);
    } catch (error) {
      console.error("Sticky bar lead webhook failed", error);
      setSubmitError("Could not submit right now. Please try again.");
      setSubmitting(false);
    }
  };

  const activeError = errors.name || errors.email || errors.phone || submitError;

  return (
    <aside
      aria-label="Quick callback enquiry bar"
      className="fixed bottom-3 left-4 right-4 z-[95] hidden md:block"
    >
      <div className="mx-auto max-w-[1240px]">
        {activeError && !submitted && (
          <div
            role="alert"
            aria-live="polite"
            className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-onyx/95 px-3.5 py-1 text-xs font-medium text-gold shadow-soft backdrop-blur-sm"
          >
            <span>{activeError}</span>
          </div>
        )}

        <div className="rounded-[14px] border border-onyx/12 bg-[#f3f0e8]/95 px-3.5 py-2.5 shadow-[0_14px_40px_rgba(26,26,26,0.16)] backdrop-blur-md">
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="flex h-11 items-center justify-between gap-4 px-2"
            >
              <div className="flex items-center gap-2.5 text-sm font-medium text-ink">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-onyx">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                </span>
                <span>
                  Thank you, <strong className="font-semibold">{name.trim()}</strong>. Our NVT Villa
                  Advisor will call you shortly.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss confirmation"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink/60 hover:bg-black/5 hover:text-ink transition cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="sticky-bar-form-heading"
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)_auto] items-center gap-2.5 lg:gap-3"
            >
              <h2 id="sticky-bar-form-heading" className="sr-only">
                Schedule a Callback for NVT Under the Open Sky
              </h2>

              <div className="min-w-0">
                <label htmlFor="sticky-bar-name" className="sr-only">
                  Full Name (required)
                </label>
                <input
                  ref={nameRef}
                  id="sticky-bar-name"
                  name="full_name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  onBlur={() => {
                    if (name) setErrors((prev) => ({ ...prev, name: validateField("name", name) }));
                  }}
                  placeholder="Full Name"
                  aria-invalid={errors.name ? "true" : "false"}
                  className="h-11 w-full rounded-[8px] border bg-white px-3.5 text-sm text-ink placeholder:text-muted/75 focus-visible:border-onyx focus-visible:ring-2 focus-visible:ring-onyx/15 focus-visible:outline-none transition"
                  style={{
                    borderColor: errors.name ? "var(--destructive)" : "rgba(26,26,26,0.14)",
                  }}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="sticky-bar-email" className="sr-only">
                  Email Address
                </label>
                <input
                  ref={emailRef}
                  id="sticky-bar-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  onBlur={() => {
                    if (email.trim()) {
                      setErrors((prev) => ({ ...prev, email: validateField("email", email) }));
                    }
                  }}
                  placeholder="Email Address"
                  aria-invalid={errors.email ? "true" : "false"}
                  className="h-11 w-full rounded-[8px] border bg-white px-3.5 text-sm text-ink placeholder:text-muted/75 focus-visible:border-onyx focus-visible:ring-2 focus-visible:ring-onyx/15 focus-visible:outline-none transition"
                  style={{
                    borderColor: errors.email ? "var(--destructive)" : "rgba(26,26,26,0.14)",
                  }}
                />
              </div>

              <div
                className="flex h-11 min-w-0 items-center rounded-[8px] border bg-white focus-within:border-onyx focus-within:ring-2 focus-within:ring-onyx/15 transition"
                style={{
                  borderColor: errors.phone ? "var(--destructive)" : "rgba(26,26,26,0.14)",
                }}
              >
                <div className="relative flex h-full shrink-0 items-center gap-1 border-r border-onyx/10 pl-3 pr-2">
                  <CountryFlag code={countryCode} />
                  <ChevronDown className="h-3 w-3 text-ink/55 pointer-events-none" aria-hidden="true" />
                  <label htmlFor="sticky-bar-country" className="sr-only">
                    Country Code
                  </label>
                  <select
                    id="sticky-bar-country"
                    name="country_code"
                    value={countryCode}
                    onChange={(e) => {
                      setCountryCode(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  >
                    {STICKY_COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label} ({c.code})
                      </option>
                    ))}
                  </select>
                </div>

                <label htmlFor="sticky-bar-phone" className="sr-only">
                  10-Digit Mobile Number (required)
                </label>
                <input
                  ref={phoneRef}
                  id="sticky-bar-phone"
                  name="phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  autoComplete="tel-national"
                  enterKeyHint="done"
                  maxLength={isIndia ? 10 : 15}
                  value={phone}
                  onChange={(e) => {
                    const maxLen = isIndia ? 10 : 15;
                    const value = e.target.value.replace(/\D/g, "").slice(0, maxLen);
                    setPhone(value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  onBlur={() => {
                    if (phone) {
                      setErrors((prev) => ({ ...prev, phone: validateField("phone", phone) }));
                    }
                  }}
                  placeholder={isIndia ? "10-Digit Mobile No." : `${countryCode} Mobile No.`}
                  aria-invalid={errors.phone ? "true" : "false"}
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-ink placeholder:text-muted/75 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="h-11 shrink-0 rounded-[8px] bg-onyx px-5 lg:px-7 text-sm font-semibold tracking-wide text-white whitespace-nowrap hover:bg-onyx/90 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:outline-none transition disabled:opacity-60 cursor-pointer"
              >
                {submitting ? "Submitting…" : "Schedule My Callback"}
              </button>
            </form>
          )}
        </div>
      </div>
    </aside>
  );
}

function LeadForm({
  title,
  formName,
  onClose,
  downloadUrl,
  downloadFilename,
  defaultInterestedIn = "4 BHK Triplex Villa",
  compact = false,
  ctaLabel = "ENQUIRE NOW",
}: {
  title: ReactNode;
  formName: string;
  onClose?: () => void;
  downloadUrl?: string;
  downloadFilename?: string;
  defaultInterestedIn?: string;
  compact?: boolean;
  ctaLabel?: string;
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interestedIn: downloadUrl ? "Brochure & Floor Plans" : defaultInterestedIn,
  });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      interestedIn: downloadUrl ? "Brochure & Floor Plans" : defaultInterestedIn,
    }));
  }, [defaultInterestedIn, downloadUrl]);

  const validate = () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!form.phone.trim()) e.phone = "Please enter your mobile / WhatsApp number.";
    else if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "")))
      e.phone = "Enter a valid 10-digit number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address.";
    return e;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setErrors({});
    setSubmitError("");
    setSubmitting(true);

    try {
      await submitLeadPayload({
        name: form.name,
        phone: form.phone,
        email: form.email,
        countryCode: "+91",
        interestedIn: form.interestedIn,
        formName,
      });

      if (downloadUrl) {
        triggerFileDownload(
          downloadUrl,
          downloadFilename ?? "NVT-Under-The-Open-Sky-Brochure.pdf",
        );
      }

      setSubmitted(true);
      setSubmitting(false);
    } catch (error) {
      console.error("Lead webhook failed", error);
      setSubmitError("We couldn't submit your details. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`relative rounded-[24px] bg-cream shadow-elevated ${
        compact ? "p-5 md:p-7" : "p-6 md:p-8"
      }`}
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full text-sm text-ink/60 hover:bg-black/5 hover:text-ink transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      {!submitted ? (
        <form onSubmit={onSubmit} noValidate>
          {compact ? (
            <div className="mb-5 flex flex-col items-center justify-center px-6 text-center">
              <Logo small newMark />
              <h3 className="mt-3 text-base sm:text-[17px] font-semibold text-ink leading-snug">
                {downloadUrl ? "Download E-Brochure & Floor Plans" : title}
              </h3>
              <p className="mt-1 text-xs font-normal text-muted-foreground">
                {downloadUrl
                  ? "Instant access to brochure, floor plans & price sheet"
                  : "4 BHK Luxury Triplex Villas · Starting at ₹5.7 Cr*"}
              </p>
            </div>
          ) : (
            <>
              <h3 className="mb-1.5 heading-6 md:heading-5 pr-7">{title}</h3>
              <p className="mb-5 body-6 text-muted-foreground">
                Share your details and our NVT Villa Advisors will connect with you shortly.
              </p>
            </>
          )}

          <div className={compact ? "mb-3.5 text-left" : "mb-4 text-left"}>
            <label
              htmlFor={`${formName}-name`}
              className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-ink-soft uppercase"
            >
              FULL NAME <span className="text-destructive">*</span>
            </label>
            <input
              id={`${formName}-name`}
              name="full_name"
              required
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                setErrors({ ...errors, name: undefined });
              }}
              onBlur={() => {
                if (form.name && !form.name.trim()) {
                  setErrors((prev) => ({ ...prev, name: "Please enter your full name." }));
                }
              }}
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? `${formName}-name-err` : undefined}
              className={`w-full rounded-[12px] border bg-white px-3.5 text-sm sm:text-base text-ink placeholder:text-muted/60 outline-none focus:border-onyx transition ${
                compact ? "py-2.5 min-h-[44px]" : "py-3 min-h-[48px]"
              }`}
              style={{
                borderColor: errors.name ? "var(--destructive)" : "rgba(26,26,26,0.15)",
              }}
            />
            {errors.name && (
              <div id={`${formName}-name-err`} className="mt-1 caption-5 text-destructive">
                {errors.name}
              </div>
            )}
          </div>

          <div className={compact ? "mb-3.5 text-left" : "mb-4 text-left"}>
            <label
              htmlFor={`${formName}-phone`}
              className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-ink-soft uppercase"
            >
              MOBILE / WHATSAPP <span className="text-destructive">*</span>
            </label>
            <input
              id={`${formName}-phone`}
              name="phone"
              required
              value={form.phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                setForm({ ...form, phone: value });
                setErrors({ ...errors, phone: undefined });
              }}
              onBlur={() => {
                if (form.phone && !/^\d{10}$/.test(form.phone)) {
                  setErrors((prev) => ({
                    ...prev,
                    phone: "Enter a valid 10-digit number.",
                  }));
                }
              }}
              type="tel"
              inputMode="numeric"
              maxLength={10}
              pattern="[0-9]{10}"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              aria-invalid={errors.phone ? "true" : "false"}
              aria-describedby={errors.phone ? `${formName}-phone-err` : undefined}
              className={`w-full rounded-[12px] border bg-white px-3.5 text-sm sm:text-base text-ink placeholder:text-muted/60 outline-none focus:border-onyx transition ${
                compact ? "py-2.5 min-h-[44px]" : "py-3 min-h-[48px]"
              }`}
              style={{
                borderColor: errors.phone ? "var(--destructive)" : "rgba(26,26,26,0.15)",
              }}
            />
            {errors.phone && (
              <div id={`${formName}-phone-err`} className="mt-1 caption-5 text-destructive">
                {errors.phone}
              </div>
            )}
          </div>

          <div className="mb-4 text-left">
            <label
              htmlFor={`${formName}-email`}
              className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-ink-soft uppercase"
            >
              EMAIL ADDRESS
            </label>
            <input
              id={`${formName}-email`}
              name="email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                setErrors({ ...errors, email: undefined });
              }}
              onBlur={() => {
                if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
                  setErrors((prev) => ({
                    ...prev,
                    email: "Enter a valid email address.",
                  }));
                }
              }}
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@email.com (optional)"
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? `${formName}-email-err` : undefined}
              className={`w-full rounded-[12px] border bg-white px-3.5 text-sm sm:text-base text-ink placeholder:text-muted/60 outline-none focus:border-onyx transition ${
                compact ? "py-2.5 min-h-[44px]" : "py-3 min-h-[48px]"
              }`}
              style={{
                borderColor: errors.email ? "var(--destructive)" : "rgba(26,26,26,0.15)",
              }}
            />
            {errors.email && (
              <div id={`${formName}-email-err`} className="mt-1 caption-5 text-destructive">
                {errors.email}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mb-2.5 w-full rounded-pill bg-onyx px-4 py-3.5 text-xs sm:text-[13px] font-semibold tracking-[0.1em] text-white uppercase hover:opacity-90 transition disabled:opacity-60 cursor-pointer"
          >
            {submitting ? "Submitting…" : ctaLabel}
          </button>

          {submitError && (
            <p className="mb-2.5 text-center caption-5 text-destructive" role="alert">
              {submitError}
            </p>
          )}

          <a
            href={PHONE_HREF}
            className="mb-3 flex items-center justify-center gap-2 rounded-pill bg-white px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-ink border border-onyx/12 hover:border-onyx/30 transition"
          >
            <Phone className="h-3.5 w-3.5 text-gold-soft" />
            <span>{PHONE_NUMBER}</span>
          </a>

          <p className="text-center text-[11px] leading-relaxed text-ink-soft">
            KRERA Registered · Possession Dec 2026 · 74 Exclusive Villas
          </p>
        </form>
      ) : (
        <div className="px-2 py-7 text-center" role="status" aria-live="polite">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold heading-6 text-onyx">
            ✓
          </div>
          <h3 className="mb-2 heading-5">Thank you, {form.name}.</h3>
          <p className="mb-5 body-6 text-muted-foreground">
            Thank you for your interest in NVT Under the Open Sky. An NVT Villa Advisor will connect
            with you shortly.
          </p>
          {(downloadUrl || form.interestedIn.includes("Brochure")) && (
            <a
              href={downloadUrl ?? BROCHURE_URL}
              download={downloadFilename ?? "NVT-Under-The-Open-Sky-Brochure.pdf"}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-3.5 inline-flex w-full items-center justify-center rounded-pill bg-onyx px-6 py-3.5 button-sm text-white hover:opacity-90 transition"
            >
              Download Brochure & Floor Plans
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: "",
                email: "",
                phone: "",
                interestedIn: defaultInterestedIn,
              });
            }}
            className="rounded-pill border border-onyx px-6 py-2.5 button-xsm hover:bg-onyx hover:text-white transition"
          >
            Submit another
          </button>
        </div>
      )}
    </div>
  );
}

function Logo({ small = false, newMark = false }: { small?: boolean; newMark?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2 md:gap-2.5">
      {newMark ? (
        <img
          src="/nvt/nvt-quality-lifestyle-logo.png"
          alt="NVT Quality Lifestyle"
          width={370}
          height={104}
          className={small ? "h-9 sm:h-10 w-auto -mx-2" : "h-10 md:h-11 w-auto -mx-2"}
        />
      ) : (
        <img
          src="/nvt/logo-dark.png"
          alt="NVT Under the Open Sky — NVT Quality Lifestyle"
          className={small ? "h-6 sm:h-7 w-auto" : "h-7 md:h-8 w-auto"}
        />
      )}
      <span className="h-5 w-px bg-onyx/15" aria-hidden="true" />
      <div className="flex flex-col justify-center text-left">
        <span
          className={`text-box-trim font-semibold tracking-[0.04em] text-ink whitespace-nowrap leading-none ${
            small ? "text-[11px] sm:text-xs" : "text-[11.5px] sm:text-xs md:text-[13px]"
          }`}
        >
          NVT UNDER THE OPEN SKY
        </span>
        <span
          className={`text-box-trim mt-1.5 font-medium tracking-[0.12em] text-gold-soft uppercase whitespace-nowrap leading-none ${
            small ? "text-[8px] sm:text-[8.5px]" : "text-[8.5px] sm:text-[9px] md:text-[9.5px]"
          }`}
        >
          BUDIGERE CROSS · WHITEFIELD
        </span>
      </div>
    </div>
  );
}

function ProjectBrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-semibold text-gold-soft ${className}`}>
      NVT Under the Open Sky
    </span>
  );
}

function HeroCarousel({
  onEnquire,
  onDownloadBrochure,
}: {
  onEnquire: () => void;
  onDownloadBrochure: () => void;
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = heroSlides.length;
  const currentSlide = heroSlides[activeSlide];

  useEffect(() => {
    const timer = window.setInterval(
      () => setActiveSlide((slide) => (slide + 1) % totalSlides),
      6000,
    );
    return () => window.clearInterval(timer);
  }, [totalSlides]);

  const goToPrevious = () => {
    setActiveSlide((slide) => (slide + totalSlides - 1) % totalSlides);
  };

  const goToNext = () => {
    setActiveSlide((slide) => (slide + 1) % totalSlides);
  };

  return (
    <div className="relative mx-auto max-w-[1240px]">
      <div className="relative h-[calc(100dvh-164px)] min-h-[440px] max-h-[560px] md:h-[calc(100vh-125px)] md:min-h-[530px] md:max-h-[680px] overflow-hidden rounded-[24px] bg-[#2c2620] shadow-soft md:rounded-[32px]">
        {heroSlides.map((slide, index) => (
          <img
            key={slide.image}
            src={slide.image}
            alt="NVT Under the Open Sky — 4 BHK Luxury Triplex Villas"
            className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1100ms] ease-in-out"
            style={{ opacity: activeSlide === index ? 1 : 0 }}
            fetchPriority={index === 0 ? "high" : undefined}
            loading={index === 0 ? undefined : "lazy"}
            decoding="async"
          />
        ))}

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,8,6,0.14)_0%,rgba(10,8,6,0.24)_42%,rgba(10,8,6,0.72)_78%,rgba(10,8,6,0.84)_100%)] md:bg-[linear-gradient(90deg,rgba(10,8,6,0.82)_0%,rgba(10,8,6,0.52)_50%,rgba(10,8,6,0.20)_80%,rgba(10,8,6,0.08)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(10,8,6,0)_0%,rgba(10,8,6,0.2)_100%)]" />

        <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-5 md:px-20 md:py-10">
          {/* Top Pill Badge */}
          <div className="flex items-center justify-center md:justify-start">
            <button
              type="button"
              onClick={onEnquire}
              className="inline-flex max-w-full w-full md:w-auto items-center justify-center gap-1.5 sm:gap-2 rounded-pill border border-gold/55 bg-black/45 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[9.5px] sm:text-xs font-semibold tracking-[0.02em] sm:tracking-wider text-gold backdrop-blur-md hover:bg-black/60 transition cursor-pointer overflow-hidden"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold animate-pulse" />
              <span className="min-w-0 text-center leading-snug sm:whitespace-nowrap">
                POSSESSION: DECEMBER 2026 · STARTING AT ₹5.7 CR*
              </span>
            </button>
          </div>

          {/* Main Editorial Lockup */}
          <div className="mt-auto md:my-auto flex flex-col items-start animate-fade-up">
            <div className="mb-1.5 text-[10.5px] sm:text-xs font-semibold tracking-[0.06em] sm:tracking-widest text-gold text-shadow-sm">
              {currentSlide.eyebrow}
            </div>

            <h1 className="mb-1 max-w-[700px] text-2xl sm:text-3xl md:text-5xl font-semibold text-white text-shadow-lg">
              {currentSlide.headline}
            </h1>

            <div className="mb-2 title-3 sm:title-2 md:heading-5 text-[#f7f2e8] text-shadow-md">
              {currentSlide.altHeadline}
            </div>

            <p className="sm:hidden max-w-[500px] caption-2 text-[#efe8d8] text-shadow-md">
              {currentSlide.mobileSub}
            </p>
            <p className="hidden sm:block max-w-[560px] body-6 text-[#efe8d8] text-shadow-md">
              {currentSlide.sub}
            </p>

            <div className="mt-3.5 grid w-full grid-cols-2 gap-2 sm:mt-4 sm:flex sm:w-auto sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={onEnquire}
                className="min-w-0 flex items-center justify-center rounded-pill bg-gold px-2.5 sm:px-6 py-2.5 text-[10.5px] sm:text-xs font-semibold tracking-[0.03em] sm:tracking-wider text-onyx text-center sm:whitespace-nowrap hover:bg-white transition cursor-pointer"
              >
                ENQUIRE NOW
              </button>
              <button
                type="button"
                onClick={onDownloadBrochure}
                className="min-w-0 flex items-center justify-center rounded-pill border border-white/75 bg-black/40 px-2.5 sm:px-6 py-2.5 text-[10.5px] sm:text-xs font-semibold tracking-[0.03em] sm:tracking-wider text-white text-center sm:whitespace-nowrap backdrop-blur-sm hover:bg-white hover:text-onyx transition cursor-pointer"
              >
                DOWNLOAD BROCHURE
              </button>
            </div>

            <p className="hidden sm:block mt-2.5 caption-5 text-[#e5dccf] text-shadow-sm">
              RERA No.: {RERA_NUMBER}
            </p>
          </div>

          {/* Mobile: Sleek 3-Column Horizontal Glass Bar */}
          <div className="mt-3.5 grid w-full grid-cols-3 divide-x divide-gold/30 rounded-[14px] border border-gold/50 bg-black/50 px-1.5 py-2.5 text-center backdrop-blur-md md:hidden">
            <div className="min-w-0 px-1">
              <div className="text-[11px] font-semibold leading-tight text-gold truncate">
                ₹5.7 Cr*
              </div>
              <div className="mt-0.5 text-[9.5px] leading-tight text-[#e5dccf] truncate">
                Starting Price
              </div>
            </div>
            <div className="min-w-0 px-1">
              <div className="text-[11px] font-semibold leading-tight text-gold truncate">
                4 BHK Triplex
              </div>
              <div className="mt-0.5 text-[9.5px] leading-tight text-[#e5dccf] truncate">
                3,446–4,240 Sq.Ft
              </div>
            </div>
            <div className="min-w-0 px-1">
              <div className="text-[11px] font-semibold leading-tight text-white truncate">
                Dec 2026
              </div>
              <div className="mt-0.5 text-[9.5px] leading-tight text-[#e5dccf] truncate">
                74 Villas · 6.5 Ac
              </div>
            </div>
          </div>

          {/* Desktop: Full Configuration Strip */}
          <div className="hidden md:flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-3.5">
            <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl border border-gold/60 bg-black/55 px-4 py-2.5 backdrop-blur-md">
              <div>
                <div className="caption-3 tracking-wider text-[#efe8d8] uppercase">
                  4 BHK TRIPLEX VILLAS (3,446–4,240 SQ.FT.)
                </div>
                <div className="caption-5 text-white/80">
                  Budigere Cross, Near Whitefield · Possession: December 2026
                </div>
              </div>
              <span className="title-3 text-gold">Starting at ₹5.7 Cr*</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-pill border border-white/25 bg-black/45 px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-gold" />
              <span className="caption-4 text-[#f5efe4]">
                6.5 Acres · Only 74 Exclusive Triplex Villas
              </span>
            </div>
          </div>
        </div>

        {/* Left / Right Arrows (Desktop) */}
        <button
          type="button"
          onClick={goToPrevious}
          aria-label="Previous hero slide"
          className="hidden md:flex absolute left-4 top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/60 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next hero slide"
          className="hidden md:flex absolute right-4 top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/60 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Pagination Indicators */}
      <div className="mt-2.5 md:mt-3.5 flex items-center justify-center gap-2">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Go to hero slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            onClick={() => setActiveSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeSlide === index ? "w-6 bg-gold-soft" : "w-2 bg-onyx/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function NvtVillasLandingPage() {
  const [amenitiesSlide, setAmenitiesSlide] = useState(0);
  const [galleryActive, setGalleryActive] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [popupConfig, setPopupConfig] = useState<{
    title: string;
    interestedIn: string;
  }>({
    title: "Enquire About NVT Under the Open Sky",
    interestedIn: "4 BHK Triplex Villa",
  });
  const [showBrochurePopup, setShowBrochurePopup] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const isModalOpenRef = useRef(false);
  const lastModalClosedAtRef = useRef(0);

  useEffect(() => {
    getUtmParams();
    if (typeof window !== "undefined") {
      window.save_data_in_optima = save_data_in_optima;
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateScrollState = () => {
      const heroEl = heroSectionRef.current;
      if (!heroEl) {
        setScrolledPastHero(window.scrollY > window.innerHeight * 0.55);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      const isOnHeroScreen = window.scrollY < 120 || rect.bottom > window.innerHeight * 0.35;
      setScrolledPastHero(!isOnHeroScreen);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    const a = setInterval(() => setAmenitiesSlide((s) => (s + 1) % amenitiesImages.length), 4000);
    return () => {
      clearInterval(a);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setShowPopup(false);
    setShowBrochurePopup(false);

    const hasSubmittedLead = () => {
      try {
        return window.localStorage.getItem("nvt-lead-submitted") === "1";
      } catch {
        return false;
      }
    };

    if (hasSubmittedLead()) return;

    const mountedAt = Date.now();
    const initialScrollY = window.scrollY;
    let userActivelyScrolled = false;
    let midScrollTriggered = false;
    let reachedBottom = false;
    let maxScrollYAtBottom = 0;
    let scrollUpAfterBottomTriggered = false;
    let exitIntentTriggered = false;

    const canAutoOpenModal = (cooldownMs = 1500) => {
      if (hasSubmittedLead()) return false;
      if (isModalOpenRef.current) return false;
      if (Date.now() - lastModalClosedAtRef.current < cooldownMs) return false;
      return true;
    };

    const triggerPopupWithCopy = (title: string, interestedIn = "4 BHK Triplex Villa") => {
      setPopupConfig({ title, interestedIn });
      setShowPopup(true);
    };

    const handleScrollLeadFlow = () => {
      if (hasSubmittedLead()) return;
      if (Date.now() - mountedAt < 1500) return;

      const currentY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (maxScroll <= 400) return;

      if (Math.abs(currentY - initialScrollY) > 350 && currentY > 400) {
        userActivelyScrolled = true;
      }

      const scrollRatio = currentY / maxScroll;

      // 1. Mid-page scroll trigger (~50% down the page)
      if (!midScrollTriggered && userActivelyScrolled && scrollRatio >= 0.5) {
        if (canAutoOpenModal(2000)) {
          midScrollTriggered = true;
          triggerPopupWithCopy("Enquire About NVT Under the Open Sky");
          return;
        }
      }

      // 2. Track reaching the bottom of the page, then trigger again when scrolling back up
      if (currentY >= maxScroll - 240 || scrollRatio >= 0.9) {
        reachedBottom = true;
      }
      if (reachedBottom) {
        if (currentY > maxScrollYAtBottom) {
          maxScrollYAtBottom = currentY;
        } else if (
          !scrollUpAfterBottomTriggered &&
          maxScrollYAtBottom - currentY >= 160 &&
          canAutoOpenModal(1500)
        ) {
          scrollUpAfterBottomTriggered = true;
          triggerPopupWithCopy("Still Exploring? Schedule Your Private Villa Tour");
        }
      }
    };

    // 3. Exit-intent trigger when pointer moves out through top viewport edge toward tabs/close button
    const handleExitIntent = (e: MouseEvent) => {
      if (exitIntentTriggered || hasSubmittedLead()) return;
      if (Date.now() - mountedAt < 3500) return;
      if (!e.relatedTarget && e.clientY <= 20 && canAutoOpenModal(2000)) {
        exitIntentTriggered = true;
        triggerPopupWithCopy("Before You Go — Request Price Sheet & Callback");
      }
    };

    window.addEventListener("scroll", handleScrollLeadFlow, { passive: true });
    document.addEventListener("mouseout", handleExitIntent);

    return () => {
      window.removeEventListener("scroll", handleScrollLeadFlow);
      document.removeEventListener("mouseout", handleExitIntent);
    };
  }, []);

  const openModal = (
    title = "Enquire About NVT Under the Open Sky",
    interestedIn = "4 BHK Triplex Villa",
  ) => {
    setPopupConfig({ title, interestedIn });
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  useEffect(() => {
    const isModalOpen = showPopup || showBrochurePopup;
    if (isModalOpenRef.current && !isModalOpen) {
      lastModalClosedAtRef.current = Date.now();
    }
    isModalOpenRef.current = isModalOpen;

    document.body.style.overflow = isModalOpen ? "hidden" : "";
    document.body.classList.toggle("lead-modal-open", isModalOpen);
    document.body.classList.toggle("scrolled-past-hero", scrolledPastHero);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isModalOpen) {
        setShowPopup(false);
        setShowBrochurePopup(false);
      }
    };

    if (isModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      document.body.classList.remove("lead-modal-open");
    };
  }, [showPopup, showBrochurePopup, scrolledPastHero]);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#work-from-home", label: "Work From Home" },
    { href: "#floor-plans", label: "Villa Plans" },
    { href: "#location", label: "Location" },
  ];

  return (
    <div className="w-full overflow-x-hidden bg-background text-ink font-sans">
      {/* 01. HEADER */}
      <header className="fixed top-3 md:top-4 left-4 right-4 z-[110]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 rounded-pill bg-surface pl-4 pr-2.5 py-2 md:pl-6 md:pr-3 md:py-2.5 shadow-soft transition-all duration-300">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex-shrink-0"
          >
            <Logo newMark />
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="title-4 text-ink whitespace-nowrap hover:text-gold-soft transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowBrochurePopup(true)}
              className="inline-flex rounded-pill border border-onyx/25 px-5 py-2.5 button-xsm tracking-wide text-ink whitespace-nowrap hover:border-onyx hover:bg-cream transition cursor-pointer"
            >
              Download Brochure
            </button>
            <button
              type="button"
              onClick={() => openModal("Enquire About NVT Under the Open Sky", "4 BHK Triplex Villa")}
              className="rounded-pill bg-onyx px-6 py-2.5 button-sm tracking-wide text-white whitespace-nowrap hover:opacity-90 transition cursor-pointer"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-onyx/15 bg-cream text-ink hover:bg-onyx hover:text-white transition cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mx-auto mt-2 max-w-[1240px] rounded-[24px] border border-onyx/10 bg-surface p-5 shadow-elevated lg:hidden animate-fade-in">
            <nav className="flex flex-col divide-y divide-onyx/10" aria-label="Mobile navigation">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 title-4 text-ink hover:text-gold-soft transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowBrochurePopup(true);
                }}
                className="rounded-pill border border-onyx/25 px-4 py-2.5 button-xsm text-ink text-center hover:bg-cream transition cursor-pointer"
              >
                Download Brochure
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openModal("Enquire About NVT Under the Open Sky", "4 BHK Triplex Villa");
                }}
                className="rounded-pill bg-onyx px-4 py-2.5 button-xsm text-white text-center hover:opacity-90 transition cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[105] bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* COMPACT POPUP LEAD FORM MODAL */}
      {showPopup && (
        <div
          className="fixed inset-0 z-[2147483647] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          data-lead-modal="true"
          onClick={(e) => {
            if (e.currentTarget === e.target) closePopup();
          }}
        >
          <div className="w-full max-w-[430px]">
            <LeadForm
              title={popupConfig.title}
              formName="popup_lead_form"
              defaultInterestedIn={popupConfig.interestedIn}
              onClose={closePopup}
              compact
            />
          </div>
        </div>
      )}

      {/* COMPACT BROCHURE DOWNLOAD MODAL */}
      {showBrochurePopup && (
        <div
          className="fixed inset-0 z-[2147483647] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          data-lead-modal="true"
          aria-label="Download brochure form"
          onClick={(event) => {
            if (event.currentTarget === event.target) setShowBrochurePopup(false);
          }}
        >
          <div className="w-full max-w-[430px]">
            <LeadForm
              title="Download NVT Under the Open Sky Brochure"
              formName="brochure_download_form"
              defaultInterestedIn="Brochure & Floor Plans"
              onClose={() => setShowBrochurePopup(false)}
              downloadUrl={BROCHURE_URL}
              downloadFilename="NVT-Under-The-Open-Sky-Brochure.pdf"
              compact
            />
          </div>
        </div>
      )}

      {/* 01. HERO SECTION */}
      <section id="home" ref={heroSectionRef} className="px-4 md:px-6 pt-[76px] md:pt-24">
        <HeroCarousel
          onEnquire={() => openModal("Enquire About NVT Under the Open Sky", "4 BHK Triplex Villa")}
          onDownloadBrochure={() => setShowBrochurePopup(true)}
        />
      </section>

      {/* 02. PROJECT HIGHLIGHTS */}
      <section id="highlights" className="px-4 md:px-6 pt-16 pb-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center mb-11">
            <div className="mb-3 caption-3 tracking-widest text-muted uppercase">
              PROJECT HIGHLIGHTS
            </div>
            <h2 className="heading-4 md:heading-3">
              A Private Villa Lifestyle, <span className="text-gold-soft">Designed Around You.</span>
            </h2>
            <p className="mx-auto mt-3.5 max-w-[680px] body-6 md:body-3 text-ink-soft">
              Discover an exclusive villa community where space, privacy and thoughtful design come
              together at Budigere Cross, near Whitefield.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {statBlocks.map((s, idx) => (
              <div
                key={s.label}
                className={`flex min-h-[112px] sm:min-h-[128px] md:min-h-[136px] flex-col items-center justify-center rounded-[20px] sm:rounded-[24px] border border-onyx/8 bg-surface px-2.5 sm:px-3.5 py-5 sm:py-6 text-center shadow-card overflow-hidden ${
                  idx === statBlocks.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-center gap-x-1 gap-y-0.5">
                  <span className="text-box-trim text-[17px] sm:text-xl lg:text-[21px] xl:text-2xl font-semibold tracking-tight text-ink leading-tight">
                    {s.num}
                  </span>
                  {s.suffix && (
                    <span className="text-box-trim text-xs sm:text-sm font-medium text-ink-soft leading-tight">
                      {s.suffix.trim()}
                    </span>
                  )}
                </div>
                <div className="text-box-trim mt-2 sm:mt-3 text-[9px] sm:text-[10.5px] font-medium tracking-[0.06em] sm:tracking-[0.1em] text-muted uppercase leading-snug text-balance">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 text-center">
            <button
              type="button"
              onClick={() => openModal("Discover Your 4 BHK Triplex Villa", "4 BHK Triplex Villa")}
              className="rounded-pill bg-onyx px-7 py-3.5 button-sm tracking-wider text-white hover:opacity-90 transition uppercase cursor-pointer"
            >
              ENQUIRE NOW
            </button>
          </div>
        </div>
      </section>

      {/* 03. ABOUT THE PROJECT */}
      <section id="about" className="px-4 md:px-6 py-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid items-center gap-8 md:gap-14 md:grid-cols-[0.95fr_1.05fr]">
            <div className="overflow-hidden rounded-[22px] md:rounded-[28px] bg-surface shadow-soft">
              <img
                src="/nvt/about-villa.jpg"
                alt="NVT Quality Lifestyle Leadership Team"
                className="block w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col justify-center">
              <div className="mb-3 caption-3 tracking-widest text-muted uppercase">
                ABOUT THE PROJECT
              </div>
              <h2 className="heading-4 md:heading-3 mb-5">
                A New Perspective on Luxury Living at <ProjectBrandMark className="mx-1" />
              </h2>
              <p className="mb-3.5 body-6 md:body-3 text-ink-soft">
                At NVT Under the Open Sky, every home is designed to bring you closer to the
                outdoors. Spread across 6.5 acres, this exclusive community of 74 villas brings
                together contemporary architecture, spacious interiors and thoughtfully planned
                spaces.
              </p>
              <p className="mb-3.5 body-6 md:body-3 text-ink-soft">
                From private outdoor spaces to sky-inspired design, experience a lifestyle that
                gives you more room to live, work and unwind at Budigere Cross, near Whitefield,
                Bengaluru.
              </p>

              <div className="mt-3 flex flex-wrap gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => openModal("Explore NVT Under the Open Sky", "4 BHK Triplex Villa")}
                  className="inline-block rounded-pill bg-onyx px-5 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold tracking-wider text-white hover:opacity-90 transition uppercase cursor-pointer"
                >
                  EXPLORE THE PROJECT
                </button>
                <button
                  type="button"
                  onClick={() => setShowBrochurePopup(true)}
                  className="inline-block rounded-pill border border-onyx px-5 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold tracking-wider text-ink hover:bg-onyx hover:text-white transition uppercase cursor-pointer"
                >
                  DOWNLOAD BROCHURE
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. WORK FROM HOME */}
      <section id="work-from-home" className="px-4 md:px-6 py-16">
        <div className="mx-auto max-w-[1240px]">
          <div className="rounded-[34px] bg-onyx px-6 py-12 md:px-14 md:py-16 text-white shadow-elevated">
            <div className="mx-auto max-w-[780px] text-center mb-12">
              <div className="mb-3 caption-3 tracking-widest text-gold uppercase">
                WORK FROM HOME
              </div>
              <h2 className="heading-4 md:heading-3 text-white">
                Work From Home. <span className="text-gold">Look Up to More.</span>
              </h2>
              <p className="mt-4 body-6 md:body-3 text-white/80">
                Why settle for a regular workspace when your home can offer more? Enjoy dedicated
                spaces for productivity, creativity and relaxation, complemented by a lifestyle
                that lets you balance work and personal time.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {workFromHomeHighlights.map((item) => (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-[24px] border border-white/12 bg-white/5 backdrop-blur-sm flex flex-col"
                >
                  <div className="h-[180px] w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="title-3 text-gold mb-2">{item.title}</h3>
                    <p className="caption-2 text-white/75">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => openModal("Discover Your Villa", "4 BHK Triplex Villa")}
                className="rounded-pill bg-gold px-8 py-3.5 button-sm tracking-wider text-onyx hover:bg-white transition uppercase cursor-pointer"
              >
                DISCOVER YOUR VILLA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 05. LIFESTYLE & VILLA FEATURES */}
      <section className="px-4 md:px-6 py-14">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center mb-12">
            <div className="mb-3 caption-3 tracking-widest text-muted uppercase">
              LIFESTYLE & VILLA FEATURES
            </div>
            <h2 className="heading-4 md:heading-3">
              Designed for the Life <span className="text-gold-soft">You Imagine.</span>
            </h2>
            <p className="mx-auto mt-3.5 max-w-[680px] body-6 md:body-3 text-ink-soft">
              More than just spacious interiors, your villa offers room for everyday moments that
              become lifelong memories.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {lifestyleFeatures.map((g) => (
              <div
                key={g.num}
                className="group overflow-hidden rounded-[28px] bg-surface shadow-card flex flex-col"
              >
                <div className="relative h-[240px] w-full overflow-hidden">
                  <img
                    src={g.image}
                    alt={g.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 rounded-pill bg-black/60 px-3.5 py-1 caption-3 text-gold backdrop-blur-sm">
                    {g.num}
                  </span>
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="mb-2.5 heading-6 text-ink">
                      {g.num}. {g.title}
                    </h3>
                    <p className="body-6 text-ink-soft">{g.description}</p>
                  </div>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => openModal(`Explore ${g.title}`, "4 BHK Triplex Villa")}
                      className="caption-3 tracking-wider text-gold-soft uppercase hover:text-ink transition cursor-pointer"
                    >
                      EXPLORE →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. FLOOR PLANS & VILLA CONFIGURATIONS */}
      <section id="floor-plans" className="px-4 md:px-6 py-16">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center mb-12">
            <div className="mb-3 caption-3 tracking-widest text-muted uppercase">
              FLOOR PLANS & VILLA CONFIGURATIONS
            </div>
            <h2 className="heading-4 md:heading-3">
              Find the Villa That <span className="text-gold-soft">Fits Your Lifestyle.</span>
            </h2>
            <p className="mx-auto mt-3.5 max-w-[680px] body-6 md:body-3 text-ink-soft">
              Explore thoughtfully designed 4 BHK triplex villa configurations with spacious
              layouts and dedicated areas for work and leisure.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {villaConfigurations.map((villa, idx) => (
              <div
                key={villa.name}
                className={`rounded-[28px] p-8 md:p-9 shadow-card flex flex-col justify-between ${
                  idx === 2 ? "bg-onyx text-white" : "bg-surface text-ink"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-pill px-4 py-1.5 caption-3 tracking-wider uppercase ${
                      idx === 2 ? "bg-gold text-onyx" : "bg-cream text-gold-soft"
                    }`}
                  >
                    {villa.type}
                  </span>
                  <h3
                    className={`mt-4 heading-4 ${
                      idx === 2 ? "text-white" : "text-ink"
                    }`}
                  >
                    Villa {villa.name}
                  </h3>
                  <div className="mt-2 heading-5 text-gold-soft">{villa.area}</div>
                  <div
                    className={`caption-4 uppercase tracking-wider mt-0.5 ${
                      idx === 2 ? "text-white/70" : "text-muted"
                    }`}
                  >
                    Built-up Area · {villa.price}
                  </div>

                  <ul
                    className={`mt-6 space-y-2.5 body-6 ${
                      idx === 2 ? "text-white/85" : "text-ink-soft"
                    }`}
                  >
                    {villa.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft stroke-[2.2]" />
                        <span className="min-w-0 break-words">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => setShowBrochurePopup(true)}
                    className={`w-full rounded-pill px-6 py-3.5 button-sm tracking-wider uppercase transition cursor-pointer ${
                      idx === 2
                        ? "bg-gold text-onyx hover:bg-white"
                        : "bg-onyx text-white hover:opacity-90"
                    }`}
                  >
                    DOWNLOAD FLOOR PLANS
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07. LOCATION ADVANTAGE & INVESTMENT / APPRECIATION */}
      <section id="location" className="px-4 md:px-6 py-16">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center mb-12">
            <div className="mb-3 caption-3 tracking-widest text-muted uppercase">
              LOCATION ADVANTAGE · BUDIGERE CROSS, NEAR WHITEFIELD
            </div>
            <h2 className="heading-4 md:heading-3">
              Connected to Progress.{" "}
              <span className="text-gold-soft">Close to Everything That Matters.</span>
            </h2>
            <p className="mx-auto mt-3.5 max-w-[720px] body-6 md:body-3 text-ink-soft">
              Located at Budigere Cross, near Whitefield, NVT Under the Open Sky offers access to
              the growing East Bengaluru corridor. Enjoy connectivity to key business destinations,
              social infrastructure and everyday conveniences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
            {districtCards.map((d) => (
              <div
                key={d.city}
                className={`rounded-[24px] px-6 py-9 text-center shadow-card ${
                  d.dark ? "bg-onyx text-white" : "bg-surface text-ink"
                }`}
              >
                <div className="heading-5">{d.city}</div>
                <div
                  className={`mt-2 caption-3 tracking-wider uppercase ${
                    d.dark ? "text-gold" : "text-muted"
                  }`}
                >
                  {d.district}
                </div>
              </div>
            ))}
          </div>

          {/* Investment & Appreciation Card */}
          <div className="rounded-[28px] bg-surface p-8 md:p-11 shadow-card">
            <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] items-center">
              <div>
                <div className="mb-2 caption-3 tracking-widest text-gold-soft uppercase">
                  INVESTMENT & APPRECIATION
                </div>
                <h3 className="heading-4 text-ink mb-3">
                  Be Part of a Location That’s Moving Forward.
                </h3>
                <p className="body-6 md:body-3 text-ink-soft mb-4">
                  Budigere Cross is emerging as an attractive residential destination in East
                  Bengaluru. With its proximity to established IT hubs, expanding infrastructure and
                  growing residential developments, the location offers an opportunity to be part of
                  Bengaluru’s evolving growth story.
                </p>
                <div className="title-3 text-gold-soft">
                  A Home Today. A Part of Tomorrow’s Growth.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {locationHighlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-2xl bg-cream px-3.5 py-3 text-xs sm:text-sm font-medium text-ink min-w-0"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-onyx text-white">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span className="min-w-0 break-words leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => openModal("Explore the Location", "Site Visit")}
                className="rounded-pill bg-onyx px-8 py-3.5 button-sm tracking-wider text-white hover:opacity-90 transition uppercase cursor-pointer"
              >
                EXPLORE THE LOCATION
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 08. LIMITED AVAILABILITY BANNER */}
      <section className="px-4 md:px-6 py-8">
        <div className="mx-auto max-w-[1240px]">
          <div
            className="relative overflow-hidden rounded-[32px] bg-cover bg-center px-6 py-16 md:px-16 md:py-20 text-center text-white shadow-soft"
            style={{ backgroundImage: "url(/nvt/hero-2.jpg)" }}
          >
            <div className="absolute inset-0 bg-black/70" />
            <div className="relative z-10 mx-auto max-w-[760px]">
              <div className="mb-3 caption-3 tracking-widest text-gold uppercase">
                LIMITED AVAILABILITY · 74 EXCLUSIVE VILLAS
              </div>
              <h2 className="heading-3 md:heading-2 text-white mb-4">
                Your Dream Villa Shouldn’t Have to Wait.
              </h2>
              <p className="body-6 md:body-3 text-white/85 mb-6">
                An exclusive collection of 74 villas designed for those who value space, privacy
                and a better way of living. With possession starting December 2026, take the next
                step towards owning your dream villa.
              </p>
              <div className="mb-7 heading-4 text-gold">Starting at ₹5.7 Cr*</div>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openModal("Enquire Today", "4 BHK Triplex Villa")}
                  className="rounded-pill bg-gold px-7 py-3.5 button-sm tracking-wider text-onyx hover:bg-white transition uppercase cursor-pointer"
                >
                  ENQUIRE TODAY
                </button>
                <button
                  type="button"
                  onClick={() => openModal("Book Your Site Visit", "Site Visit")}
                  className="rounded-pill border border-white/80 bg-black/35 px-7 py-3.5 button-sm tracking-wider text-white hover:bg-white hover:text-onyx transition uppercase cursor-pointer"
                >
                  BOOK YOUR SITE VISIT
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09. LIFESTYLE AMENITIES & GALLERY */}
      <section id="amenities" className="px-4 md:px-6 py-16">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center mb-12">
            <div className="mb-3 caption-3 tracking-widest text-muted uppercase">
              VILLA SPECIFICATIONS & COMMUNITY AMENITIES
            </div>
            <h2 className="heading-4 md:heading-3">
              Crafted for <ProjectBrandMark className="mx-1" /> Residents
            </h2>
          </div>

          <div className="relative mb-12 h-[320px] md:h-[480px] overflow-hidden rounded-[28px] shadow-soft">
            {amenitiesImages.map((item, i) => (
              <div
                key={item.image}
                className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
                style={{
                  backgroundImage: `url(${item.image})`,
                  opacity: amenitiesSlide === i ? 1 : 0,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between gap-2 text-white">
                  <span className="min-w-0 truncate rounded-pill bg-black/55 px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-medium backdrop-blur-md">
                    {item.label}
                  </span>
                  <span className="shrink-0 caption-3 text-white/80">
                    0{i + 1} / 0{amenitiesImages.length}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-3.5 sm:grid-cols-3 md:grid-cols-4">
            {masterPillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.name}
                  className="flex items-center gap-3 sm:gap-3.5 rounded-[18px] border border-onyx/6 bg-surface p-3.5 sm:p-4 shadow-card min-w-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-gold-soft">
                    <Icon className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 text-xs sm:text-[13px] font-medium leading-snug text-ink break-words">
                    {p.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="px-4 md:px-6 py-14">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center mb-10">
            <div className="mb-2.5 caption-3 tracking-widest text-muted uppercase">
              PROJECT GALLERY
            </div>
            <h2 className="heading-4 md:heading-3">
              Inside <ProjectBrandMark className="mx-1" />
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {galleryData.map((g, i) => (
              <div
                key={g.title}
                onClick={() => setGalleryActive(i)}
                className={`group cursor-pointer overflow-hidden rounded-[24px] bg-surface shadow-card transition ${
                  galleryActive === i ? "ring-2 ring-gold-soft" : ""
                }`}
              >
                <div className="relative h-[230px] w-full overflow-hidden">
                  <img
                    src={g.image}
                    alt={g.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <div className="title-4 text-ink">{g.title}</div>
                  <div className="mt-1 caption-5 text-muted">{g.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPER HERITAGE */}
      <section className="px-4 md:px-6 py-14">
        <div className="mx-auto max-w-[1240px]">
          <div className="rounded-[34px] bg-surface px-6 py-14 md:px-14 md:py-16 shadow-card">
            <div className="mx-auto max-w-[780px] text-center">
              <div className="mb-3 caption-3 tracking-widest text-muted uppercase">
                NVT QUALITY LIFESTYLE · VILLA SPECIALISTS
              </div>
              <h2 className="heading-4 md:heading-3 mb-4">
                For Professionals, <span className="text-gold-soft">By Professionals.</span>
              </h2>
              <p className="body-6 md:body-3 text-ink-soft">
                NVT Quality Lifestyle is a professionally managed real estate company dedicated to
                developing luxury residential villa projects. Part of the NVT Group established in
                1995, every NVT villa is crafted with timeless architecture, superior materials and
                on-time delivery.
              </p>
            </div>

            <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              {devStats.map((d) => (
                <div
                  key={d.label}
                  className="flex min-h-[112px] sm:min-h-[124px] flex-col items-center justify-center rounded-[20px] sm:rounded-[24px] bg-cream px-3 py-5 sm:px-4 sm:py-6 text-center overflow-hidden"
                >
                  <div className="flex flex-wrap items-baseline justify-center gap-x-1 gap-y-0.5">
                    <span className="text-box-trim text-xl sm:text-2xl md:text-[28px] font-semibold tracking-tight text-ink leading-tight">
                      {d.num}
                    </span>
                    {d.suffix && (
                      <span className="text-box-trim text-xs sm:text-base font-medium text-ink-soft leading-tight">
                        {d.suffix.trim()}
                      </span>
                    )}
                  </div>
                  <div className="text-box-trim mt-2 sm:mt-3 text-[9.5px] sm:text-[11px] font-medium tracking-[0.06em] sm:tracking-[0.1em] text-muted uppercase leading-snug text-balance">
                    {d.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-4 md:px-6 py-14">
        <div className="mx-auto max-w-[920px]">
          <div className="text-center mb-10">
            <div className="mb-3 caption-3 tracking-widest text-muted uppercase">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="heading-4 md:heading-3">
              Everything You Need to Know About <ProjectBrandMark className="mx-1" />
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqItems.map((item) => (
              <details
                key={item.question}
                name="nvt-faq"
                open={item.defaultOpen}
                className="group rounded-[22px] bg-surface px-6 py-5 shadow-card"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 title-3 text-ink">
                  <span>{item.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3.5 body-6 text-ink-soft">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL ENQUIRY SECTION */}
      <section id="contact-form" className="px-4 md:px-6 py-16">
        <div className="mx-auto max-w-[1240px]">
          <div
            className="relative overflow-hidden rounded-[34px] bg-cover bg-center p-6 md:p-14 shadow-soft"
            style={{ backgroundImage: "url(/nvt/hero-1.jpg)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
            <div className="relative z-10 grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
              <div className="text-white">
                <span className="inline-block max-w-full rounded-pill bg-gold px-3.5 sm:px-4 py-1.5 text-[10.5px] sm:text-xs font-semibold tracking-[0.04em] sm:tracking-wider text-onyx uppercase">
                  STARTING AT ₹5.7 CR* · POSSESSION DEC 2026
                </span>
                <h2 className="mt-5 heading-3 md:heading-2 text-white">
                  Your Own Villa. <span className="text-gold">Your Own Open Sky.</span>
                </h2>
                <p className="mt-4 max-w-[540px] body-6 md:body-3 text-white/85">
                  Step into a lifestyle where space, privacy and thoughtful design come together.
                  Own a premium 4 BHK triplex villa at NVT Under the Open Sky, Budigere Cross.
                </p>

                <ul className="mt-6 space-y-2.5 body-6 text-white/90">
                  {eoiChecklist.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-onyx">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span className="min-w-0 break-words">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <LeadForm
                  title="Book Your Exclusive Site Visit Today"
                  formName="bottom_enquiry_form"
                  defaultInterestedIn="4 BHK Triplex Villa"
                  ctaLabel="GET IN TOUCH"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. LOCATION MAP & FOOTER */}
      <footer id="contact" className="px-4 md:px-6 pt-10 pb-24 md:pb-28">
        <div className="mx-auto max-w-[1240px] rounded-[34px] bg-surface p-7 md:p-14 shadow-card">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <Logo />
              <p className="mt-4 max-w-[440px] body-6 text-ink-soft">
                NVT Under the Open Sky — Premium 4 BHK Triplex Villas spread across 6.5 acres at
                Budigere Cross, near Whitefield, Bengaluru.
              </p>

              <div className="mt-6 space-y-2 body-6 text-ink-soft">
                <div>
                  <strong className="font-semibold text-ink">Project Location:</strong> Budigere
                  Cross, Near Whitefield, East Bengaluru, Karnataka
                </div>
                <div>
                  <strong className="font-semibold text-ink">Starting Price:</strong> ₹5.7 Cr*
                  Onwards (4 BHK Triplex Villas · 3,446–4,240 sq. ft.)
                </div>
                <div>
                  <strong className="font-semibold text-ink">Possession:</strong> December 2026
                </div>
                <div>
                  <strong className="font-semibold text-ink">Phone:</strong>{" "}
                  <a href={PHONE_HREF} className="underline hover:text-gold-soft">
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-cream p-4 caption-5 text-ink-soft">
                <div className="break-all sm:break-normal">
                  <strong className="font-semibold text-ink">RERA Registration No.:</strong>{" "}
                  {RERA_NUMBER}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div className="h-[260px] md:h-[300px] w-full overflow-hidden rounded-[22px] border border-black/10 bg-cream relative">
                <iframe
                  title="NVT Under the Open Sky — Budigere Cross, Near Whitefield"
                  src="https://www.google.com/maps?q=NVT+Under+The+Open+Sky+Budigere+Cross+Bengaluru&output=embed"
                  width="600"
                  height="450"
                  className="h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="caption-5 text-muted">
                  NVT Under the Open Sky · Budigere Cross, Near Whitefield
                </span>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-ink underline hover:text-gold-soft"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-black/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 caption-5 text-muted">
            <div>
              © {new Date().getFullYear()} NVT Quality Lifestyle. All rights reserved.
            </div>
            <div className="flex flex-wrap gap-5">
              <button
                type="button"
                onClick={() => openModal("Enquire Now", "4 BHK Triplex Villa")}
                className="hover:text-ink transition cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => openModal("Enquire Now", "4 BHK Triplex Villa")}
                className="hover:text-ink transition cursor-pointer"
              >
                Terms of Use
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* DESKTOP STICKY BOTTOM CALLBACK FORM BAR */}
      <DesktopStickyLeadBar hidden={showPopup || showBrochurePopup} />

      {/* MOBILE FIXED FOOTER CTA BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-onyx/95 backdrop-blur-md border-t border-gold/30 px-3 py-2.5 shadow-elevated">
        <div className="mx-auto grid max-w-[480px] grid-cols-3 gap-2">
          <a
            href={PHONE_HREF}
            className="flex items-center justify-center rounded-pill border border-white/25 bg-white/10 px-3 py-2.5 button-xsm text-white hover:bg-white/20 transition"
          >
            Call Now
          </a>
          <button
            type="button"
            onClick={() => setShowBrochurePopup(true)}
            className="flex items-center justify-center rounded-pill border border-gold/50 bg-transparent px-3 py-2.5 button-xsm text-gold hover:bg-gold/15 transition cursor-pointer"
          >
            Brochure
          </button>
          <button
            type="button"
            onClick={() => openModal("Enquire About NVT Under the Open Sky", "4 BHK Triplex Villa")}
            className="flex items-center justify-center rounded-pill bg-gold px-3 py-2.5 button-xsm text-onyx hover:bg-white transition cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </div>
  );
}

export type UtmParams = {
  utm_source: string;
  utm_sub_source: string;
  utm_medium: string;
  utm_id: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  cstm_ppc_channel: string;
  cstm_media_type: string;
  cstm_media_sub_type: string;
  Agency_Partner: string;
};

export const DEFAULT_WEBHOOK = "https://hook.eu1.make.com/v4k94d683o4ae3gvlordwutckxry3bdg";

export const CAMPAIGN_WEBHOOKS: Record<string, string> = {
  // Google Search Brand
  PS_Search_hanginggardens_Brand: "https://hook.eu1.make.com/v4k94d683o4ae3gvlordwutckxry3bdg",
  // Google Search Generic
  PS_Search_hanginggardens_Generic: "https://hook.eu1.make.com/danojllk1wyhgn89ewrhq4c5mhkmh66v",
  // Demand gen In Market
  PS_DGen_hanginggardens_InMarketRealEstate:
    "https://hook.eu1.make.com/22dm4qlcc4d2441jv8lk07eoiehd4dct",
  // Demand gen URL & Keyword
  PS_DGen_hanginggardens_keywords_url:
    "https://hook.eu1.make.com/p32gpey7omi7966gun5iow69o7khf5oj",
  // Demand gen Remarketing
  PS_DGen_hanginggardens_remarketing:
    "https://hook.eu1.make.com/uzv5un3o9xmgdmyvwu9jiod5itjan9xe",
  // Google Branding
  PS_Search_hanginggardens_Branding:
    "https://hook.eu1.make.com/0er4ubi9f2s33oxodk56s8rne2nkpa7f",
  // Taboola Branding
  Taboola_branding: "https://hook.eu1.make.com/9u2m6f1k5yo9gihy99q88wbpm82rfa9w",
  // Taboola
  Taboola: "https://hook.eu1.make.com/x8kr3i86xvqxclkj16n7jkoq7j0vkxj7",
};

const LOWERCASE_CAMPAIGN_WEBHOOKS: Record<string, string> = Object.fromEntries(
  Object.entries(CAMPAIGN_WEBHOOKS).map(([key, url]) => [key.toLowerCase(), url]),
);

export function resolveWebhookForUtm(utm: UtmParams): string {
  const campaign = utm.utm_campaign.trim();
  if (campaign) {
    const direct = CAMPAIGN_WEBHOOKS[campaign] ?? LOWERCASE_CAMPAIGN_WEBHOOKS[campaign.toLowerCase()];
    if (direct) return direct;
  }

  // Fallback heuristics if campaign name was slightly altered but channel/medium matches
  const channel = utm.cstm_ppc_channel.trim().toLowerCase();
  const source = utm.utm_source.trim().toLowerCase();
  const medium = utm.utm_medium.trim().toLowerCase();

  if (channel === "taboola" || campaign.toLowerCase().includes("taboola")) {
    if (campaign.toLowerCase().includes("brand")) {
      return CAMPAIGN_WEBHOOKS.Taboola_branding;
    }
    return CAMPAIGN_WEBHOOKS.Taboola;
  }

  if (source === "google" && medium === "branding") {
    return CAMPAIGN_WEBHOOKS.PS_Search_hanginggardens_Branding;
  }

  return DEFAULT_WEBHOOK;
}

export function mapMetaUtmIds(utm: UtmParams): UtmParams {
  return { ...utm };
}

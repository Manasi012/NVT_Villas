import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

const STATIC_RESPONSES: Record<
  string,
  { body: string; contentType: string }
> = {
  "/google346b107cdf385695.html": {
    body: "google-site-verification: google346b107cdf385695.html",
    contentType: "text/html; charset=utf-8",
  },
  "/robots.txt": {
    body:
      "User-agent: *\n" +
      "Allow: /\n" +
      "Disallow: /thank-you\n\n" +
      "Sitemap: https://gravitilivingspaces.com/sitemap.xml\n",
    contentType: "text/plain; charset=utf-8",
  },
  "/sitemap.xml": {
    body:
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      "  <url>\n" +
      "    <loc>https://gravitilivingspaces.com/marketing</loc>\n" +
      "    <lastmod>2026-11-25</lastmod>\n" +
      "    <changefreq>weekly</changefreq>\n" +
      "    <priority>1.0</priority>\n" +
      "  </url>\n" +
      "</urlset>\n",
    contentType: "application/xml; charset=utf-8",
  },
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      const staticResponse = STATIC_RESPONSES[url.pathname];
      if (
        (request.method === "GET" || request.method === "HEAD") &&
        staticResponse
      ) {
        return new Response(
          request.method === "HEAD" ? null : staticResponse.body,
          {
            status: 200,
            headers: {
              "content-type": staticResponse.contentType,
              "cache-control": "public, max-age=300",
            },
          },
        );
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

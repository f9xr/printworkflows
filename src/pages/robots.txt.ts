import { url } from "@utils/url-utils";
import type { APIRoute } from "astro";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const site = import.meta.env.SITE ?? "https://f9xr.org";
const robotsTxt = `
User-agent: *
Disallow: ${base}/_astro/

Sitemap: ${new URL(url("/sitemap-index.xml"), site).href}
`.trim();

export const GET: APIRoute = () => {
	return new Response(robotsTxt, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
};

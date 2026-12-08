/* Pronalazenje biznisa po domenu i pravljenje HTML-a stranice na serveru. */
import { unstable_cache, revalidateTag } from "next/cache";
import { headers } from "next/headers";
import { db } from "./db.mjs";
import { PG, R } from "./shared.mjs";

export function tagFor(key) { return "biz:" + key; }

/* Kesira se samo pronadjen biznis; novi domen ili slug radi odmah, bez cekanja. */
const cachedBy = (field) => async (value) => {
  const hit = await unstable_cache(async () => db.getBiz({ [field]: value }), ["biz", field, value], { tags: [tagFor(value), "biz:all"], revalidate: 3600 })();
  return hit || db.getBiz({ [field]: value });
};
const bySlug = cachedBy("slug");
const byDomain = cachedBy("domain");

export async function originOf() {
  const h = await headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "localhost").split(",")[0].trim();
  const proto = h.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  return { host: host.replace(/:\d+$/, "").replace(/^www\./, ""), origin: proto + "://" + host };
}

/* Domen klijenta ima prednost. Na adresi same platforme: ?b=slug ili DEFAULT_SLUG. */
export async function resolveBiz(url) {
  const { host, origin } = await originOf();
  let biz = await byDomain(host);
  let viaDomain = !!biz;
  if (!biz) {
    const slug = url.searchParams.get("b") || process.env.DEFAULT_SLUG;
    if (slug) biz = await bySlug(slug);
  }
  return { biz, origin, host, viaDomain };
}

export function invalidate(biz) {
  revalidateTag(tagFor(biz.slug));
  if (biz.domain) revalidateTag(tagFor(biz.domain));
}

export function withKey(biz, origin, viaDomain) {
  const data = JSON.parse(JSON.stringify(biz.data));
  data.key = biz.slug;
  data.seo = data.seo || {};
  if (!data.seo.url) data.seo.url = viaDomain ? origin : "";
  data.inbox = [];
  return data;
}

const esc = PG.esc;
export function siteDocument(biz, origin, viaDomain) {
  const D = withKey(biz, origin, viaDomain), seo = PG.seoDefaults(D);
  const canonical = seo.url ? seo.url.replace(/\/$/, "") + "/" : "";
  const page = R.page(D, null, null, { adminHref: viaDomain ? "/admin" : "/admin?b=" + biz.slug, busy: [] });
  const ogImg = D.hero.img && !/^data:/.test(D.hero.img) ? (D.hero.img.startsWith("http") ? D.hero.img : origin + D.hero.img) : "";
  const ld = JSON.stringify(PG.jsonLd(D)).replace(/</g, "\\u003c");
  const boot = JSON.stringify({ D, slug: biz.slug, viaDomain }).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="sr-Latn-ME">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(seo.title)}</title>
<meta name="description" content="${esc(seo.description)}">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">\n<meta property="og:url" content="${esc(canonical)}">` : `<meta name="robots" content="noindex">`}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(seo.title)}">
<meta property="og:description" content="${esc(seo.description)}">
<meta property="og:locale" content="sr_ME">
<meta property="og:site_name" content="${esc(D.name)}">
${ogImg ? `<meta property="og:image" content="${esc(ogImg)}">` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="ME">
<meta name="geo.placename" content="Podgorica">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(PG.fontHref(D))}">
<link rel="stylesheet" href="/assets/site.css">
<style>:root{${PG.themeCSS(D)}}</style>
<script type="application/ld+json">${ld}</script>
</head>
<body>
<div id="app">${page.html}</div>
<script>window.__BOOT__=${boot};</script>
<script src="/assets/core.js" defer></script>
<script src="/assets/render.js" defer></script>
<script src="/assets/site-client.js" defer></script>
</body>
</html>`;
}

export function htmlResponse(html, status = 200) {
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" } });
}
export function textResponse(text, type = "text/plain; charset=utf-8") {
  return new Response(text, { headers: { "content-type": type, "cache-control": "public, max-age=300" } });
}

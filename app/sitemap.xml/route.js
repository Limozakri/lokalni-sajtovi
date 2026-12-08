import { resolveBiz, textResponse } from "@/lib/site.mjs";
export const dynamic = "force-dynamic";
export async function GET(req) {
  const { biz, origin, viaDomain } = await resolveBiz(new URL(req.url));
  if (!biz || !viaDomain) return new Response("Not found", { status: 404 });
  const last = (biz.updated_at || new Date().toISOString()).slice(0, 10);
  return textResponse(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc><lastmod>${last}</lastmod></url>\n</urlset>\n`, "application/xml; charset=utf-8");
}

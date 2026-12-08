import { resolveBiz, textResponse } from "@/lib/site.mjs";
export const dynamic = "force-dynamic";
export async function GET(req) {
  const { biz, origin, viaDomain } = await resolveBiz(new URL(req.url));
  if (!biz || !viaDomain) return textResponse("User-agent: *\nDisallow: /\n");
  return textResponse(["User-agent: *", "Allow: /", "Disallow: /admin", "Disallow: /api/", "",
    "# AI pretrazivaci: dozvoljeno citanje", ...["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"].flatMap(b => ["User-agent: " + b, "Allow: /", "Disallow: /admin", ""]),
    "Sitemap: " + origin + "/sitemap.xml", ""].join("\n"));
}

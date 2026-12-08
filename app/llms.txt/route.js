import { resolveBiz, textResponse, withKey } from "@/lib/site.mjs";
import { PG } from "@/lib/shared.mjs";
export const dynamic = "force-dynamic";
export async function GET(req) {
  const { biz, origin, viaDomain } = await resolveBiz(new URL(req.url));
  if (!biz) return new Response("Not found", { status: 404 });
  return textResponse(PG.llmsTxt(withKey(biz, origin, viaDomain)));
}

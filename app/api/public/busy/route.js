import { db } from "@/lib/db.mjs";
import { resolveBiz } from "@/lib/site.mjs";
import { todayIso } from "@/lib/booking.mjs";
export const dynamic = "force-dynamic";
export async function GET(req) {
  const { biz } = await resolveBiz(new URL(req.url));
  if (!biz) return Response.json({ busy: [] });
  return Response.json({ busy: await db.busy(biz.id, todayIso()) }, { headers: { "cache-control": "no-store" } });
}

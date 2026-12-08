import { db } from "@/lib/db.mjs";
import { json, requireOwner } from "@/lib/api.mjs";
export async function GET() {
  const a = await requireOwner(); if (!a) return json({ error: "Niste prijavljeni." }, 401);
  return json({ entries: await db.listEntries(a.biz.id) });
}

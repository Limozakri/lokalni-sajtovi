import { json, requireOwner } from "@/lib/api.mjs";
import { pingIndexNow } from "@/lib/indexnow.mjs";
export async function POST() {
  const a = await requireOwner(); if (!a) return json({ error: "Niste prijavljeni." }, 401);
  if (!a.biz.domain) return json({ error: "Sajt još nema povezan domen." }, 400);
  return json(await pingIndexNow(a.biz.domain));
}

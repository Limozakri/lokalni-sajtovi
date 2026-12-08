import { db } from "@/lib/db.mjs";
import { checkPassword, hashPassword } from "@/lib/auth.js";
import { json, requireOwner } from "@/lib/api.mjs";
export async function POST(req) {
  const a = await requireOwner(); if (!a) return json({ error: "Niste prijavljeni." }, 401);
  const { current = "", next = "" } = await req.json().catch(() => ({}));
  const o = await db.getOwner(a.session.ownerId);
  if (!o || !(await checkPassword(current, o.password_hash))) return json({ error: "Trenutna lozinka nije tačna." }, 400);
  if (String(next).length < 10) return json({ error: "Nova lozinka mora imati bar 10 znakova." }, 400);
  await db.setOwnerPassword(o.id, await hashPassword(next));
  return json({ ok: true });
}

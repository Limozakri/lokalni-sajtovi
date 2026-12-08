import { db } from "@/lib/db.mjs";
import { checkPassword, createSession } from "@/lib/auth.js";
import { json, limited } from "@/lib/api.mjs";
export async function POST(req) {
  if (limited(req, 10)) return json({ error: "Previše pokušaja. Sačekajte minut." }, 429);
  const { email = "", password = "" } = await req.json().catch(() => ({}));
  const o = await db.getOwnerByEmail(String(email).trim());
  if (!o || !(await checkPassword(String(password), o.password_hash))) return json({ error: "Pogrešan email ili lozinka." }, 401);
  await createSession(o);
  return json({ ok: true });
}

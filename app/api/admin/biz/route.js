import { db } from "@/lib/db.mjs";
import { json, requireOwner } from "@/lib/api.mjs";
import { invalidate } from "@/lib/site.mjs";
import { pingIndexNow } from "@/lib/indexnow.mjs";
import { getSession } from "@/lib/auth.js";

export async function GET() {
  const a = await requireOwner(); if (!a) return json({ error: "Niste prijavljeni." }, 401);
  const o = await db.getOwner(a.session.ownerId);
  return json({ slug: a.biz.slug, domain: a.biz.domain, updated_at: a.biz.updated_at, data: a.biz.data, email: o?.email });
}

let lastPing = new Map();
export async function PUT(req) {
  const a = await requireOwner(); if (!a) return json({ error: "Niste prijavljeni." }, 401);
  const raw = await req.text();
  if (raw.length > 3_000_000) return json({ error: "Podaci su preveliki. Slike se učitavaju posebno, ne u tekst." }, 413);
  let body; try { body = JSON.parse(raw); } catch { return json({ error: "Neispravni podaci." }, 400); }
  const d = body.data;
  if (!d || typeof d !== "object" || !d.theme || !Array.isArray(d.sections) || !Array.isArray(d.hours) || !d.name) return json({ error: "Neispravni podaci." }, 400);
  if (body.base && a.biz.updated_at && body.base !== a.biz.updated_at) return json({ error: "Sajt je u međuvremenu izmijenjen u drugom prozoru. Osvježite stranicu.", conflict: true }, 409);
  delete d.inbox; delete d.login; delete d.v;
  const saved = await db.saveBizData(a.biz.id, d);
  invalidate(a.biz);
  /* IndexNow najvise jednom u 10 minuta po sajtu, da ne saljemo za svaki klik */
  let indexnow = { skipped: true };
  const now = Date.now();
  if (a.biz.domain && now - (lastPing.get(a.biz.id) || 0) > 600000) { lastPing.set(a.biz.id, now); indexnow = await pingIndexNow(a.biz.domain); }
  return json({ ok: true, updated_at: saved.updated_at, indexnow });
}

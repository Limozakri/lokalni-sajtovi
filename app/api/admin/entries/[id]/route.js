import { db } from "@/lib/db.mjs";
import { json, requireOwner } from "@/lib/api.mjs";
const OK = ["novo", "potvrdjeno", "zavrseno", "otkazano"];
export async function PATCH(req, { params }) {
  const a = await requireOwner(); if (!a) return json({ error: "Niste prijavljeni." }, 401);
  const { id } = await params; const { status } = await req.json().catch(() => ({}));
  if (!OK.includes(status)) return json({ error: "Nepoznat status." }, 400);
  const e = await db.updateEntry(a.biz.id, id, status);
  return e ? json({ ok: true }) : json({ error: "Nije pronađeno." }, 404);
}
export async function DELETE(req, { params }) {
  const a = await requireOwner(); if (!a) return json({ error: "Niste prijavljeni." }, 401);
  const { id } = await params; await db.deleteEntry(a.biz.id, id); return json({ ok: true });
}

import { db } from "@/lib/db.mjs";
import { json, requireOwner } from "@/lib/api.mjs";
const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export async function POST(req) {
  const a = await requireOwner(); if (!a) return json({ error: "Niste prijavljeni." }, 401);
  const form = await req.formData().catch(() => null); const f = form && form.get("file");
  if (!f || typeof f === "string") return json({ error: "Nema fajla." }, 400);
  const ext = TYPES[f.type]; if (!ext) return json({ error: "Dozvoljeni su JPG, PNG i WebP." }, 400);
  if (f.size > 3_000_000) return json({ error: "Slika je veća od 3 MB." }, 413);
  const url = await db.upload(a.biz.id, Buffer.from(await f.arrayBuffer()), ext);
  return json({ url });
}

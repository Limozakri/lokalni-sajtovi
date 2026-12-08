import { getSession } from "./auth.js";
import { db } from "./db.mjs";
export const json = (o, status = 200) => Response.json(o, { status, headers: { "cache-control": "no-store" } });
export async function requireOwner() {
  const s = await getSession(); if (!s) return null;
  const biz = await db.getBiz({ id: s.bizId }); if (!biz) return null;
  return { session: s, biz };
}
/* jednostavno ogranicenje: najvise N zahtjeva po IP adresi u minuti (po instanci servera) */
const hits = new Map();
export function limited(req, max = 8) {
  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim(), now = Date.now(), win = 60000;
  const arr = (hits.get(ip) || []).filter(t => now - t < win); arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > max;
}

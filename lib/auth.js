/* Prijava vlasnika: lozinka (bcrypt) i potpisani kolacic sesije. */
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";

const COOKIE = "ls_session";
function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) {
    if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET mora imati bar 32 znaka");
    return new TextEncoder().encode("dev-secret-dev-secret-dev-secret-123456");
  }
  return new TextEncoder().encode(s);
}
export const hashPassword = (p) => bcrypt.hash(p, 10);
export const checkPassword = (p, h) => bcrypt.compare(p, h || "");

export async function createSession(owner) {
  const token = await new SignJWT({ oid: owner.id, bid: owner.business_id }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("30d").sign(secret());
  const h = await headers(), https = (h.get("x-forwarded-proto") || "").startsWith("https") || process.env.VERCEL === "1";
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: https, path: "/", maxAge: 60 * 60 * 24 * 30 });
}
export async function clearSession() { (await cookies()).delete(COOKIE); }
export async function getSession() {
  const t = (await cookies()).get(COOKIE)?.value; if (!t) return null;
  try { const { payload } = await jwtVerify(t, secret()); return { ownerId: payload.oid, bizId: payload.bid }; } catch { return null; }
}

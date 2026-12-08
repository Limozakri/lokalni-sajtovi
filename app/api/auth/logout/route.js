import { clearSession } from "@/lib/auth.js";
import { json } from "@/lib/api.mjs";
export async function POST() { await clearSession(); return json({ ok: true }); }

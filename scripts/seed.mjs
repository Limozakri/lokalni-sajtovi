/* Ubacuje 14 demo biznisa i demo naloge vlasnika (lozinka demo123).
   Pokretanje: npm run seed            (preskace biznise koji vec postoje)
               npm run seed -- --force (prepisuje sadrzaj demo biznisa) */
import bcrypt from "bcryptjs";
import { db, driverName } from "../lib/db.mjs";
import { SEED } from "./seed-content.mjs";

const force = process.argv.includes("--force");
const hash = await bcrypt.hash("demo123", 10);
for (const [slug, d] of Object.entries(SEED)) {
  const exists = await db.getBiz({ slug });
  if (exists && !force) { console.log("postoji:", slug); continue; }
  const data = { ...d }; delete data.inbox; delete data.login; delete data.v;
  const b = await db.upsertBiz({ slug, domain: exists?.domain || null, data });
  await db.upsertOwner({ email: `vlasnik@${slug}.me`, password_hash: hash, business_id: b.id });
  console.log("ubacen:", slug);
}
console.log("Gotovo (" + driverName + ").");

/* Novi klijent: napravi biznis (kopija demo sablona) i nalog vlasnika.
   npm run create-owner -- --slug pekara-x --from rod --email vlasnik@pekarax.me --password TajnaLozinka --domain pekarax.me */
import bcrypt from "bcryptjs";
import { db } from "../lib/db.mjs";
import { SEED } from "./seed-content.mjs";

const arg = (n) => { const i = process.argv.indexOf("--" + n); return i > -1 ? process.argv[i + 1] : undefined; };
const slug = arg("slug"), from = arg("from"), email = arg("email"), password = arg("password"), domain = arg("domain");
if (!slug || !email || !password) { console.error("Obavezno: --slug, --email, --password (opciono --from <demo>, --domain)"); process.exit(1); }
if (password.length < 10) { console.error("Lozinka mora imati bar 10 znakova."); process.exit(1); }
let b = await db.getBiz({ slug });
if (!b) {
  if (!from || !SEED[from]) { console.error("Biznis ne postoji. Dodajte --from sa jednim od: " + Object.keys(SEED).join(", ")); process.exit(1); }
  const data = JSON.parse(JSON.stringify(SEED[from])); delete data.inbox; delete data.login; delete data.v;
  data.key = slug; data.demoBanner = false;
  b = await db.upsertBiz({ slug, domain, data });
  console.log("Napravljen biznis", slug, "od sablona", from);
} else if (domain) { b = await db.upsertBiz({ slug, domain, data: b.data }); }
await db.upsertOwner({ email, password_hash: await bcrypt.hash(password, 10), business_id: b.id });
console.log("Vlasnik:", email, "→", slug, domain ? "(" + domain + ")" : "");

/* Sloj za podatke. DATA_DRIVER=supabase za produkciju, file za lokalni rad i testove. */
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

const DRIVER = process.env.DATA_DRIVER || (process.env.SUPABASE_URL ? "supabase" : "file");

/* ---------- file driver ---------- */
const FILE = path.join(process.cwd(), "data", "db.json");
async function readDb() {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")); }
  catch { return { businesses: [], owners: [], entries: [] }; }
}
async function writeDb(db) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = FILE + "." + process.pid + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(db, null, 1));
  await fs.rename(tmp, FILE);
}

const fileDriver = {
  async getBiz({ slug, domain, id }) {
    const db = await readDb();
    return db.businesses.find(b => (id && b.id === id) || (slug && b.slug === slug) || (domain && b.domain === domain)) || null;
  },
  async listBiz() { return (await readDb()).businesses.map(({ id, slug, domain, data }) => ({ id, slug, domain, name: data.name, kind: data.kind })); },
  async upsertBiz({ slug, domain, data }) {
    const db = await readDb();
    let b = db.businesses.find(x => x.slug === slug);
    if (!b) { b = { id: crypto.randomUUID(), slug }; db.businesses.push(b); }
    b.domain = domain || b.domain || null; b.data = data; b.updated_at = new Date().toISOString();
    await writeDb(db); return b;
  },
  async saveBizData(id, data) {
    const db = await readDb(); const b = db.businesses.find(x => x.id === id);
    if (!b) return null; b.data = data; b.updated_at = new Date().toISOString(); await writeDb(db); return b;
  },
  async getOwnerByEmail(email) { return (await readDb()).owners.find(o => o.email === email.toLowerCase()) || null; },
  async getOwner(id) { return (await readDb()).owners.find(o => o.id === id) || null; },
  async upsertOwner({ email, password_hash, business_id }) {
    const db = await readDb(); let o = db.owners.find(x => x.email === email.toLowerCase());
    if (!o) { o = { id: crypto.randomUUID(), email: email.toLowerCase() }; db.owners.push(o); }
    o.password_hash = password_hash; o.business_id = business_id; await writeDb(db); return o;
  },
  async setOwnerPassword(id, password_hash) { const db = await readDb(); const o = db.owners.find(x => x.id === id); if (o) { o.password_hash = password_hash; await writeDb(db); } },
  async listEntries(business_id) { return (await readDb()).entries.filter(e => e.business_id === business_id).sort((a, b) => b.created_at.localeCompare(a.created_at)); },
  async addEntry(business_id, type, data) {
    const db = await readDb(); const e = { id: crypto.randomUUID(), business_id, type, data, status: "novo", created_at: new Date().toISOString() };
    db.entries.push(e); await writeDb(db); return e;
  },
  async updateEntry(business_id, id, status) { const db = await readDb(); const e = db.entries.find(x => x.id === id && x.business_id === business_id); if (e) { e.status = status; await writeDb(db); } return e || null; },
  async deleteEntry(business_id, id) { const db = await readDb(); db.entries = db.entries.filter(x => !(x.id === id && x.business_id === business_id)); await writeDb(db); },
  async busy(business_id, fromDate) {
    return (await readDb()).entries.filter(e => e.business_id === business_id && e.type === "termin" && e.status !== "otkazano" && e.data.date >= fromDate)
      .map(e => ({ date: e.data.date, time: e.data.time, minutes: e.data.minutes }));
  },
  async upload(business_id, buf, ext) {
    const name = business_id + "-" + crypto.randomUUID().slice(0, 8) + "." + ext;
    const dir = path.join(process.cwd(), "data", "uploads"); await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), buf); return "/uploads/" + name;
  }
};

/* ---------- supabase driver ---------- */
let sb = null;
async function client() {
  if (sb) return sb;
  const { createClient } = await import("@supabase/supabase-js");
  sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });
  return sb;
}
function must({ data, error }) { if (error) throw new Error(error.message); return data; }

const supabaseDriver = {
  async getBiz({ slug, domain, id }) {
    const c = await client(); let q = c.from("businesses").select("*").limit(1);
    q = id ? q.eq("id", id) : slug ? q.eq("slug", slug) : q.eq("domain", domain);
    return must(await q)[0] || null;
  },
  async listBiz() { const c = await client(); return must(await c.from("businesses").select("id,slug,domain,data->name,data->kind")).map(b => ({ ...b })); },
  async upsertBiz({ slug, domain, data }) {
    const c = await client(); const row = { slug, data, updated_at: new Date().toISOString() }; if (domain) row.domain = domain;
    return must(await c.from("businesses").upsert(row, { onConflict: "slug" }).select())[0];
  },
  async saveBizData(id, data) { const c = await client(); return must(await c.from("businesses").update({ data, updated_at: new Date().toISOString() }).eq("id", id).select())[0]; },
  async getOwnerByEmail(email) { const c = await client(); return must(await c.from("owners").select("*").eq("email", email.toLowerCase()).limit(1))[0] || null; },
  async getOwner(id) { const c = await client(); return must(await c.from("owners").select("*").eq("id", id).limit(1))[0] || null; },
  async upsertOwner({ email, password_hash, business_id }) { const c = await client(); return must(await c.from("owners").upsert({ email: email.toLowerCase(), password_hash, business_id }, { onConflict: "email" }).select())[0]; },
  async setOwnerPassword(id, password_hash) { const c = await client(); must(await c.from("owners").update({ password_hash }).eq("id", id)); },
  async listEntries(business_id) { const c = await client(); return must(await c.from("entries").select("*").eq("business_id", business_id).order("created_at", { ascending: false }).limit(500)); },
  async addEntry(business_id, type, data) { const c = await client(); return must(await c.from("entries").insert({ business_id, type, data, status: "novo" }).select())[0]; },
  async updateEntry(business_id, id, status) { const c = await client(); return must(await c.from("entries").update({ status }).eq("id", id).eq("business_id", business_id).select())[0] || null; },
  async deleteEntry(business_id, id) { const c = await client(); must(await c.from("entries").delete().eq("id", id).eq("business_id", business_id)); },
  async busy(business_id, fromDate) {
    const c = await client();
    return must(await c.from("entries").select("data").eq("business_id", business_id).eq("type", "termin").neq("status", "otkazano").gte("data->>date", fromDate))
      .map(e => ({ date: e.data.date, time: e.data.time, minutes: e.data.minutes }));
  },
  async upload(business_id, buf, ext) {
    const c = await client(); const name = business_id + "/" + crypto.randomUUID() + "." + ext;
    must(await c.storage.from("images").upload(name, buf, { contentType: ext === "png" ? "image/png" : ext === "svg" ? "image/svg+xml" : "image/jpeg", upsert: false }));
    return c.storage.from("images").getPublicUrl(name).data.publicUrl;
  }
};

export const db = DRIVER === "supabase" ? supabaseDriver : fileDriver;
export const driverName = DRIVER;

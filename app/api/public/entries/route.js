import { db } from "@/lib/db.mjs";
import { resolveBiz } from "@/lib/site.mjs";
import { json, limited } from "@/lib/api.mjs";
import { checkSlot, todayIso } from "@/lib/booking.mjs";
import { notifyOwner } from "@/lib/notify.mjs";

const str = (v, n = 200) => String(v ?? "").trim().slice(0, n);

export async function POST(req) {
  if (limited(req, 6)) return json({ error: "Previše slanja. Pokušajte za minut." }, 429);
  const url = new URL(req.url);
  const body = await req.json().catch(() => ({}));
  if (body.slug) url.searchParams.set("b", String(body.slug));
  const { biz } = await resolveBiz(url);
  if (!biz) return json({ error: "Sajt nije pronađen." }, 404);
  if (body.website) return json({ ok: true }); /* zamka za botove */
  const D = biz.data, on = D.sections.filter(s => s.on);
  const name = str(body.name, 80), phone = str(body.phone, 60), note = str(body.note, 2000);
  if (!name || !phone) return json({ error: "Upišite ime i telefon." }, 400);
  let type = body.type, data = { name, phone, note };

  if (type === "porudzbina" && Array.isArray(body.items)) {
    if (!D.sales) return json({ error: "Online porudžbine su isključene." }, 400);
    const products = on.filter(s => s.type === "catalog").flatMap(s => s.items);
    const items = body.items.slice(0, 50).map(it => {
      const p = products.find(x => x.id === it.id); const qty = Math.max(1, Math.min(99, parseInt(it.qty, 10) || 1));
      if (!p || !p.stock) return null; const price = p.sale && p.sale < p.price ? p.sale : p.price;
      return { name: p.name, qty, price };
    }).filter(Boolean);
    if (!items.length) return json({ error: "Korpa je prazna." }, 400);
    data.items = items; data.total = Math.round(items.reduce((a, i) => a + i.qty * i.price, 0) * 100) / 100; data.how = str(body.how, 60);
  } else if (type === "porudzbina") {
    if (!D.sales || !on.some(s => s.type === "menu")) return json({ error: "Porudžbine unaprijed su isključene." }, 400);
    if (!note) return json({ error: "Napišite šta želite." }, 400);
    data.date = str(body.date, 10); data.time = str(body.time, 5);
    if (data.date < todayIso()) return json({ error: "Datum je prošao." }, 400);
  } else if (type === "rezervacija") {
    if (!on.some(s => s.type === "menu" && s.reservations)) return json({ error: "Rezervacije su isključene." }, 400);
    data.date = str(body.date, 10); data.time = str(body.time, 5); data.people = Math.max(1, Math.min(200, parseInt(body.people, 10) || 1));
    if (data.date < todayIso()) return json({ error: "Datum je prošao." }, 400);
  } else if (type === "termin") {
    const sec = on.find(s => s.type === "booking"); const svc = sec && sec.services.find(s => s.id === body.serviceId && s.online !== false);
    if (!D.sales || !svc) return json({ error: "Online zakazivanje nije dostupno za ovu uslugu." }, 400);
    const busy = await db.busy(biz.id, todayIso());
    const err = checkSlot(D, sec, svc, str(body.date, 10), str(body.time, 5), busy);
    if (err) return json({ error: err, refresh: true }, 409);
    Object.assign(data, { service: svc.name, minutes: svc.minutes, price: svc.price, date: str(body.date, 10), time: str(body.time, 5) });
  } else if (type === "upit") {
    const sec = on.find(s => s.type === "form" && s.id === body.sectionId);
    if (!sec) return json({ error: "Forma nije dostupna." }, 400);
    if (!note) return json({ error: "Napišite poruku." }, 400);
    data.topic = str(body.topic, 120); data.label = sec.label || "Upit";
  } else return json({ error: "Nepoznata vrsta prijave." }, 400);

  const entry = await db.addEntry(biz.id, type, data);
  await notifyOwner(D, entry).catch(() => {});
  return json({ ok: true, id: entry.id });
}

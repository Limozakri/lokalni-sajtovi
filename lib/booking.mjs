/* Provjera termina na serveru: isto pravilo kao u pregledacu, ali se ne vjeruje klijentu. */
const toMin = (t) => { const [h, m] = String(t).split(":").map(Number); return h * 60 + m; };
export function todayIso(d = new Date()) {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Podgorica", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  return p;
}
function nowMinutes() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Podgorica", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  return toMin(p);
}
export function checkSlot(D, section, service, date, time, busy) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return "Neispravan datum ili vrijeme.";
  const today = todayIso(), max = todayIso(new Date(Date.now() + 15 * 864e5));
  if (date < today || date > max) return "Termin mora biti u naredne dvije sedmice.";
  const wd = (new Date(date + "T12:00:00Z").getUTCDay() + 6) % 7, h = D.hours[wd];
  if (!h) return "Taj dan ne radimo.";
  const start = toMin(time), end = start + service.minutes, step = section.step || 30;
  if (start < toMin(h[0]) || end > toMin(h[1]) || (start - toMin(h[0])) % step) return "Termin nije u radnom vremenu.";
  if (date === today && start < nowMinutes() + 30) return "Taj termin je prošao.";
  if (busy.some(b => b.date === date && start < toMin(b.time) + (b.minutes || step) && end > toMin(b.time))) return "Termin je upravo zauzet. Izaberite drugi.";
  return null;
}

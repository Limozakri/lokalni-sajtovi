/* Email vlasniku kad stigne nova prijava (preko Resend-a, ako je podesen). */
const TYPE = { porudzbina: "Nova porudžbina", rezervacija: "Nova rezervacija", termin: "Novi termin", upit: "Novi upit" };
export async function notifyOwner(D, entry) {
  const to = D.notifyEmail || D.email, key = process.env.RESEND_API_KEY, from = process.env.NOTIFY_FROM;
  if (!to || !key || !from) return { skipped: true };
  const d = entry.data, lines = [
    (TYPE[entry.type] || "Nova prijava") + (d.label ? " (" + d.label + ")" : ""),
    "Ime: " + d.name, "Telefon: " + d.phone,
    d.service ? "Usluga: " + d.service : "", d.date ? "Datum: " + d.date.split("-").reverse().join(".") + (d.time ? " u " + d.time : "") : "",
    d.people ? "Broj osoba: " + d.people : "", d.topic ? "Tema: " + d.topic : "",
    d.items ? d.items.map(i => i.qty + " x " + i.name).join("\n") + "\nUkupno: " + d.total + " €" : "",
    d.how ? "Preuzimanje: " + d.how : "", d.note ? "Poruka: " + d.note : "", "", "Sve prijave: admin panel sajta."
  ].filter(Boolean).join("\n");
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: "Bearer " + key, "content-type": "application/json" },
      body: JSON.stringify({ from, to, subject: (TYPE[entry.type] || "Nova prijava") + " – " + D.name, text: lines }) });
    return { status: r.status };
  } catch (e) { return { error: String(e) }; }
}

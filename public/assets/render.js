/* Crtanje javnog sajta. Isti kod radi na serveru (za Google i AI) i u pregledacu. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./core.js"));
  else root.PGRender = factory(root.PG);
})(typeof self !== "undefined" ? self : this, function (PG) {
  "use strict";
  var E = PG.esc;

  function page(D, ui, cart, ctx) {
    ui = ui || { cat: {}, q: {}, svc: null, day: null, slot: null, sent: {} };
    cart = cart || {};
    ctx = ctx || {};
    if (!ctx.adminHref) ctx.adminHref = "/admin";
  function on() { return D.sections.filter(function (s) { return s.on; }); }
  function has(type) { return on().some(function (s) { return s.type === type; }); }
  function rating() { return String(D.rating).replace(".", ","); }

  /* ---------- okvir ---------- */
  function header() {
    var nav = on().filter(function (s) { return s.nav; }).slice(0, 4).map(function (s, i) {
      return '<a' + (i > 1 ? ' class="hide-sm"' : '') + ' href="#' + E(s.anchor) + '">' + E(s.nav) + '</a>';
    }).join("");
    return (D.demoBanner ? '<div class="demo-bar">Demo verzija: sadržaj i cijene su primjer, vlasnik ih mijenja u <a href="' + ctx.adminHref + '">admin panelu</a>.</div>' : "") +
      '<header class="top"><div class="wrap"><a href="#top" class="logo" aria-label="' + E(D.name) + ', početna">' + PG.logoHTML(D, 42) + '</a>' +
      '<nav aria-label="Glavni meni">' + nav + '<a class="hide-sm" href="#kontakt">Kontakt</a><a class="btn small" href="' + PG.telHref(D.phone) + '">' + E(PG.prettyPhone(D.phone)) + '</a></nav></div></header>';
  }

  function heroTarget() {
    var t = on().filter(function (s) { return s.anchor === D.hero.ctaTarget; })[0] || on().filter(function (s) { return s.nav; })[0];
    return t ? "#" + t.anchor : "#kontakt";
  }

  function hero() {
    var h = D.hero;
    var media = h.img
      ? '<div class="hero-media"><img src="' + E(h.img) + '" alt="' + E(D.name + ", " + D.tagline + ", Podgorica") + '" fetchpriority="high"><div class="hero-badge"><strong>' + rating() + ' ★</strong><span class="muted">' + D.reviews + ' recenzija na Google-u</span></div></div>'
      : '<div class="hero-panel">' + PG.logoHTML(D, 140).replace('class="logo-text"', 'class="logo-text" style="font-size:30px"') + '<span class="chip">' + rating() + ' ★ · ' + D.reviews + ' recenzija na Google-u</span></div>';
    return '<section class="hero" id="top"><div class="wrap"><div><p class="eyebrow">' + E(D.tagline) + ' · Podgorica</p><h1>' + E(h.title) + '</h1><p class="lead">' + E(h.subtitle) + '</p>' +
      '<div class="actions"><a class="btn" href="' + heroTarget() + '">' + E(h.cta) + '</a><a class="btn ghost" href="' + PG.telHref(D.phone) + '">Pozovi</a></div>' +
      '<p class="muted" style="margin-top:22px">' + E(PG.hoursToday(D)) + ' · ' + E(D.address) + '</p></div>' + media + '</div></section>';
  }

  function about() {
    return '<section class="section alt" id="o-nama"><div class="wrap" style="max-width:820px"><p class="eyebrow">O nama</p><h2>' + E(D.name) + '</h2><p class="lead" style="max-width:none">' + E(D.about) + '</p></div></section>';
  }

  function contact() {
    var today = (new Date().getDay() + 6) % 7;
    var rows = D.hours.map(function (h, i) { return '<tr' + (i === today ? ' class="today"' : '') + '><td>' + PG.DAYS[i] + '</td><td>' + (h ? h[0] + "–" + h[1] : "zatvoreno") + '</td></tr>'; }).join("");
    var links = [];
    if (D.instagram) links.push('<a href="' + E(D.instagram) + '" target="_blank" rel="noopener">Instagram</a>');
    if (D.facebook) links.push('<a href="' + E(D.facebook) + '" target="_blank" rel="noopener">Facebook</a>');
    return '<section class="section" id="kontakt"><div class="wrap info"><div><p class="eyebrow">Radno vrijeme</p><table class="hours"><tbody>' + rows + '</tbody></table></div>' +
      '<div><p class="eyebrow">Kontakt</p><address style="font-style:normal"><h2 style="font-size:36px">' + E(D.address) + '</h2></address><div class="row" style="margin-top:22px"><a class="btn" href="' + PG.telHref(D.phone) + '">Pozovi ' + E(PG.prettyPhone(D.phone)) + '</a>' +
      '<a class="btn ghost" href="' + E(D.maps) + '" target="_blank" rel="noopener">Otvori mapu</a></div>' +
      (D.email ? '<p><a href="mailto:' + E(D.email) + '">' + E(D.email) + '</a></p>' : '') + (links.length ? '<p class="row">' + links.join(" ") + '</p>' : '') + '</div></div></section>' +
      '<footer><div class="wrap"><span>© ' + new Date().getFullYear() + ' ' + E(D.name) + '</span><a href="' + ctx.adminHref + '">Prijava za vlasnika</a></div></footer>';
  }

  function head(s, extra) {
    return (s.eyebrow ? '<p class="eyebrow">' + E(s.eyebrow) + '</p>' : '') + (s.title ? '<h2>' + E(s.title) + '</h2>' : '') + (s.text ? '<p class="lead">' + E(s.text) + '</p>' : '') + (extra || "");
  }
  function wrapSec(s, inner, alt) { return '<section class="section' + (alt ? ' alt' : '') + '" id="' + E(s.anchor) + '"><div class="wrap">' + inner + '</div></section>'; }
  function okBox(k, text) { return ui.sent[k] ? '<div class="ok" role="status" style="margin-bottom:16px">' + E(text) + '</div>' : ''; }
  function img(src, alt, cls) { return src ? '<img class="' + (cls || "thumb") + '" src="' + E(src) + '" alt="' + E(alt || "") + '" loading="lazy">' : '<div class="' + (cls || "thumb") + ' ph" aria-hidden="true">' + E((alt || "?")[0]) + '</div>'; }

  /* ---------- sekcije ---------- */
  var R = {};

  R.notice = function (s) {
    return '<section id="' + E(s.anchor) + '" style="background:var(--accent);color:var(--on-accent)"><div class="wrap row between" style="padding-top:22px;padding-bottom:22px"><strong style="font-family:var(--font-display);font-size:24px;text-transform:var(--head-transform)">' + E(s.title) + '</strong><span>' + E(s.text) + '</span></div></section>';
  };

  R.tiles = function (s) {
    return wrapSec(s, head(s) + '<div class="grid" style="margin-top:28px">' + s.items.map(function (t) {
      return '<div class="card">' + img(t.img, t.name) + '<div class="body"><h3>' + E(t.name) + '</h3><p class="muted" style="margin:0">' + E(t.text) + '</p></div></div>';
    }).join("") + '</div>');
  };

  function allProducts() { var out = []; D.sections.forEach(function (s) { if (s.type === "catalog") out = out.concat(s.items); }); return out; }
  function product(id) { return allProducts().filter(function (p) { return p.id === id; })[0]; }
  function unit(p) { return p.sale && p.sale < p.price ? p.sale : p.price; }

  R.catalog = function (s, idx) {
    var cat = ui.cat[s.id] || "Sve", q = (ui.q[s.id] || "").toLowerCase(), anySale = s.items.some(function (p) { return p.sale && p.sale < p.price; });
    var cats = ["Sve"].concat(anySale ? ["Akcija"] : [], s.cats.length > 1 ? s.cats : []);
    var list = s.items.filter(function (p) {
      if (cat === "Akcija" && !(p.sale && p.sale < p.price)) return false;
      if (cat !== "Sve" && cat !== "Akcija" && p.cat !== cat) return false;
      return !q || (p.name + " " + p.desc).toLowerCase().indexOf(q) > -1;
    });
    var cards = list.map(function (p) {
      var sale = p.sale && p.sale < p.price, price = s.showPrices ? '<span class="price">' + PG.money(sale ? p.sale : p.price) + (sale ? '<s>' + PG.money(p.price) + '</s>' : '') + '</span>' : '<span></span>';
      var act = !p.stock ? '<span class="muted">Nema na stanju</span>' : D.sales ? '<button class="btn small" data-add="' + p.id + '">Dodaj</button>' : '<span class="muted" style="font-size:14px">Na stanju</span>';
      return '<article class="card" style="position:relative">' + img(p.img, p.name) + (sale && s.showPrices ? '<span class="badge">Akcija</span>' : '') +
        '<div class="body"><h3>' + E(p.name) + '</h3>' + (p.desc ? '<p class="muted" style="margin:0;font-size:15px">' + E(p.desc) + '</p>' : '') +
        '<div class="row between" style="margin-top:auto">' + price + act + '</div></div></article>';
    }).join("") || '<p class="empty">Nema proizvoda za ovaj izbor.</p>';
    var filters = s.items.length > 4 ? '<div class="filters" role="group" aria-label="Kategorije">' + cats.map(function (k) { return '<button type="button" data-sec="' + s.id + '" data-cat="' + E(k) + '" aria-pressed="' + (cat === k) + '">' + E(k) + '</button>'; }).join("") +
      '<input class="search" type="search" data-sec="' + s.id + '" placeholder="Pretraga" aria-label="Pretraga" value="' + E(ui.q[s.id] || "") + '"></div>' : '<div style="height:28px"></div>';
    var note = D.sales ? '' : '<p class="muted" style="margin:16px 0 0">Za dostupnost i rezervaciju pozovite <a href="' + PG.telHref(D.phone) + '">' + E(PG.prettyPhone(D.phone)) + '</a> ili svratite u radnju.</p>';
    return wrapSec(s, head(s, note) + filters + '<div class="grid">' + cards + '</div>', idx % 2);
  };

  R.menu = function (s) {
    var cats = s.cats.map(function (c) {
      var its = s.items.filter(function (i) { return i.cat === c; });
      if (!its.length) return "";
      return '<div class="menu-cat"><h3>' + E(c) + '</h3>' + its.map(function (i) {
        return '<div class="menu-item"><div><span class="name">' + E(i.name) + '</span>' + (i.tag ? '<span class="tag">' + E(i.tag) + '</span>' : '') + (i.desc ? '<div class="muted" style="font-size:15px">' + E(i.desc) + '</div>' : '') + '</div><span class="dots"></span><span class="price">' + PG.money(i.price) + '</span></div>';
      }).join("") + '</div>';
    }).join("");
    var spec = s.specials.length ? '<div class="special"><p class="eyebrow" style="color:inherit;opacity:.85">Danas</p>' + s.specials.map(function (x) {
      return '<div class="menu-item"><div><span class="name">' + E(x.name) + '</span>' + (x.note ? '<div style="font-size:15px;opacity:.85">' + E(x.note) + '</div>' : '') + '</div><span class="dots"></span><span class="price">' + PG.money(x.price) + '</span></div>';
    }).join("") + '</div>' : '';
    var forms = (s.reservations ? reservationForm() : "") + (D.sales ? preorderForm() : "");
    var side = spec + forms;
    return wrapSec(s, '<div class="' + (side ? 'info' : '') + '" style="align-items:start"><div>' + head(s) + cats + '</div>' + (side ? '<div class="steps" style="position:sticky;top:96px">' + side + '</div>' : '') + '</div>');
  };

  function reservationForm() {
    return '<div><h3 style="margin-bottom:12px">Rezervišite sto</h3>' + okBox("rezervacija", "Hvala! Rezervacija je poslata, javljamo se da potvrdimo.") +
      '<form class="panel" data-form="rezervacija"><div class="field"><label for="r-date">Datum</label><input id="r-date" name="date" type="date" required min="' + iso(new Date()) + '"></div>' +
      '<div class="field"><label for="r-time">Vrijeme</label><input id="r-time" name="time" type="time" required></div>' +
      '<div class="field"><label for="r-n">Broj osoba</label><input id="r-n" name="people" type="number" min="1" max="60" value="2" required></div>' +
      '<div class="field"><label for="r-name">Ime</label><input id="r-name" name="name" required autocomplete="name"></div>' +
      '<div class="field full"><label for="r-phone">Telefon</label><input id="r-phone" name="phone" type="tel" required autocomplete="tel"></div>' +
      '<button class="btn full" type="submit">Pošalji rezervaciju</button></form></div>';
  }
  function preorderForm() {
    return '<div><h3 style="margin-bottom:12px">Naruči unaprijed</h3>' + okBox("porudzbina", "Hvala! Porudžbina je poslata, spremamo je za dogovoreno vrijeme.") +
      '<form class="panel" data-form="porudzbina"><div class="field full"><label for="p-what">Šta želite</label><textarea id="p-what" name="note" required></textarea></div>' +
      '<div class="field"><label for="p-date">Datum preuzimanja</label><input id="p-date" name="date" type="date" required min="' + iso(new Date()) + '"></div>' +
      '<div class="field"><label for="p-time">Vrijeme</label><input id="p-time" name="time" type="time" required></div>' +
      '<div class="field"><label for="p-name">Ime</label><input id="p-name" name="name" required autocomplete="name"></div>' +
      '<div class="field"><label for="p-phone">Telefon</label><input id="p-phone" name="phone" type="tel" required autocomplete="tel"></div>' +
      '<button class="btn full" type="submit">Pošalji porudžbinu</button></form></div>';
  }

  /* termini */
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function toMin(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function toHM(m) { return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  function bookingSec() { return on().filter(function (s) { return s.type === "booking"; })[0]; }
  function svc(id) { var b = bookingSec(); return b && b.services.filter(function (s) { return s.id === id; })[0]; }
  function days() { var out = [], d = new Date(); for (var i = 0; i < 14; i++) { var x = new Date(d); x.setDate(d.getDate() + i); if (D.hours[(x.getDay() + 6) % 7]) out.push(x); } return out; }
  function slots(dayIso, minutes, step) {
    var x = new Date(dayIso + "T00:00"), h = D.hours[(x.getDay() + 6) % 7]; if (!h) return [];
    var open = toMin(h[0]), close = toMin(h[1]), out = [], now = new Date(), isToday = dayIso === iso(now), nowM = now.getHours() * 60 + now.getMinutes() + 30;
    var taken = (ctx.busy || []).filter(function (e) { return e.date === dayIso; }).map(function (e) { return [toMin(e.time), toMin(e.time) + (e.minutes || step)]; });
    for (var m = open; m + minutes <= close; m += step) {
      if (isToday && m < nowM) continue;
      if (!taken.some(function (t) { return m < t[1] && m + minutes > t[0]; })) out.push(toHM(m));
    }
    return out;
  }

  function priceList(list) {
    var groups = [];
    list.forEach(function (x) { if (groups.indexOf(x.group || "") < 0) groups.push(x.group || ""); });
    return '<div class="info" style="margin-top:28px;align-items:start">' + groups.map(function (g) {
      return '<div class="menu-cat" style="margin-top:0">' + (g ? '<h3>' + E(g) + '</h3>' : '') + list.filter(function (x) { return (x.group || "") === g; }).map(function (x) {
        return '<div class="menu-item"><div><span class="name">' + E(x.name) + '</span><div class="muted" style="font-size:15px">' + x.minutes + ' min' + (x.desc ? ' · ' + E(x.desc) : '') + '</div></div><span class="dots"></span><span class="price">' + PG.money(x.price) + '</span></div>';
      }).join("") + '</div>';
    }).join("") + '</div>';
  }

  R.booking = function (s) {
    if (!D.sales) {
      return wrapSec(s, head(s) + priceList(s.services) + '<div class="row" style="margin-top:28px"><a class="btn" href="' + PG.telHref(D.phone) + '">Zakažite pozivom: ' + E(PG.prettyPhone(D.phone)) + '</a></div>');
    }
    var online = s.services.filter(function (x) { return x.online !== false; }), other = s.services.filter(function (x) { return x.online === false; });
    var cur = ui.svc ? svc(ui.svc) : null;
    var svcs = '<div class="pick" role="group" aria-label="Usluga">' + online.map(function (x) {
      return '<button type="button" data-svc="' + x.id + '" aria-pressed="' + (ui.svc === x.id) + '"><strong>' + E(x.name) + '</strong><br><span class="muted">' + x.minutes + ' min · ' + PG.money(x.price) + '</span></button>';
    }).join("") + '</div>';
    var dayPick = cur ? '<div><p class="step-title">2. Dan</p><div class="pick days" role="group" aria-label="Dan">' + days().map(function (d) {
      var k = iso(d); return '<button type="button" data-day="' + k + '" aria-pressed="' + (ui.day === k) + '">' + PG.DAYS_SHORT[(d.getDay() + 6) % 7] + '<br><strong>' + d.getDate() + '.' + (d.getMonth() + 1) + '.</strong></button>';
    }).join("") + '</div></div>' : '';
    var slotPick = "";
    if (cur && ui.day) {
      var sl = slots(ui.day, cur.minutes, s.step || 30);
      slotPick = '<div><p class="step-title">3. Vrijeme</p>' + (sl.length ? '<div class="pick slots" role="group" aria-label="Vrijeme">' + sl.map(function (t) {
        return '<button type="button" data-slot="' + t + '" aria-pressed="' + (ui.slot === t) + '">' + t + '</button>';
      }).join("") + '</div>' : '<p class="muted">Nema slobodnih termina tog dana. Izaberite drugi dan.</p>') + '</div>';
    }
    var form = cur && ui.day && ui.slot ? '<form class="panel" data-form="termin"><p class="full" style="margin:0"><strong>' + E(cur.name) + '</strong>, ' + E(ui.day.split("-").reverse().join(".")) + ' u ' + ui.slot + '</p>' +
      '<div class="field"><label for="b-name">Ime i prezime</label><input id="b-name" name="name" required autocomplete="name"></div><div class="field"><label for="b-phone">Telefon</label><input id="b-phone" name="phone" type="tel" required autocomplete="tel"></div>' +
      '<div class="field full"><label for="b-note">Napomena</label><textarea id="b-note" name="note"></textarea></div><button class="btn full" type="submit">Potvrdi termin</button></form>' : '';
    var rest = other.length ? '<div style="margin-top:36px"><h3>Samo uz dogovor</h3>' + priceList(other) + '</div>' : '';
    return wrapSec(s, head(s) + '<div style="margin-top:24px">' + okBox("termin", "Hvala! Termin je zakazan. Poslaćemo potvrdu porukom.") + '</div>' +
      '<div class="steps"><div><p class="step-title">1. Usluga</p>' + svcs + '</div>' + dayPick + slotPick + form + '</div>' + rest);
  };

  R.plans = function (s) {
    var b = bookingSec(), cta = D.sales && b ? '<a class="btn small" href="#' + E(b.anchor) + '">Zakaži probni trening</a>' : '<a class="btn small" href="' + PG.telHref(D.phone) + '">Pozovi</a>';
    return wrapSec(s, head(s) + '<div class="grid plans" style="margin-top:28px">' + s.items.map(function (p) {
      return '<div class="card"><h3>' + E(p.name) + '</h3><span class="big">' + PG.money(p.price) + '</span><span class="muted">' + E(p.period) + '</span><ul>' +
        String(p.features || "").split("\n").filter(Boolean).map(function (f) { return '<li>' + E(f) + '</li>'; }).join("") + '</ul><div style="margin-top:auto;padding-top:12px">' + cta + '</div></div>';
    }).join("") + '</div>', true);
  };

  R.schedule = function (s) {
    var rows = PG.DAYS.map(function (d) {
      var its = s.items.filter(function (i) { return i.day === d; }).sort(function (a, b) { return a.time < b.time ? -1 : 1; });
      return its.length ? '<tr><td style="font-weight:700">' + d + '</td><td>' + its.map(function (i) { return '<div><strong>' + E(i.time) + '</strong> ' + E(i.name) + (i.coach ? ' <span class="muted">· ' + E(i.coach) + '</span>' : '') + '</div>'; }).join("") + '</td></tr>' : '';
    }).join("");
    return wrapSec(s, head(s) + '<table class="hours" style="margin-top:24px;max-width:760px"><tbody>' + rows + '</tbody></table>');
  };

  R.team = function (s) {
    return wrapSec(s, head(s) + '<div class="grid" style="margin-top:28px">' + s.items.map(function (p) {
      var av = p.img ? '<img src="' + E(p.img) + '" alt="' + E(p.name) + '" style="width:88px;height:88px;border-radius:50%;object-fit:cover">' :
        '<span aria-hidden="true" style="width:88px;height:88px;border-radius:50%;background:var(--soft);color:var(--accent);display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-size:30px">' + E((p.name.replace(/[\[\]]/g, "") || "?")[0]) + '</span>';
      return '<div class="card"><div class="body" style="gap:12px">' + av + '<div><h3>' + E(p.name) + '</h3><span class="muted">' + E(p.role) + '</span></div>' + (p.bio ? '<p style="margin:0">' + E(p.bio) + '</p>' : '') + '</div></div>';
    }).join("") + '</div>', true);
  };

  R.gallery = function (s) {
    var its = s.items.filter(function (g) { return g.img; });
    if (!its.length) return "";
    return wrapSec(s, head(s) + '<div class="grid" style="margin-top:28px">' + its.map(function (g) {
      return '<figure style="margin:0"><img src="' + E(g.img) + '" alt="' + E(g.caption) + '" loading="lazy" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:var(--radius)">' + (g.caption ? '<figcaption class="muted" style="margin-top:8px">' + E(g.caption) + '</figcaption>' : '') + '</figure>';
    }).join("") + '</div>');
  };

  R.features = function (s) {
    return wrapSec(s, head(s) + '<div class="grid" style="margin-top:28px">' + s.items.map(function (f, i) {
      return '<div class="card"><div class="body"><span style="font-family:var(--font-display);font-size:34px;color:var(--accent);line-height:1">' + String(i + 1).padStart(2, "0") + '</span><h3>' + E(f.name) + '</h3><p class="muted" style="margin:0">' + E(f.text) + '</p></div></div>';
    }).join("") + '</div>', true);
  };

  R.steps = function (s) {
    return wrapSec(s, head(s) + '<ol style="list-style:none;padding:0;margin:28px 0 0;display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))">' + s.items.map(function (t, i) {
      return '<li style="border-top:3px solid var(--accent);padding-top:16px"><span class="eyebrow">Korak ' + (i + 1) + '</span><h3>' + E(t.name) + '</h3><p class="muted" style="margin:6px 0 0">' + E(t.text) + '</p></li>';
    }).join("") + '</ol>');
  };

  R.faq = function (s) {
    return wrapSec(s, '<div style="max-width:820px">' + head(s) + '<div style="margin-top:24px">' + s.items.map(function (q) {
      return '<details style="border-bottom:1px solid var(--line);padding:16px 0"><summary style="cursor:pointer;font-weight:700;font-size:18px;min-height:28px">' + E(q.q) + '</summary><p class="muted" style="margin:10px 0 0">' + E(q.a) + '</p></details>';
    }).join("") + '</div></div>');
  };

  R.links = function (s) {
    var its = s.items.filter(function (l) { return l.url; });
    if (!its.length) return "";
    return wrapSec(s, head(s) + '<div class="row" style="margin-top:22px">' + its.map(function (l) { return '<a class="btn" href="' + E(l.url) + '" target="_blank" rel="noopener">' + E(l.name) + '</a>'; }).join("") + '</div>');
  };

  R.form = function (s) {
    var topics = String(s.topics || "").split ? s.topics : [];
    if (typeof s.topics === "string") topics = s.topics.split("\n").filter(Boolean);
    return wrapSec(s, '<div style="max-width:820px">' + head(s) + '<div style="margin-top:24px">' + okBox(s.id, "Hvala! Poslato je, javljamo se uskoro.") +
      '<form class="panel" data-form="upit" data-sec="' + s.id + '"><div class="field"><label for="q-name-' + s.id + '">Ime</label><input id="q-name-' + s.id + '" name="name" required autocomplete="name"></div>' +
      '<div class="field"><label for="q-phone-' + s.id + '">Telefon ili email</label><input id="q-phone-' + s.id + '" name="phone" required></div>' +
      (topics.length ? '<div class="field full"><label for="q-topic-' + s.id + '">' + E(s.topicLabel) + '</label><select id="q-topic-' + s.id + '" name="topic">' + topics.map(function (t) { return '<option>' + E(t) + '</option>'; }).join("") + '</select></div>' : '') +
      '<div class="field full"><label for="q-msg-' + s.id + '">' + E(s.messageLabel) + '</label><textarea id="q-msg-' + s.id + '" name="note" required></textarea></div>' +
      '<button class="btn full" type="submit">' + E(s.button || "Pošalji") + '</button></form></div></div>', true);
  };

  /* ---------- korpa ---------- */
  function cartCount() { return Object.keys(cart).reduce(function (a, k) { return a + (product(k) ? cart[k] : 0); }, 0); }
  function cartFab() { var n = cartCount(); return D.sales && n ? '<button class="btn cart-fab" data-open-cart>Korpa (' + n + ')</button>' : ''; }
  function cartDialog() {
    if (!D.sales || !has("catalog")) return "";
    var ids = Object.keys(cart).filter(function (k) { return product(k); }), total = 0, delivery = on().some(function (s) { return s.type === "catalog" && s.delivery; });
    var rows = ids.map(function (id) {
      var p = product(id); total += unit(p) * cart[id];
      return '<div class="row between"><span><strong>' + E(p.name) + '</strong><br><span class="muted">' + PG.money(unit(p)) + '</span></span>' +
        '<span class="qty"><button class="icon-btn" data-q="' + id + '" data-d="-1" aria-label="Manje">−</button><span>' + cart[id] + '</span><button class="icon-btn" data-q="' + id + '" data-d="1" aria-label="Više">+</button></span></div>';
    }).join("");
    return '<dialog id="cart" aria-labelledby="cart-t"><div class="head"><h3 id="cart-t">Vaša korpa</h3><button class="icon-btn" data-close aria-label="Zatvori">×</button></div><div class="content">' +
      (ids.length ? rows + '<div class="row between" style="font-size:20px"><strong>Ukupno</strong><strong>' + PG.money(total) + '</strong></div>' +
        '<form class="panel" id="order-form" style="padding:0;border:0"><div class="field"><label for="o-name">Ime</label><input id="o-name" name="name" required autocomplete="name"></div>' +
        '<div class="field"><label for="o-phone">Telefon</label><input id="o-phone" name="phone" type="tel" required autocomplete="tel"></div>' +
        '<div class="field full"><label for="o-how">Preuzimanje</label><select id="o-how" name="how"><option>Preuzimam u radnji</option>' + (delivery ? '<option>Dostava na adresu</option>' : '') + '</select></div>' +
        '<div class="field full"><label for="o-note">Napomena (adresa, broj, poruka)</label><textarea id="o-note" name="note"></textarea></div>' +
        '<button class="btn full" type="submit">Pošalji porudžbinu</button></form>' : '<p class="empty">Korpa je prazna.</p>') + '</div></dialog>';
  }


    var i = 0, main = on().map(function (s) { var r = R[s.type]; return r ? r(s, i++) : ""; }).join("");
    return {
      html: (header() + '<main>' + hero() + main + about() + contact() + '</main>' + cartFab() + cartDialog()).replace(/(<form\b[^>]*>)/g, '$1<input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">'),
      product: product, unit: unit, svc: svc, bookingSec: bookingSec
    };
  }
  return { page: page };
});

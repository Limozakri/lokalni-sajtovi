/* Admin panel za vlasnika. Sve izmjene se odmah cuvaju i vide na sajtu. */
(function () {
  "use strict";
  var E = PG.esc, D = null, META = {}, app = document.getElementById("app");
  var view = "pregled", secIdx = null, inboxFilter = "sve", previewMode = "desktop";
  var DEMO_SLUG = PG.param("b");
  function kind() { return PG.KINDS[D.kind] || {}; }
  function siteHref() { return location.hostname === META.domain || location.hostname === "www." + META.domain ? "/" : "/?b=" + encodeURIComponent(META.slug); }
  function http(method, url, body) {
    var o = { method: method, headers: {} };
    if (body instanceof FormData) o.body = body; else if (body !== undefined) { o.headers["content-type"] = "application/json"; o.body = JSON.stringify(body); }
    return fetch(url, o).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j._status = r.status; return j; }); });
  }
  function mapEntry(e) { var o = Object.assign({}, e.data); o.id = e.id; o.type = e.type; o.status = e.status; o.at = e.created_at; return o; }
  function loadEntries() { return http("GET", "/api/admin/entries").then(function (j) { if (j.entries) D.inbox = j.entries.map(mapEntry); }); }
  function boot() {
    http("GET", "/api/admin/biz").then(function (j) {
      if (j._status === 401) { loginView(); return; }
      if (!j.data) { app.innerHTML = '<div class="login"><div class="box"><p>Greška pri učitavanju.</p></div></div>'; return; }
      META = { slug: j.slug, domain: j.domain, updated_at: j.updated_at, email: j.email };
      D = j.data; D.inbox = [];
      loadEntries().then(shell);
    }).catch(function () { app.innerHTML = '<div class="login"><div class="box"><p>Nema veze sa serverom.</p></div></div>'; });
  }

  /* ---------- pomocne ---------- */
  var saveTimer = null, saving = false, pending = false;
  function save(msg) { toast("Čuva se…"); clearTimeout(saveTimer); saveTimer = setTimeout(function () { flush(msg); }, 500); }
  function flush(msg) {
    if (saving) { pending = true; return; }
    saving = true;
    var data = Object.assign({}, D); delete data.inbox;
    http("PUT", "/api/admin/biz", { data: data, base: META.updated_at }).then(function (j) {
      saving = false;
      if (j.ok) { META.updated_at = j.updated_at; toast(msg || "Sačuvano i objavljeno"); refreshPreview(); }
      else if (j._status === 401) loginView();
      else alert(j.error || "Čuvanje nije uspjelo.");
      if (pending) { pending = false; flush(msg); }
    }).catch(function () { saving = false; alert("Nema veze sa serverom. Izmjena nije sačuvana."); });
  }
  function refreshPreview() { var f = document.querySelector(".preview iframe"); if (f) f.src = f.src; }
  function uploadImage(file, max, cb) {
    PG.resizeImage(file, max, function (dataUrl) {
      fetch(dataUrl).then(function (r) { return r.blob(); }).then(function (blob) {
        var fd = new FormData(); fd.append("file", blob, /png/.test(blob.type) ? "slika.png" : "slika.jpg");
        toast("Slika se učitava…");
        return http("POST", "/api/admin/upload", fd);
      }).then(function (j) { if (j.url) cb(j.url); else alert(j.error || "Učitavanje slike nije uspjelo."); });
    });
  }
  var tt;
  function toast(m) { var el = document.getElementById("toast"); if (!el) return; el.textContent = m; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove("on"); }, 1400); }
  function getP(o, p) { return p.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function setP(o, p, v) { var ks = p.split("."), last = ks.pop(); ks.reduce(function (a, k) { return a[k]; }, o)[last] = v; }
  function opt(o) { return Array.isArray(o) ? o : [o, o]; }
  function field(label, path, type, opts) {
    opts = opts || {}; var v = getP(D, path), id = "f-" + path.replace(/\W/g, "-");
    if (type === "textarea") return '<div class="field"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" data-bind="' + path + '"' + (opts.lines ? ' data-lines' : '') + '>' + E(opts.lines && Array.isArray(v) ? v.join("\n") : v) + '</textarea></div>';
    if (type === "checkbox") return '<label class="check"><input type="checkbox" data-bind="' + path + '"' + (v ? " checked" : "") + '> ' + label + '</label>';
    if (type === "select") return '<div class="field"><label for="' + id + '">' + label + '</label><select id="' + id + '" data-bind="' + path + '"' + (opts.num ? ' data-num' : '') + '>' +
      opts.options.map(function (o) { o = opt(o); return '<option value="' + E(o[0]) + '"' + (String(o[0]) === String(v) ? " selected" : "") + '>' + E(o[1]) + '</option>'; }).join("") + '</select></div>';
    return '<div class="field"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + (type || "text") + '" data-bind="' + path + '"' + (type === "number" ? ' step="any"' : '') + ' value="' + E(v == null ? "" : v) + '"></div>';
  }
  function newCount() { return D.inbox.filter(function (e) { return e.status === "novo"; }).length; }
  function salesCapable() { return !!kind().sales && D.sections.some(function (s) { return ["catalog", "menu", "booking"].indexOf(s.type) > -1; }); }

  /* ---------- login ---------- */
  function loginView(err) {
    document.title = "Prijava za vlasnika";
    app.innerHTML = '<div class="login"><form class="box" id="login"><h1>Prijava za vlasnika</h1>' +
      (DEMO_SLUG ? '<div class="hint">Demo pristup<br><strong>vlasnik@' + E(DEMO_SLUG) + '.me</strong> / <strong>demo123</strong></div>' : '') +
      (err ? '<p class="err" role="alert">' + E(err) + '</p>' : '') +
      '<div class="field"><label for="em">Email</label><input id="em" type="email" required autocomplete="username" value="' + (DEMO_SLUG ? "vlasnik@" + E(DEMO_SLUG) + ".me" : "") + '"></div>' +
      '<div class="field"><label for="pw">Lozinka</label><input id="pw" type="password" required autocomplete="current-password"></div>' +
      '<button class="btn" type="submit">Prijavi se</button><a href="' + (DEMO_SLUG ? "/?b=" + encodeURIComponent(DEMO_SLUG) : "/") + '">Nazad na sajt</a></form></div>';
    document.getElementById(DEMO_SLUG ? "pw" : "em").focus();
  }

  /* ---------- okvir ---------- */
  var TITLES = { seo: "SEO i AI pretraga", pregled: "Pregled", izgled: "Izgled i logo", sadrzaj: "Tekstovi i kontakt", sekcije: "Sekcije stranice", sekcija: "Uredi sekciju", prijave: "Prijave sa sajta", podesavanja: "Podešavanja" };
  function shell() {
    document.title = "Admin – " + D.name;
    var nc = newCount(), cur = view === "sekcija" ? "sekcije" : view;
    var nav = [["pregled", "Pregled"], ["sekcije", "Sekcije stranice"], ["izgled", "Izgled i logo"], ["sadrzaj", "Tekstovi i kontakt"], ["seo", "SEO i AI pretraga"], ["prijave", "Prijave sa sajta"], ["podesavanja", "Podešavanja"]];
    app.innerHTML = '<div class="layout"><aside id="side"><div class="brand"><span class="dot" style="background:' + E(D.theme.accent) + ';color:' + PG.onColor(D.theme.accent) + '">' + E(D.name[0]) + '</span><div><strong>' + E(D.name) + '</strong><div style="font-size:12px;color:#98A2B3">' + E(kind().label || "") + ' · admin</div></div></div>' +
      nav.map(function (n) { return '<button data-view="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + (n[0] === "prijave" && nc ? '<span class="count">' + nc + '</span>' : '') + '</button>'; }).join("") +
      '<span class="sp"></span><button data-act="logout">Odjava</button></aside>' +
      '<main><div class="topbar"><div class="row"><button class="btn sec sm menu-btn" data-act="menu">Meni</button><h1>' + E(view === "sekcija" ? secTitle(D.sections[secIdx]) : TITLES[view]) + '</h1></div>' +
      '<div class="row"><a class="btn sm" href="' + siteHref() + '" target="_blank" rel="noopener">Otvori sajt</a></div></div><div id="view"></div></main></div><div class="toast" id="toast" role="status" aria-live="polite"></div>';
    renderView();
  }
  function renderView() {
    document.getElementById("view").innerHTML = ({ seo: vSeo, pregled: vPregled, izgled: vIzgled, sadrzaj: vSadrzaj, sekcije: vSekcije, sekcija: vSekcija, prijave: vPrijave, podesavanja: vPodesavanja })[view]();
    if (view === "izgled") { var lp = document.getElementById("logo-prev"); PG.applyTheme(D, lp); lp.innerHTML = PG.logoHTML(D, 48); }
  }

  /* ---------- nacin rada ---------- */
  function salesCard() {
    if (!salesCapable()) return "";
    var on = D.sales;
    var effects = [];
    D.sections.forEach(function (s) {
      if (s.type === "catalog") effects.push(on ? "„" + s.title + "”: kupci pune korpu i šalju porudžbinu" : "„" + s.title + "”: proizvodi se samo prikazuju, bez korpe");
      if (s.type === "menu") effects.push(on ? "Meni: forma za porudžbinu unaprijed je uključena" : "Meni: samo prikaz, bez porudžbina");
      if (s.type === "booking") effects.push(on ? "„" + s.title + "”: kupci sami biraju slobodan termin" : "„" + s.title + "”: prikazuje se cjenovnik i dugme za poziv");
    });
    return '<div class="panel" style="border-width:2px;border-color:' + (on ? "#12B76A" : "#D0D5DD") + '"><div class="row between"><div><h2 style="margin:0">Način rada sajta</h2><p class="muted" style="margin:4px 0 0">' +
      (on ? kind().sales + ": <strong>uključeno</strong>" : "Samo web prezentacija: <strong>online prodaja je isključena</strong>") + '</p></div>' +
      '<label class="check" style="font-weight:700"><input type="checkbox" data-sales' + (on ? " checked" : "") + '> ' + E(kind().sales) + '</label></div>' +
      '<ul class="muted" style="margin:12px 0 0;padding-left:18px">' + effects.map(function (x) { return '<li>' + E(x) + '</li>'; }).join("") + '</ul></div>';
  }

  /* ---------- pregled ---------- */
  function vPregled() {
    var recent = D.inbox.slice(0, 6), onCount = D.sections.filter(function (s) { return s.on; }).length;
    return salesCard() + '<div class="stats"><div class="stat"><b>' + newCount() + '</b><span class="muted">novih prijava</span></div><div class="stat"><b>' + D.inbox.length + '</b><span class="muted">ukupno prijava</span></div>' +
      '<div class="stat"><b>' + onCount + ' / ' + D.sections.length + '</b><span class="muted">sekcija uključeno</span></div><div class="stat"><b>' + String(D.rating).replace(".", ",") + ' ★</b><span class="muted">' + D.reviews + ' recenzija na Google-u</span></div></div>' +
      '<div class="panel"><div class="row between"><h2>Najnovije prijave</h2><button class="btn sec sm" data-view="prijave">Sve prijave</button></div>' +
      (recent.length ? inboxTable(recent, true) : '<p class="muted">Još nema prijava. Otvorite sajt i pošaljite probnu prijavu, pojaviće se ovdje.</p>') + '</div>' +
      '<div class="panel"><h2>Sekcije na sajtu</h2><div class="row">' + D.sections.map(function (s, i) {
        return '<button class="btn ' + (s.on ? "sec" : "sec") + ' sm" data-sec-edit="' + i + '" style="' + (s.on ? "" : "opacity:.55") + '">' + E(secTitle(s)) + (s.on ? "" : " (isklj.)") + '</button>';
      }).join("") + '</div></div>';
  }

  /* ---------- sekcije ---------- */
  var TYPES = {
    catalog: "Katalog proizvoda", menu: "Meni", booking: "Usluge i termini", plans: "Paketi / članarine", schedule: "Raspored", team: "Tim",
    gallery: "Galerija", features: "Kartice (prednosti, oblasti)", steps: "Koraci", faq: "Pitanja i odgovori", tiles: "Pločice (kategorije, prilike)",
    notice: "Obavještenje (traka)", form: "Forma za upit", links: "Linkovi (dostava, mreže)"
  };
  var ADDABLE = ["notice", "features", "steps", "faq", "gallery", "team", "tiles", "plans", "schedule", "form", "links", "catalog", "menu", "booking"];
  function secTitle(s) { return s.title || TYPES[s.type]; }

  function vSekcije() {
    var rows = D.sections.map(function (s, i) {
      return '<tr><td><label class="check"><input type="checkbox" data-sec-on="' + i + '"' + (s.on ? " checked" : "") + ' aria-label="Prikaži sekciju ' + E(secTitle(s)) + '"> ' + (s.on ? "Prikazano" : '<span class="muted">Skriveno</span>') + '</label></td>' +
        '<td><strong>' + E(secTitle(s)) + '</strong><br><span class="muted">' + TYPES[s.type] + (s.nav ? ' · u meniju: ' + E(s.nav) : '') + '</span></td>' +
        '<td style="white-space:nowrap;text-align:right"><button class="btn sec sm" data-sec-up="' + i + '" aria-label="Pomjeri gore"' + (i ? "" : " disabled") + '>↑</button> <button class="btn sec sm" data-sec-down="' + i + '" aria-label="Pomjeri dolje"' + (i < D.sections.length - 1 ? "" : " disabled") + '>↓</button> ' +
        '<button class="btn sm" data-sec-edit="' + i + '">Uredi</button> <button class="btn danger sm" data-sec-del="' + i + '">Obriši</button></td></tr>';
    }).join("");
    return salesCard() + '<div class="panel"><h2>Redoslijed na stranici</h2><p class="muted">Naslovna je uvijek na vrhu, a „O nama” i kontakt na dnu. Između njih idu ove sekcije, ovim redom.</p><div class="tbl"><table><tbody>' + rows + '</tbody></table></div></div>' +
      '<div class="panel"><h2>Dodaj sekciju</h2><div class="row"><div class="field" style="min-width:260px"><label for="new-type">Vrsta</label><select id="new-type">' + ADDABLE.map(function (t) { return '<option value="' + t + '">' + TYPES[t] + '</option>'; }).join("") + '</select></div>' +
      '<button class="btn" data-act="sec-add" style="align-self:end">Dodaj</button></div></div>';
  }

  function newSection(type) {
    var s = { id: "s" + PG.uid(), type: type, on: true, nav: "", eyebrow: "", title: TYPES[type], text: "", items: [] };
    s.anchor = s.id;
    if (type === "catalog") { s.cats = ["Ponuda"]; s.showPrices = true; s.delivery = false; }
    if (type === "menu") { s.cats = ["Jela"]; s.specials = []; s.reservations = false; }
    if (type === "booking") { s.step = 30; s.services = []; }
    if (type === "form") { s.topicLabel = "Tema"; s.topics = ["Opšte pitanje"]; s.messageLabel = "Poruka"; s.button = "Pošalji"; s.label = "Upit"; s.title = "Pošaljite upit"; }
    if (type === "notice") { s.title = "Obavještenje"; s.text = "Tekst obavještenja"; }
    return s;
  }

  /* liste unutar sekcija */
  var DAYS_OPT = PG.DAYS;
  var MIN_OPT = [[15, "15 min"], [30, "30 min"], [45, "45 min"], [60, "1 sat"], [90, "1 h 30 min"], [120, "2 sata"], [150, "2 h 30 min"], [180, "3 sata"]];
  var LISTS = {
    products: { title: "Proizvod", cols: ["img", "name", "cat", "price", "sale", "stock"], fields: function (s) { return [["name", "Naziv", "text"], ["cat", "Kategorija", "select", s.cats], ["price", "Cijena (€)", "number"], ["sale", "Akcijska cijena (€, prazno = bez akcije)", "number"], ["desc", "Opis", "textarea"], ["img", "Fotografija", "image"], ["stock", "Na stanju", "checkbox"]]; } },
    menuItems: { title: "Stavka", cols: ["name", "cat", "price", "tag"], fields: function (s) { return [["name", "Naziv", "text"], ["cat", "Kategorija", "select", s.cats], ["price", "Cijena (€)", "number"], ["desc", "Opis", "text"], ["tag", "Oznaka (npr. posno, ljuto)", "text"]]; } },
    specials: { title: "Dnevna ponuda", cols: ["name", "price", "note"], fields: function () { return [["name", "Naziv", "text"], ["price", "Cijena (€)", "number"], ["note", "Napomena (npr. od 10h)", "text"]]; } },
    services: { title: "Usluga", cols: ["name", "group", "minutes", "price", "online"], fields: function () { return [["name", "Naziv", "text"], ["group", "Grupa (npr. Nokti, Boja)", "text"], ["minutes", "Trajanje", "select", MIN_OPT], ["price", "Cijena (€, 0 = besplatno)", "number"], ["desc", "Opis", "text"], ["online", "Može se zakazati online", "checkbox"]]; } },
    plans: { title: "Paket", cols: ["name", "price", "period"], fields: function () { return [["name", "Naziv", "text"], ["price", "Cijena (€)", "number"], ["period", "Period (npr. mjesec)", "text"], ["features", "Šta uključuje (svaka stavka u novom redu)", "textarea"]]; } },
    schedule: { title: "Termin", cols: ["day", "time", "name", "coach"], fields: function () { return [["day", "Dan", "select", DAYS_OPT], ["time", "Vrijeme", "time"], ["name", "Naziv treninga", "text"], ["coach", "Trener", "text"]]; } },
    team: { title: "Osoba", cols: ["img", "name", "role"], fields: function () { return [["name", "Ime i prezime", "text"], ["role", "Uloga", "text"], ["bio", "Kratka biografija", "textarea"], ["img", "Fotografija", "image"]]; } },
    gallery: { title: "Fotografija", cols: ["img", "caption"], fields: function () { return [["img", "Fotografija", "image"], ["caption", "Opis", "text"]]; } },
    features: { title: "Kartica", cols: ["name", "text"], fields: function () { return [["name", "Naslov", "text"], ["text", "Tekst", "textarea"]]; } },
    steps: { title: "Korak", cols: ["name", "text"], fields: function () { return [["name", "Naslov", "text"], ["text", "Tekst", "textarea"]]; } },
    faq: { title: "Pitanje", cols: ["q"], fields: function () { return [["q", "Pitanje", "text"], ["a", "Odgovor", "textarea"]]; } },
    tiles: { title: "Pločica", cols: ["img", "name", "text"], fields: function () { return [["name", "Naziv", "text"], ["text", "Kratak opis", "text"], ["img", "Fotografija", "image"]]; } },
    links: { title: "Link", cols: ["name", "url"], fields: function () { return [["name", "Naziv (npr. Wolt)", "text"], ["url", "Adresa linka", "url"]]; } }
  };
  var COL = { img: "", name: "Naziv", cat: "Kategorija", price: "Cijena", sale: "Akcija", stock: "Stanje", tag: "Oznaka", note: "Napomena", minutes: "Trajanje", period: "Period", group: "Grupa", online: "Online", day: "Dan", time: "Vrijeme", coach: "Trener", role: "Uloga", caption: "Opis", text: "Tekst", q: "Pitanje", url: "Link" };

  function listTable(lk, path) {
    var L = LISTS[lk], list = getP(D, path) || [];
    var rows = list.map(function (it, i) {
      return '<tr>' + L.cols.map(function (c) {
        var v = it[c];
        if (c === "img") return '<td>' + (v ? '<img class="thumb" src="' + E(v) + '" alt="">' : '<span class="thumb">' + E(String(it.name || it.caption || "?")[0]) + '</span>') + '</td>';
        if (c === "stock" || c === "online") return '<td><label class="check"><input type="checkbox" data-quick="' + path + '" data-i="' + i + '" data-k="' + c + '"' + (v !== false ? " checked" : "") + '> ' + (v !== false ? (c === "stock" ? "Ima" : "Da") : (c === "stock" ? "Nema" : "Ne")) + '</label></td>';
        if (c === "price" || c === "sale") return '<td>' + (v === null || v === "" || v === undefined ? '<span class="muted">–</span>' : PG.money(v)) + '</td>';
        if (c === "minutes") return '<td>' + v + ' min</td>';
        if (c === "text") return '<td>' + E(String(v || "").slice(0, 70)) + '</td>';
        return '<td>' + E(v) + '</td>';
      }).join("") + '<td style="white-space:nowrap;text-align:right"><button class="btn sec sm" data-edit="' + lk + '" data-path="' + path + '" data-i="' + i + '">Uredi</button> <button class="btn danger sm" data-del="' + path + '" data-i="' + i + '">Obriši</button></td></tr>';
    }).join("");
    return '<div class="row between" style="margin-bottom:8px"><span class="muted">' + list.length + ' ukupno</span><button class="btn sm" data-new="' + lk + '" data-path="' + path + '">Dodaj</button></div>' +
      '<div class="tbl"><table><thead><tr>' + L.cols.map(function (c) { return '<th>' + COL[c] + '</th>'; }).join("") + '<th></th></tr></thead><tbody>' + (rows || '<tr><td colspan="9" class="muted">Prazno.</td></tr>') + '</tbody></table></div>';
  }

  function catsEditor(p) {
    var cats = getP(D, p + ".cats");
    return '<div class="cats">' + cats.map(function (c, i) {
      return '<span class="c"><input aria-label="Kategorija ' + (i + 1) + '" data-cat-sec="' + p + '" data-i="' + i + '" value="' + E(c) + '"><button data-cat-del="' + p + '" data-i="' + i + '" aria-label="Obriši kategoriju ' + E(c) + '">×</button></span>';
    }).join("") + '<button class="btn sec sm" data-cat-add="' + p + '">Nova kategorija</button></div>';
  }

  function vSekcija() {
    var s = D.sections[secIdx], p = "sections." + secIdx, out = "";
    out += '<div class="row" style="margin-bottom:14px"><button class="btn sec sm" data-view="sekcije">← Sve sekcije</button><label class="check"><input type="checkbox" data-bind="' + p + '.on"' + (s.on ? " checked" : "") + '> Prikaži na sajtu</label><span class="muted">' + TYPES[s.type] + '</span></div>';
    out += '<div class="panel"><h2>Naslov i tekst</h2><div class="grid2">' + field("Mali natpis iznad naslova", p + ".eyebrow") + field("Naslov", p + ".title") +
      field("Naziv u meniju sajta (prazno = ne prikazuj)", p + ".nav") + (s.type === "notice" ? field("Tekst obavještenja", p + ".text") : field("Uvodni tekst", p + ".text", "textarea")) + '</div></div>';
    if (s.type === "catalog") {
      if (salesCapable()) out += salesCard();
      out += '<div class="panel"><h2>Kategorije</h2>' + catsEditor(p) + '</div><div class="panel"><h2>Proizvodi</h2>' + listTable("products", p + ".items") + '</div>' +
        '<div class="panel"><h2>Prikaz</h2>' + field("Prikaži cijene", p + ".showPrices", "checkbox") + field("Nudim dostavu na adresu (kad je online prodaja uključena)", p + ".delivery", "checkbox") + '</div>';
    } else if (s.type === "menu") {
      out += '<div class="panel"><h2>Danas (dnevna ponuda)</h2>' + listTable("specials", p + ".specials") + '</div><div class="panel"><h2>Kategorije</h2>' + catsEditor(p) + '</div>' +
        '<div class="panel"><h2>Stavke</h2>' + listTable("menuItems", p + ".items") + '</div><div class="panel"><h2>Forme</h2>' + field("Rezervacija stola", p + ".reservations", "checkbox") +
        (salesCapable() ? '<p class="muted">Porudžbina unaprijed se prikazuje kad je u „Način rada” uključeno: ' + E(kind().sales) + '.</p>' : '') + '</div>';
    } else if (s.type === "booking") {
      out += salesCard() + (D.sales ? calendar() : '') + '<div class="panel"><h2>Usluge i cijene</h2>' + listTable("services", p + ".services") +
        '<div style="max-width:260px;margin-top:14px">' + field("Razmak između termina", p + ".step", "select", { num: true, options: [[15, "15 min"], [30, "30 min"], [60, "1 sat"]] }) + '</div></div>';
    } else if (s.type === "form") {
      out += '<div class="panel"><h2>Polja forme</h2><div class="grid2">' + field("Naziv polja za izbor", p + ".topicLabel") + field("Izbori (svaki u novom redu)", p + ".topics", "textarea", { lines: true }) +
        field("Naziv polja za poruku", p + ".messageLabel") + field("Tekst dugmeta", p + ".button") + field("Kako se zove u prijavama", p + ".label") + '</div></div>';
    } else if (s.type !== "notice") {
      out += '<div class="panel"><h2>Stavke</h2>' + listTable(s.type, p + ".items") + '</div>';
    }
    return out;
  }

  function calendar() {
    var days = [], d0 = new Date();
    for (var i = 0; i < 7; i++) { var x = new Date(d0); x.setDate(d0.getDate() + i); days.push(x); }
    return '<div class="panel"><h2>Kalendar, narednih 7 dana</h2><div class="cal">' + days.map(function (d) {
      var k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      var ev = D.inbox.filter(function (e) { return e.type === "termin" && e.date === k && e.status !== "otkazano"; }).sort(function (a, b) { return a.time < b.time ? -1 : 1; });
      return '<div class="day"><strong>' + PG.DAYS_SHORT[(d.getDay() + 6) % 7] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.</strong>' + (D.hours[(d.getDay() + 6) % 7] ? '' : '<div class="muted">zatvoreno</div>') +
        ev.map(function (e) { return '<div class="slot"><strong>' + e.time + '</strong> ' + E(e.service) + '<br>' + E(e.name) + '</div>'; }).join("") + '</div>';
    }).join("") + '</div></div>';
  }

  var editing = null;
  function openEditor(lk, path, i) {
    var L = LISTS[lk], list = getP(D, path), s = D.sections[+path.split(".")[1]];
    var it = i === null ? { id: PG.uid() } : PG.clone(list[i]), flds = L.fields(s);
    if (i === null) flds.forEach(function (f) { if (f[2] === "checkbox") it[f[0]] = true; if (f[2] === "select") it[f[0]] = opt(f[3][0])[0]; });
    editing = { lk: lk, path: path, i: i, it: it };
    var html = flds.map(function (f) {
      var k = f[0], v = it[k], id = "e-" + k;
      if (f[2] === "textarea") return '<div class="field"><label for="' + id + '">' + f[1] + '</label><textarea id="' + id + '" name="' + k + '">' + E(v) + '</textarea></div>';
      if (f[2] === "checkbox") return '<label class="check"><input type="checkbox" name="' + k + '"' + (v !== false ? " checked" : "") + '> ' + f[1] + '</label>';
      if (f[2] === "select") return '<div class="field"><label for="' + id + '">' + f[1] + '</label><select id="' + id + '" name="' + k + '">' + f[3].map(function (o) { o = opt(o); return '<option value="' + E(o[0]) + '"' + (String(o[0]) === String(v) ? " selected" : "") + '>' + E(o[1]) + '</option>'; }).join("") + '</select></div>';
      if (f[2] === "image") return '<div class="field"><span class="lbl">' + f[1] + '</span><div class="row" id="ed-img">' + (v ? '<img class="thumb" style="width:96px;height:72px" src="' + E(v) + '" alt="">' : '') +
        '<label class="btn sec sm" for="ed-up">' + (v ? "Zamijeni" : "Učitaj") + ' fotografiju</label><input id="ed-up" type="file" accept="image/*" hidden>' + (v ? '<button type="button" class="btn danger sm" data-act="ed-rm-img">Ukloni</button>' : '') + '</div></div>';
      return '<div class="field"><label for="' + id + '">' + f[1] + '</label><input id="' + id + '" name="' + k + '" type="' + (f[2] === "number" ? "number" : f[2] === "time" ? "time" : f[2] === "url" ? "url" : "text") + '"' + (f[2] === "number" ? ' step="any" min="0"' : (k === "name" || k === "q" ? ' required' : '')) + ' value="' + E(v == null ? "" : v) + '"></div>';
    }).join("");
    var dlg = document.getElementById("ed") || document.body.appendChild(Object.assign(document.createElement("dialog"), { id: "ed" }));
    dlg.setAttribute("aria-labelledby", "ed-t");
    dlg.innerHTML = '<form id="ed-form"><div class="row between"><h2 id="ed-t">' + (i === null ? "Novo: " : "Uredi: ") + L.title.toLowerCase() + '</h2><button type="button" class="btn sec sm" data-act="ed-close">Zatvori</button></div>' + html +
      '<div class="row"><button class="btn" type="submit">Sačuvaj</button><button type="button" class="btn sec" data-act="ed-close">Otkaži</button></div></form>';
    if (!dlg.open) dlg.showModal();
  }

  /* ---------- izgled ---------- */
  function loadFontFor(s) { var id = "af-" + s.display.replace(/\W/g, ""); if (document.getElementById(id)) return; var l = document.createElement("link"); l.id = id; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + s.fam + "&display=swap"; document.head.appendChild(l); }
  function vIzgled() {
    var t = D.theme;
    var styles = Object.keys(PG.STYLES).map(function (k) {
      var s = PG.STYLES[k]; loadFontFor(s);
      return '<button data-style="' + k + '" aria-pressed="' + (t.style === k) + '"><span class="aa" style="font-family:\'' + s.display + '\';text-transform:' + (s.upper ? "uppercase" : "none") + '">Aa</span><span>' + s.label + '</span></button>';
    }).join("");
    var pals = PG.PALETTES.map(function (p, i) {
      return '<button data-pal="' + i + '" aria-pressed="' + (p.accent === t.accent && p.bg === t.bg) + '"><span class="sw"><span style="background:' + p.bg + '"></span><span style="background:' + p.surface + '"></span><span style="background:' + p.accent + '"></span><span style="background:' + p.text + '"></span></span>' + p.name + '</button>';
    }).join("");
    var warns = [];
    if (PG.contrast(t.text, t.bg) < 4.5) warns.push("Tekst se slabo vidi na pozadini. Izaberite tamniji tekst ili svjetliju pozadinu.");
    if (PG.contrast(t.accent, t.bg) < 2) warns.push("Glavna boja se gotovo ne razlikuje od pozadine, dugmad će se slabo vidjeti.");
    var lg = D.logo;
    var modes = (lg.mark ? '<label class="check"><input type="radio" name="lm" data-logo-mode="mark"' + (lg.mode === "mark" ? " checked" : "") + '> Znak + naziv</label>' : '') +
      '<label class="check"><input type="radio" name="lm" data-logo-mode="text"' + (lg.mode === "text" ? " checked" : "") + '> Inicijali + naziv</label>' +
      '<label class="check"><input type="radio" name="lm" data-logo-mode="image"' + (lg.mode === "image" ? " checked" : "") + (lg.image ? "" : " disabled") + '> Moj logo (slika)</label>';
    return '<div class="split"><div>' +
      '<div class="panel"><h2>Stil slova</h2><div class="styles">' + styles + '</div></div>' +
      '<div class="panel"><h2>Boje</h2><div class="swatches">' + pals + '</div><div class="colors" style="margin-top:16px">' +
      [["accent", "Glavna boja"], ["bg", "Pozadina"], ["surface", "Kartice"], ["text", "Tekst"]].map(function (c) { return '<div class="field"><label for="c-' + c[0] + '">' + c[1] + '</label><input id="c-' + c[0] + '" type="color" data-color="' + c[0] + '" value="' + E(t[c[0]]) + '"></div>'; }).join("") +
      '</div>' + (warns.length ? '<div class="warn" style="margin-top:14px">' + warns.join("<br>") + '</div>' : '') + '</div>' +
      '<div class="panel"><h2>Logo</h2><div class="logo-prev" id="logo-prev"></div><div style="margin:12px 0">' + modes + '</div>' + field("Naziv u logu", "logo.text") +
      '<div class="row" style="margin-top:12px"><label class="btn sec sm" for="up-logo">Učitaj logo (PNG, JPG, SVG)</label><input id="up-logo" type="file" accept="image/*" data-upload="logo" hidden>' + (lg.image ? '<button class="btn danger sm" data-act="rm-logo">Ukloni sliku</button>' : '') + '</div></div>' +
      '<div class="panel"><h2>Glavna fotografija</h2>' + (D.hero.img ? '<img class="hero-img" src="' + E(D.hero.img) + '" alt="">' : '<p class="muted">Bez fotografije: na sajtu se prikazuje logo.</p>') +
      '<div class="row" style="margin-top:12px"><label class="btn sec sm" for="up-hero">Učitaj fotografiju</label><input id="up-hero" type="file" accept="image/*" data-upload="hero" hidden>' + (D.hero.img ? '<button class="btn danger sm" data-act="rm-hero">Ukloni</button>' : '') + '</div></div></div>' +
      '<div class="preview ' + (previewMode === "mobile" ? "mobile" : "") + '"><div class="row between" style="margin-bottom:10px"><strong>Pregled uživo</strong><div class="tabs" style="margin:0"><button data-pm="desktop" aria-pressed="' + (previewMode === "desktop") + '">Računar</button><button data-pm="mobile" aria-pressed="' + (previewMode === "mobile") + '">Telefon</button></div></div>' +
      '<iframe title="Pregled sajta" src="' + siteHref() + '"></iframe></div></div>';
  }

  /* ---------- sadrzaj ---------- */
  function vSadrzaj() {
    var hours = D.hours.map(function (h, i) {
      return '<tr><td>' + PG.DAYS[i] + '</td><td><label class="check"><input type="checkbox" data-hopen="' + i + '"' + (h ? " checked" : "") + '> otvoreno</label></td>' +
        '<td><input type="time" aria-label="' + PG.DAYS[i] + ' od" data-hfrom="' + i + '" value="' + (h ? h[0] : "09:00") + '"' + (h ? "" : " disabled") + '></td><td><input type="time" aria-label="' + PG.DAYS[i] + ' do" data-hto="' + i + '" value="' + (h ? h[1] : "17:00") + '"' + (h ? "" : " disabled") + '></td></tr>';
    }).join("");
    var targets = D.sections.map(function (s) { return [s.anchor, secTitle(s)]; });
    return '<div class="panel"><h2>Naslovna</h2><div class="grid2">' + field("Naziv biznisa", "name") + field("Kratak opis (ispod naziva)", "tagline") + field("Veliki naslov", "hero.title") +
      field("Tekst glavnog dugmeta", "hero.cta") + field("Glavno dugme vodi na", "hero.ctaTarget", "select", { options: targets }) + field("Podnaslov", "hero.subtitle", "textarea") + field("O nama", "about", "textarea") + '</div></div>' +
      '<div class="panel"><h2>Kontakt</h2><div class="grid2">' + field("Telefon", "phone", "tel") + field("Email", "email", "email") + field("Adresa", "address") + field("Link do Google mape", "maps", "url") + field("Instagram link", "instagram", "url") + field("Facebook link", "facebook", "url") + '</div></div>' +
      '<div class="panel"><h2>Radno vrijeme</h2><div class="tbl"><table><tbody>' + hours + '</tbody></table></div></div>' +
      '<div class="panel">' + field("Prikaži traku „Demo verzija” na vrhu sajta", "demoBanner", "checkbox") + '</div>';
  }


  /* ---------- SEO i AI pretraga ---------- */
  function vSeo() {
    if (!D.seo) D.seo = {};
    var live = Object.assign({}, D, { seo: Object.assign({}, D.seo, { url: (D.seo && D.seo.url) || (META.domain ? "https://" + META.domain : "") }) });
    var def = PG.seoDefaults(Object.assign({}, D, { seo: {} })), cur = PG.seoDefaults(live), checks = PG.seoChecks(live), ok = checks.filter(function (c) { return c.ok; }).length;
    var url = cur.url || "https://vas-domen.me";
    function inp(label, key, ph, type, hint) {
      var v = D.seo[key] || "", id = "seo-" + key;
      return '<div class="field"><label for="' + id + '">' + label + '</label>' + (type === "textarea" ? '<textarea id="' + id + '" data-seo="' + key + '" placeholder="' + E(ph) + '">' + E(v) + '</textarea>' : '<input id="' + id + '" type="' + (type || "text") + '" data-seo="' + key + '" placeholder="' + E(ph) + '" value="' + E(v) + '">') + (hint ? '<span class="muted" style="font-size:13px">' + hint + '</span>' : '') + '</div>';
    }
    return '<div class="split"><div>' +
      '<div class="panel"><h2>Kako vas vidi Google</h2><div style="border:1px solid #EAECF0;border-radius:12px;padding:16px;font-family:Arial,sans-serif">' +
      '<div style="font-size:13px;color:#202124">' + E(url.replace(/^https?:\/\//, "")) + '</div><div style="font-size:20px;color:#1A0DAB;margin:2px 0">' + E(cur.title.length > 62 ? cur.title.slice(0, 60) + "…" : cur.title) + '</div>' +
      '<div style="font-size:14px;color:#4D5156">' + E(cur.description.length > 158 ? cur.description.slice(0, 156) + "…" : cur.description) + '</div></div></div>' +
      '<div class="panel"><h2>Naslov i opis za pretragu</h2><p class="muted">Prazno polje znači da se koristi automatski tekst (sivo).</p><div class="grid2" style="grid-template-columns:1fr">' +
      inp("SEO naslov (" + cur.title.length + " znakova)", "title", def.title, "text", "Naziv, šta radite i grad. Npr. „Pekara Rod – hljeb od kiselog tijesta | Podgorica”") +
      inp("Meta opis (" + cur.description.length + " znakova)", "description", def.description, "textarea", "Jedna do dvije rečenice: šta nudite, gdje ste i zašto baš vi.") +
      inp("Područje (kvart ili grad)", "area", "Podgorica", "text", "Npr. „Podgorica, Zabjelo” ili „Podgorica i okolina”.") +
      '<div class="field"><span class="lbl">Domen</span><strong>' + (META.domain ? E(META.domain) : '<span class="muted">još nije povezan</span>') + '</strong><span class="muted" style="font-size:13px">Domen povezuje administrator platforme.</span></div></div></div>' +
      '<div class="panel"><h2>AI pretraga (ChatGPT, Claude, Perplexity, Google AI)</h2><p class="muted" style="margin-top:0">Sajt se pravi na serveru, pa Google i AI pretraživači vide sav sadržaj odmah, bez JavaScript-a. Svaka izmjena koju sačuvate je odmah na sajtu, a Bing i ostali pretraživači iz IndexNow mreže dobijaju obavještenje (najviše jednom u 10 minuta).</p>' +
      (META.domain ? '<ul style="margin:0 0 12px;padding-left:18px">' + ["robots.txt", "sitemap.xml", "llms.txt"].map(function (f) { return '<li><a href="https://' + E(META.domain) + '/' + f + '" target="_blank" rel="noopener">' + E(META.domain) + '/' + f + '</a></li>'; }).join("") + '</ul><button class="btn sec" data-act="ping">Javi pretraživačima sada</button>' : '<p class="muted">Kad se poveže domen, ovdje će biti linkovi na robots.txt, sitemap.xml i llms.txt.</p>') + '</div>' +
      '<div class="panel"><h2>Strukturirani podaci (schema.org)</h2><details><summary style="cursor:pointer">Prikaži JSON-LD koji sajt objavljuje</summary><pre style="white-space:pre-wrap;font-size:12px;background:#F9FAFB;border-radius:8px;padding:12px;max-height:360px;overflow:auto">' + E(JSON.stringify(PG.jsonLd(live), null, 2)) + '</pre></details></div></div>' +
      '<div class="preview"><div class="panel"><h2>Provjera: ' + ok + ' / ' + checks.length + '</h2><ul style="list-style:none;padding:0;margin:0;display:grid;gap:10px">' + checks.map(function (c) {
        return '<li style="display:flex;gap:10px"><span aria-hidden="true" style="flex:none;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;background:' + (c.ok ? "#D1FADF;color:#05603A" : "#FEF0C7;color:#93370D") + '">' + (c.ok ? "✓" : "!") + '</span><span><span class="sr-only">' + (c.ok ? "U redu: " : "Popraviti: ") + '</span>' + E(c.text) + (c.ok ? "" : '<br><span class="muted" style="font-size:13px">' + E(c.fix) + '</span>') + '</span></li>';
      }).join("") + '</ul></div></div></div>';
  }

  /* ---------- prijave ---------- */
  var STAT = [["novo", "Novo"], ["potvrdjeno", "Potvrđeno"], ["zavrseno", "Završeno"], ["otkazano", "Otkazano"]];
  function typeName(e) { return { porudzbina: "Porudžbina", rezervacija: "Rezervacija", termin: "Termin", upit: e.label || "Upit" }[e.type]; }
  function fmtDate(s) { return s ? s.split("-").reverse().join(".") : ""; }
  function details(e) {
    if (e.type === "porudzbina" && e.items) return e.items.map(function (i) { return i.qty + " × " + E(i.name); }).join("<br>") + '<br><strong>' + PG.money(e.total) + '</strong> · ' + E(e.how) + (e.note ? '<br><span class="muted">' + E(e.note) + '</span>' : '');
    if (e.type === "porudzbina") return E(e.note) + '<br>Preuzimanje ' + E(fmtDate(e.date)) + ' u ' + E(e.time);
    if (e.type === "rezervacija") return E(fmtDate(e.date)) + ' u ' + E(e.time) + ', broj osoba: ' + E(e.people);
    if (e.type === "termin") return '<strong>' + E(e.service) + '</strong><br>' + E(fmtDate(e.date)) + ' u ' + E(e.time) + (e.note ? '<br><span class="muted">' + E(e.note) + '</span>' : '');
    return (e.topic ? '<strong>' + E(e.topic) + '</strong><br>' : '') + E(e.note);
  }
  function inboxTable(list, compact) {
    return '<div class="tbl"><table><thead><tr><th>Stiglo</th><th>Vrsta</th><th>Kupac</th><th>Detalji</th><th>Status</th>' + (compact ? '' : '<th></th>') + '</tr></thead><tbody>' + list.map(function (e) {
      var at = new Date(e.at);
      return '<tr><td>' + at.toLocaleDateString("sr-Latn-ME") + '<br><span class="muted">' + at.toLocaleTimeString("sr-Latn-ME", { hour: "2-digit", minute: "2-digit" }) + '</span></td><td>' + E(typeName(e)) + '</td>' +
        '<td>' + E(e.name) + '<br><a href="' + PG.telHref(e.phone) + '">' + E(e.phone) + '</a></td><td>' + details(e) + '</td><td>' +
        (compact ? '<span class="pill ' + e.status + '">' + STAT.filter(function (s) { return s[0] === e.status; })[0][1] + '</span>' :
          '<select aria-label="Status" data-status="' + e.id + '">' + STAT.map(function (s) { return '<option value="' + s[0] + '"' + (s[0] === e.status ? " selected" : "") + '>' + s[1] + '</option>'; }).join("") + '</select>') + '</td>' +
        (compact ? '' : '<td><button class="btn danger sm" data-del-entry="' + e.id + '">Obriši</button></td>') + '</tr>';
    }).join("") + '</tbody></table></div>';
  }
  function vPrijave() {
    var list = D.inbox.filter(function (e) { return inboxFilter === "sve" || e.status === inboxFilter; });
    return '<div class="row" style="margin-bottom:12px"><button class="btn sec sm" data-act="reload-entries">Osvježi</button><span class="muted">Nove prijave stižu i na email ako je upisan u Podešavanjima.</span></div><div class="panel"><div class="tabs">' + [["sve", "Sve"]].concat(STAT).map(function (s) {
      var n = s[0] === "sve" ? D.inbox.length : D.inbox.filter(function (e) { return e.status === s[0]; }).length;
      return '<button data-filter="' + s[0] + '" aria-pressed="' + (inboxFilter === s[0]) + '">' + s[1] + ' (' + n + ')</button>';
    }).join("") + '</div>' + (list.length ? inboxTable(list, false) : '<p class="muted">Nema prijava u ovoj grupi.</p>') + '</div>';
  }

  /* ---------- podesavanja ---------- */
  function vPodesavanja() {
    return salesCard() + '<div class="panel"><h2>Obavještenja</h2><div class="grid2">' + field("Email na koji stižu nove prijave", "notifyEmail", "email") + '</div></div>' +
      '<div class="panel"><h2>Promjena lozinke</h2><p class="muted">Prijavljeni ste kao ' + E(META.email || "") + '.</p><form id="pw-form" class="grid2"><div class="field"><label for="pw-cur">Trenutna lozinka</label><input id="pw-cur" type="password" required autocomplete="current-password"></div>' +
      '<div class="field"><label for="pw-new">Nova lozinka (bar 10 znakova)</label><input id="pw-new" type="password" required minlength="10" autocomplete="new-password"></div><div><button class="btn" type="submit">Promijeni lozinku</button></div></form></div>' +
      '<div class="panel"><h2>Rezervna kopija</h2><div class="row"><button class="btn sec" data-act="export">Preuzmi kopiju (JSON)</button><label class="btn sec" for="imp">Vrati iz kopije</label><input id="imp" type="file" accept="application/json" hidden data-import></div></div>';
  }

  /* ---------- dogadjaji ---------- */
  function go(v) { view = v; shell(); var sd = document.getElementById("side"); if (sd) sd.classList.remove("open"); window.scrollTo(0, 0); }

  document.addEventListener("submit", function (ev) {
    var f = ev.target;
    if (f.id === "login") {
      ev.preventDefault();
      http("POST", "/api/auth/login", { email: document.getElementById("em").value, password: document.getElementById("pw").value }).then(function (j) { if (j.ok) boot(); else loginView(j.error || "Prijava nije uspjela."); });
      return;
    }
    if (f.id === "pw-form") {
      ev.preventDefault();
      http("POST", "/api/auth/password", { current: document.getElementById("pw-cur").value, next: document.getElementById("pw-new").value }).then(function (j) { if (j.ok) { f.reset(); toast("Lozinka je promijenjena"); } else alert(j.error); });
      return;
    }
    if (f.id === "ed-form") {
      ev.preventDefault();
      var L = LISTS[editing.lk], s = D.sections[+editing.path.split(".")[1]], it = editing.it;
      L.fields(s).forEach(function (fd) {
        if (fd[2] === "image") return;
        var el = f.elements[fd[0]]; if (!el) return;
        if (fd[2] === "checkbox") it[fd[0]] = el.checked;
        else if (fd[2] === "number") it[fd[0]] = el.value === "" ? null : Number(el.value);
        else if (fd[2] === "select" && typeof opt(fd[3][0])[0] === "number") it[fd[0]] = Number(el.value);
        else it[fd[0]] = el.value;
      });
      var list = getP(D, editing.path);
      if (editing.i === null) list.push(it); else list[editing.i] = it;
      save(); document.getElementById("ed").close(); renderView();
    }
  });

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest("button"); if (!t) return;
    var d = t.dataset;
    if (d.view) { go(d.view); return; }
    if (d.secEdit !== undefined) { secIdx = +d.secEdit; go("sekcija"); return; }
    if (d.secUp !== undefined || d.secDown !== undefined) {
      var i = +(d.secUp !== undefined ? d.secUp : d.secDown), j = d.secUp !== undefined ? i - 1 : i + 1, tmp = D.sections[i];
      D.sections[i] = D.sections[j]; D.sections[j] = tmp; save(); renderView(); return;
    }
    if (d.secDel !== undefined) { var sd = D.sections[+d.secDel]; if (confirm("Obrisati sekciju „" + secTitle(sd) + "” sa svim stavkama? Ako je samo želite sakriti, isključite je.")) { D.sections.splice(+d.secDel, 1); save("Obrisano"); renderView(); } return; }
    if (d.act === "sec-add") { var type = document.getElementById("new-type").value; D.sections.push(newSection(type)); save("Sekcija dodata"); secIdx = D.sections.length - 1; go("sekcija"); return; }
    if (d.act === "logout") { http("POST", "/api/auth/logout").then(function () { loginView(); }); return; }
    if (d.act === "ping") { http("POST", "/api/admin/ping").then(function (j) { toast(j.error || (j.status && j.status < 300 ? "Pretraživači su obaviješteni" : "IndexNow nije podešen na serveru")); }); return; }
    if (d.act === "menu") { document.getElementById("side").classList.toggle("open"); return; }
    if (d.style) { D.theme.style = d.style; save(); renderView(); return; }
    if (d.pal) { var p = PG.PALETTES[+d.pal]; ["accent", "bg", "text", "surface"].forEach(function (k) { D.theme[k] = p[k]; }); save(); shell(); return; }
    if (d.pm) { previewMode = d.pm; renderView(); return; }
    if (d.act === "rm-logo") { D.logo.image = ""; if (D.logo.mode === "image") D.logo.mode = D.logo.mark ? "mark" : "text"; save(); renderView(); return; }
    if (d.act === "rm-hero") { D.hero.img = ""; save(); renderView(); return; }
    if (d.new) { openEditor(d.new, d.path, null); return; }
    if (d.edit) { openEditor(d.edit, d.path, +d.i); return; }
    if (d.del) { var l = getP(D, d.del), it = l[+d.i]; if (confirm("Obrisati „" + (it.name || it.q || it.caption || "stavku") + "”?")) { l.splice(+d.i, 1); save("Obrisano"); renderView(); } return; }
    if (d.act === "ed-close") { document.getElementById("ed").close(); return; }
    if (d.act === "ed-rm-img") { editing.it.img = ""; var im = t.closest(".row").querySelector("img"); if (im) im.remove(); t.remove(); return; }
    if (d.catAdd) { var cs = getP(D, d.catAdd + ".cats"), n = "Nova kategorija", k = 2; while (cs.indexOf(n) > -1) n = "Nova kategorija " + k++; cs.push(n); save(); renderView(); return; }
    if (d.catDel) {
      var sec = getP(D, d.catDel), cl = sec.cats, name = cl[+d.i], used = sec.items.filter(function (x) { return x.cat === name; }).length;
      if (cl.length < 2) { alert("Mora ostati bar jedna kategorija."); return; }
      var to = cl[+d.i === 0 ? 1 : 0];
      if (used && !confirm(used + " stavki je u kategoriji „" + name + "”. Prebaciti ih u „" + to + "”?")) return;
      sec.items.forEach(function (x) { if (x.cat === name) x.cat = to; }); cl.splice(+d.i, 1); save(); renderView(); return;
    }
    if (d.filter) { inboxFilter = d.filter; renderView(); return; }
    if (d.delEntry) { if (confirm("Obrisati ovu prijavu?")) { http("DELETE", "/api/admin/entries/" + d.delEntry).then(function () { D.inbox = D.inbox.filter(function (e) { return e.id !== d.delEntry; }); toast("Obrisano"); shell(); }); } return; }
    if (d.act === "reload-entries") { loadEntries().then(shell); return; }
    if (d.act === "export") { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 1)], { type: "application/json" })); a.download = META.slug + "-podaci.json"; a.click(); return; }
  });

  document.addEventListener("change", function (ev) {
    var t = ev.target, d = t.dataset;
    if (d.seo) { if (!D.seo) D.seo = {}; D.seo[d.seo] = t.value.trim(); save(); renderView(); return; }
    if ("sales" in d) { D.sales = t.checked; save(t.checked ? "Online prodaja uključena" : "Samo prezentacija"); renderView(); return; }
    if (d.secOn !== undefined) { D.sections[+d.secOn].on = t.checked; save(); renderView(); return; }
    if (d.bind) {
      var v = t.type === "checkbox" ? t.checked : t.type === "number" ? (t.value === "" ? null : Number(t.value)) : ("num" in d ? Number(t.value) : "lines" in d ? t.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean) : t.value);
      setP(D, d.bind, v); save();
      if (/^(name|logo\.text)$|\.(on|title)$/.test(d.bind)) shell();
      return;
    }
    if (d.color) { D.theme[d.color] = t.value; save(); renderView(); return; }
    if (d.logoMode) { D.logo.mode = d.logoMode; save(); renderView(); return; }
    if (d.hopen !== undefined) { D.hours[+d.hopen] = t.checked ? ["09:00", "17:00"] : null; save(); renderView(); return; }
    if (d.hfrom !== undefined) { D.hours[+d.hfrom][0] = t.value; save(); return; }
    if (d.hto !== undefined) { D.hours[+d.hto][1] = t.value; save(); return; }
    if (d.quick) { getP(D, d.quick)[+d.i][d.k] = t.checked; save(); renderView(); return; }
    if (d.status) { http("PATCH", "/api/admin/entries/" + d.status, { status: t.value }).then(function (j) { if (j.ok) { D.inbox.forEach(function (e) { if (e.id === d.status) e.status = t.value; }); toast("Status sačuvan"); shell(); } else alert(j.error); }); return; }
    if (d.catSec) {
      var sec = getP(D, d.catSec), old = sec.cats[+d.i], nw = t.value.trim();
      if (!nw || sec.cats.indexOf(nw) > -1) { t.value = old; return; }
      sec.cats[+d.i] = nw; sec.items.forEach(function (x) { if (x.cat === old) x.cat = nw; }); save(); return;
    }
    if (d.upload && t.files[0]) {
      uploadImage(t.files[0], d.upload === "logo" ? 500 : 1600, function (url) { if (d.upload === "logo") { D.logo.image = url; D.logo.mode = "image"; } else D.hero.img = url; save("Slika sačuvana"); renderView(); });
      return;
    }
    if (t.id === "ed-up" && t.files[0]) {
      uploadImage(t.files[0], 1200, function (url) {
        editing.it.img = url; var r = document.getElementById("ed-img"), im = r.querySelector("img");
        if (!im) { im = document.createElement("img"); im.className = "thumb"; im.style.cssText = "width:96px;height:72px"; r.prepend(im); }
        im.src = url;
      });
      return;
    }
    if ("import" in d && t.files[0]) {
      var rd = new FileReader();
      rd.onload = function () { try { var nd = JSON.parse(rd.result); if (!nd.theme || !nd.sections) throw 0; var inbox = D.inbox; D = nd; D.inbox = inbox; save("Kopija vraćena"); shell(); } catch (e) { alert("Fajl nije ispravna kopija."); } };
      rd.readAsText(t.files[0]);
    }
  });

  setInterval(function () { if (D && (view === "prijave" || view === "pregled") && !document.hidden) loadEntries().then(function () { if (view === "prijave" || view === "pregled") renderView(); }); }, 60000);
  boot();
})();

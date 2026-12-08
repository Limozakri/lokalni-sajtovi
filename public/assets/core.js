/* Zajednicki dio za server i pregledac: teme, SEO, pomocne funkcije. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PG = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var STYLES = {
    elegant:  { label: "Elegantno",  display: "Playfair Display", body: "Lato",            fam: "Playfair+Display:wght@500;700&family=Lato:wght@400;700", radius: 6,  upper: false },
    editorial:{ label: "Magazin",    display: "Bodoni Moda",      body: "Jost",            fam: "Bodoni+Moda:ital,wght@0,500;0,700;1,500&family=Jost:wght@400;500;600", radius: 0, upper: false },
    moderno:  { label: "Moderno",    display: "Plus Jakarta Sans",body: "Plus Jakarta Sans",fam: "Plus+Jakarta+Sans:wght@400;600;800", radius: 16, upper: false },
    smjelo:   { label: "Smjelo",     display: "Archivo Black",    body: "Archivo",         fam: "Archivo+Black&family=Archivo:wght@400;600;800", radius: 4, upper: true },
    toplo:    { label: "Toplo",      display: "DM Serif Display", body: "DM Sans",         fam: "DM+Serif+Display&family=DM+Sans:wght@400;600;700", radius: 20, upper: false },
    svjeze:   { label: "Svježe",     display: "Nunito",           body: "Nunito Sans",     fam: "Nunito:wght@800;900&family=Nunito+Sans:wght@400;700", radius: 22, upper: false },
    tehnicko: { label: "Tehničko",   display: "IBM Plex Serif",   body: "IBM Plex Sans",   fam: "IBM+Plex+Serif:wght@500;600&family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Mono:wght@500", radius: 0, upper: false }
  };

  var PALETTES = [
    { name: "Bordo",     accent: "#7A1F2B", bg: "#F7F3EA", text: "#1E1A16", surface: "#FFFFFF" },
    { name: "Teget",     accent: "#B8733A", bg: "#0E2A47", text: "#F7EFE3", surface: "#173A5E" },
    { name: "Šuma",      accent: "#2F6B3F", bg: "#F4F0E6", text: "#17301F", surface: "#FFFFFF" },
    { name: "Mint",      accent: "#0F8C7A", bg: "#F2FAF8", text: "#0B2530", surface: "#FFFFFF" },
    { name: "Noć",       accent: "#C6F432", bg: "#0A0A0A", text: "#F5F5F5", surface: "#161616" },
    { name: "Ruž",       accent: "#8E3B5A", bg: "#FBF1F2", text: "#2A1E24", surface: "#FFFFFF" },
    { name: "Cirkus",    accent: "#C62F1C", bg: "#FFF4E0", text: "#1C1310", surface: "#FFFFFF" },
    { name: "Plavo",     accent: "#1D4ED8", bg: "#FAFAF7", text: "#10213F", surface: "#FFFFFF" }
  ];

  var KINDS = {
    butik:       { schema: "ClothingStore", label: "Butik",            group: "Prodavnice",             sales: "Online porudžbine (korpa)" },
    market:      { schema: "GroceryStore", label: "Market",           group: "Prodavnice",             sales: "Online porudžbine (korpa i spisak)" },
    cvjecara:    { schema: "Florist", label: "Cvjećara",         group: "Prodavnice",             sales: "Online porudžbine (korpa)" },
    restoran:    { schema: "Restaurant", label: "Restoran",         group: "Hrana i piće",           sales: "Porudžbine unaprijed" },
    kafic:       { schema: "CafeOrCoffeeShop", label: "Kafić",            group: "Hrana i piće",           sales: "Porudžbine unaprijed i prodaja zrna" },
    pekara:      { schema: "Bakery", label: "Pekara",           group: "Hrana i piće",           sales: "Porudžbine unaprijed" },
    zubar:       { schema: "Dentist", label: "Stomatolog",       group: "Zdravlje i ljepota",     sales: "Online zakazivanje termina" },
    salon:       { schema: "BeautySalon", label: "Salon ljepote",    group: "Zdravlje i ljepota",     sales: "Online zakazivanje termina" },
    apoteka:     { schema: "Pharmacy", label: "Apoteka",          group: "Zdravlje i ljepota",     sales: null },
    teretana:    { schema: "ExerciseGym", label: "Teretana",         group: "Sport",                  sales: "Online zakazivanje treninga" },
    servis:      { schema: "AutoRepair", label: "Servis",           group: "Zanati i servisi",       sales: "Online zakazivanje termina" },
    advokat:     { schema: "LegalService", label: "Advokat",          group: "Kancelarije",            sales: null },
    racunovodja: { schema: "AccountingService", label: "Računovođa",       group: "Kancelarije",            sales: null }
  };

  var DAYS = ["Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota", "Nedjelja"];
  var DAYS_SHORT = ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function uid() { return Math.random().toString(36).slice(2, 9); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function money(n) {
    if (n === null || n === undefined || n === "") return "";
    var v = Number(n);
    if (v === 0) return "Besplatno";
    return v.toLocaleString("sr-Latn-ME", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";
  }

  function hexToRgb(h) {
    h = (h || "#000").replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function lum(h) {
    return hexToRgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); })
      .reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0);
  }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function onColor(h) { return contrast(h, "#FFFFFF") >= contrast(h, "#111111") ? "#FFFFFF" : "#111111"; }
  function mix(a, b, t) {
    var x = hexToRgb(a), y = hexToRgb(b);
    return "#" + x.map(function (v, i) { return Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0"); }).join("");
  }

  function themeVars(d) {
    var t = d.theme, st = STYLES[t.style] || STYLES.moderno;
    return {
      "--accent": t.accent, "--on-accent": onColor(t.accent), "--bg": t.bg, "--text": t.text, "--surface": t.surface,
      "--muted": mix(t.text, t.bg, 0.35), "--line": mix(t.text, t.bg, 0.82), "--soft": mix(t.accent, t.bg, 0.88),
      "--radius": st.radius + "px", "--font-display": "'" + st.display + "', Georgia, serif", "--font-body": "'" + st.body + "', system-ui, sans-serif",
      "--head-transform": st.upper ? "uppercase" : "none"
    };
  }
  function themeCSS(d) { var v = themeVars(d); return Object.keys(v).map(function (k) { return k + ":" + v[k]; }).join(";"); }
  function fontHref(d) { var st = STYLES[d.theme.style] || STYLES.moderno; return "https://fonts.googleapis.com/css2?family=" + st.fam + "&display=swap"; }

  function applyTheme(d, el) {
    var v = themeVars(d), r = (el || document.documentElement).style;
    Object.keys(v).forEach(function (k) { r.setProperty(k, v[k]); });
    loadFont(STYLES[d.theme.style] || STYLES.moderno);
  }

  function loadFont(st) {
    var id = "font-" + st.display.replace(/\W/g, "");
    if (document.getElementById(id)) return;
    var l = document.createElement("link");
    l.id = id; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + st.fam + "&display=swap";
    document.head.appendChild(l);
  }

  function initials(name) {
    return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }

  function logoHTML(d, size) {
    size = size || 44;
    var lg = d.logo || {}, name = esc(lg.text || d.name);
    if (lg.mode === "image" && lg.image) {
      return '<span class="logo"><img src="' + esc(lg.image) + '" alt="' + esc(d.name) + '" style="height:' + size + 'px"></span>';
    }
    var mark;
    if (lg.mode === "mark" && lg.mark) {
      mark = '<span class="logo-mark" style="width:' + size + 'px;height:' + size + 'px">' + lg.mark + '</span>';
    } else {
      mark = '<span class="logo-mono" aria-hidden="true" style="width:' + size + 'px;height:' + size + 'px">' + esc(initials(d.name)) + '</span>';
    }
    return '<span class="logo">' + mark + '<span class="logo-text">' + name + '</span></span>';
  }

  function hoursToday(d) {
    var i = (new Date().getDay() + 6) % 7, h = d.hours[i];
    return h ? "Danas " + h[0] + "–" + h[1] : "Danas zatvoreno";
  }

  function telHref(p) { return "tel:" + String(p || "").replace(/[^\d+]/g, ""); }
  function prettyPhone(p) {
    var s = String(p || "").replace(/[^\d]/g, "");
    if (s.indexOf("382") === 0) s = s.slice(3);
    s = "0" + s;
    return s.length === 9 ? s.slice(0, 3) + " " + s.slice(3, 6) + " " + s.slice(6) : s;
  }

  function resizeImage(file, max, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var s = Math.min(1, max / Math.max(img.width, img.height));
        var c = document.createElement("canvas");
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        var png = /png|svg/.test(file.type);
        cb(c.toDataURL(png ? "image/png" : "image/jpeg", 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function seoDefaults(d) {
    var seo = d.seo || {};
    var title = seo.title || (d.name + " – " + d.tagline + " | Podgorica");
    var desc = seo.description || (d.hero.subtitle + " " + d.address + ", tel. " + prettyPhone(d.phone) + ".");
    return { title: title, description: desc, area: seo.area || "Podgorica", url: seo.url || "", keywords: seo.keywords || "" };
  }


  /* ---------- SEO: strukturirani podaci i tekst za AI pretrazivace ---------- */
  var DAY_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  function absUrl(d, path) { var u = seoDefaults(d).url; return u ? u.replace(/\/$/, "") + "/" + path.replace(/^\//, "") : path; }

  function jsonLd(d) {
    var k = KINDS[d.kind] || {}, seo = seoDefaults(d), on = d.sections.filter(function (s) { return s.on; });
    var biz = {
      "@context": "https://schema.org", "@type": k.schema || "LocalBusiness",
      "name": d.name, "description": seo.description, "telephone": d.phone,
      "address": { "@type": "PostalAddress", "streetAddress": d.address.replace(/,\s*Podgorica$/, ""), "addressLocality": "Podgorica", "postalCode": "81000", "addressCountry": "ME" },
      "areaServed": seo.area,
      "openingHoursSpecification": d.hours.map(function (h, i) { return h ? { "@type": "OpeningHoursSpecification", "dayOfWeek": DAY_EN[i], "opens": h[0], "closes": h[1] } : null; }).filter(Boolean),
      "hasMap": d.maps
    };
    if (seo.url) biz.url = seo.url;
    if (d.email) biz.email = d.email;
    var same = [d.instagram, d.facebook].filter(Boolean); if (same.length) biz.sameAs = same;
    if (d.hero.img && !/^data:/.test(d.hero.img)) biz.image = absUrl(d, d.hero.img);
    if (d.logo.mode === "image" && d.logo.image && !/^data:/.test(d.logo.image)) biz.logo = absUrl(d, d.logo.image);
    var offers = [];
    on.forEach(function (s) {
      if (s.type === "catalog" && s.showPrices) s.items.forEach(function (p) {
        if (!p.name) return;
        offers.push({ "@type": "Offer", "price": String(p.sale && p.sale < p.price ? p.sale : p.price), "priceCurrency": "EUR", "availability": "https://schema.org/" + (p.stock ? "InStock" : "OutOfStock"), "itemOffered": { "@type": "Product", "name": p.name, "description": p.desc || undefined, "category": p.cat } });
      });
      if (s.type === "booking") s.services.forEach(function (v) { offers.push({ "@type": "Offer", "price": String(v.price), "priceCurrency": "EUR", "itemOffered": { "@type": "Service", "name": v.name, "description": v.desc || undefined } }); });
      if (s.type === "plans") s.items.forEach(function (v) { offers.push({ "@type": "Offer", "price": String(v.price), "priceCurrency": "EUR", "itemOffered": { "@type": "Service", "name": v.name + " (" + v.period + ")" } }); });
      if (s.type === "features" && ["advokat", "racunovodja"].indexOf(d.kind) > -1) s.items.forEach(function (v) { offers.push({ "@type": "Offer", "itemOffered": { "@type": "Service", "name": v.name, "description": v.text } }); });
      if (s.type === "menu") {
        biz.servesCuisine = d.kind === "restoran" ? "Tradicionalna balkanska kuhinja" : undefined;
        biz.hasMenu = { "@type": "Menu", "hasMenuSection": s.cats.map(function (c) {
          return { "@type": "MenuSection", "name": c, "hasMenuItem": s.items.filter(function (i) { return i.cat === c; }).map(function (i) {
            return { "@type": "MenuItem", "name": i.name, "description": i.desc || undefined, "offers": { "@type": "Offer", "price": String(i.price), "priceCurrency": "EUR" } };
          }) };
        }) };
      }
    });
    if (offers.length) biz.hasOfferCatalog = { "@type": "OfferCatalog", "name": "Ponuda", "itemListElement": offers.slice(0, 60) };
    var out = [biz];
    var faq = [];
    on.forEach(function (s) { if (s.type === "faq") s.items.forEach(function (q) { if (q.q && q.a && q.a.indexOf("[") < 0) faq.push({ "@type": "Question", "name": q.q, "acceptedAnswer": { "@type": "Answer", "text": q.a } }); }); });
    if (faq.length) out.push({ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faq });
    return JSON.parse(JSON.stringify(out));
  }

  function llmsTxt(d) {
    var seo = seoDefaults(d), on = d.sections.filter(function (s) { return s.on; }), L = [];
    L.push("# " + d.name, "", "> " + seo.description, "");
    L.push("- Djelatnost: " + ((KINDS[d.kind] || {}).label || "") + ", " + d.tagline);
    L.push("- Adresa: " + d.address + ", Crna Gora");
    L.push("- Telefon: " + d.phone);
    if (d.email) L.push("- Email: " + d.email);
    L.push("- Mapa: " + d.maps);
    if (seo.url) L.push("- Sajt: " + seo.url);
    L.push("", "## Radno vrijeme", "");
    d.hours.forEach(function (h, i) { L.push("- " + DAYS[i] + ": " + (h ? h[0] + "–" + h[1] : "zatvoreno")); });
    L.push("", "## O nama", "", d.about);
    on.forEach(function (s) {
      var rows = [];
      if (s.type === "catalog") s.items.forEach(function (p) { rows.push(p.name + (s.showPrices ? ": " + money(p.sale && p.sale < p.price ? p.sale : p.price) : "") + (p.stock ? "" : " (nema na stanju)")); });
      if (s.type === "menu") s.items.forEach(function (i) { rows.push(i.name + ": " + money(i.price)); });
      if (s.type === "booking") s.services.forEach(function (v) { rows.push(v.name + " (" + v.minutes + " min): " + money(v.price)); });
      if (s.type === "plans") s.items.forEach(function (v) { rows.push(v.name + ": " + money(v.price) + " / " + v.period); });
      if (["features", "steps", "tiles"].indexOf(s.type) > -1) s.items.forEach(function (v) { rows.push(v.name + (v.text ? ": " + v.text : "")); });
      if (s.type === "schedule") s.items.forEach(function (v) { rows.push(v.day + " " + v.time + ": " + v.name); });
      if (s.type === "faq") s.items.forEach(function (q) { rows.push(q.q + " " + q.a); });
      if (s.type === "notice") rows.push(s.text);
      if (!rows.length) return;
      L.push("", "## " + (s.title || s.nav), "");
      rows.forEach(function (r) { L.push("- " + r); });
    });
    if (d.sales) L.push("", "Online porudžbine i zakazivanje su dostupni na sajtu.");
    return L.join("\n") + "\n";
  }

  function seoChecks(d) {
    var seo = seoDefaults(d), on = d.sections.filter(function (s) { return s.on; }), c = [];
    function add(ok, text, fix) { c.push({ ok: ok, text: text, fix: fix }); }
    add(seo.title.length >= 30 && seo.title.length <= 65, "Naslov za Google ima " + seo.title.length + " znakova (najbolje 30–65)", "Skratite ili produžite SEO naslov");
    add(seo.description.length >= 70 && seo.description.length <= 160, "Opis za Google ima " + seo.description.length + " znakova (najbolje 70–160)", "Uredite meta opis");
    add(/podgorica/i.test(seo.title + seo.description), "Naslov ili opis pominje grad (Podgorica)", "Dodajte grad u naslov ili opis");
    add(!!d.phone && !!d.address, "Telefon i adresa su upisani", "Upišite telefon i adresu");
    add(d.hours.some(Boolean), "Radno vrijeme je upisano", "Upišite radno vrijeme");
    add(!!seo.url, "Upisana je adresa sajta (domen)", "Upišite domen kad sajt bude objavljen");
    add(!!d.hero.img, "Naslovna ima fotografiju", "Dodajte pravu fotografiju radnje ili proizvoda");
    add(on.some(function (s) { return s.type === "faq" && s.items.length >= 2; }), "Postoje pitanja i odgovori (pomažu AI pretrazi)", "Dodajte sekciju „Pitanja i odgovori” sa 3–5 pitanja");
    add(!/\[[^\]"]{2,}\]/.test(JSON.stringify(on) + d.about), "Nema nepopunjenih polja u [uglastim zagradama]", "Popunite tekstove u [zagradama] u sekcijama");
    add((d.about || "").length >= 120, "Tekst „O nama” je dovoljno dug (" + (d.about || "").length + " znakova)", "Napišite bar 2–3 rečenice o biznisu: od kad radite, šta vas izdvaja, koji kvart");
    add(!!(d.instagram || d.facebook), "Povezane su društvene mreže", "Upišite Instagram ili Facebook link");
    return c;
  }

  function param(n) { return new URLSearchParams(location.search).get(n); }

  return {
    KINDS: KINDS, STYLES: STYLES, PALETTES: PALETTES, DAYS: DAYS, DAYS_SHORT: DAYS_SHORT,
    uid: uid, themeVars: themeVars, themeCSS: themeCSS, fontHref: fontHref, esc: esc, money: money, contrast: contrast, onColor: onColor, mix: mix,
    applyTheme: applyTheme, logoHTML: logoHTML, hoursToday: hoursToday, telHref: telHref, prettyPhone: prettyPhone,
    resizeImage: resizeImage, param: param, seoDefaults: seoDefaults, jsonLd: jsonLd, llmsTxt: llmsTxt, seoChecks: seoChecks, clone: clone
  };
});

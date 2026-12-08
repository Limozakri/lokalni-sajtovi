/* Interaktivni dio javnog sajta: filteri, korpa, zakazivanje, forme. Sadrzaj je vec u HTML-u sa servera. */
(function () {
  "use strict";
  var boot = window.__BOOT__; if (!boot || !window.PGRender) return;
  var D = boot.D, SLUG = boot.slug, ui = { cat: {}, q: {}, svc: null, day: null, slot: null, sent: {} }, busy = [], app = document.getElementById("app");
  var cart = load(); var last;
  function load() { try { return JSON.parse(sessionStorage.getItem("cart:" + SLUG)) || {}; } catch (e) { return {}; } }
  function saveCart() { try { sessionStorage.setItem("cart:" + SLUG, JSON.stringify(cart)); } catch (e) {} }
  var adminHref = boot.viaDomain ? "/admin" : "/admin?b=" + encodeURIComponent(SLUG);

  function render(keep) {
    var y = window.scrollY;
    last = PGRender.page(D, ui, cart, { busy: busy, adminHref: adminHref });
    app.innerHTML = last.html;
    if (keep) window.scrollTo(0, y);
  }
  function api(path) { return path + (boot.viaDomain ? "" : (path.indexOf("?") > -1 ? "&" : "?") + "b=" + encodeURIComponent(SLUG)); }
  function loadBusy() {
    return fetch(api("/api/public/busy")).then(function (r) { return r.json(); }).then(function (j) { busy = j.busy || []; }).catch(function () {});
  }
  function post(body) {
    body.slug = SLUG;
    return fetch("/api/public/entries", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }); });
  }
  function toast(msg, bad) {
    var el = document.createElement("div");
    el.className = "ok"; el.setAttribute("role", bad ? "alert" : "status");
    el.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:50;box-shadow:0 10px 30px rgba(0,0,0,.2);background:var(--surface);max-width:90vw" + (bad ? ";border:2px solid #B42318" : "");
    el.textContent = msg; document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 5000);
  }
  function busyBtn(f, on) { var b = f.querySelector('[type="submit"]'); if (b) { b.disabled = on; b.setAttribute("aria-busy", on ? "true" : "false"); } }

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest("button"); if (!t || !app.contains(t) && !t.closest("dialog")) return;
    var d = t.dataset;
    if (d.cat) { ui.cat[d.sec] = d.cat; render(true); }
    else if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; saveCart(); render(true); }
    else if ("openCart" in d) { document.getElementById("cart").showModal(); }
    else if ("close" in d) { t.closest("dialog").close(); }
    else if (d.q) { cart[d.q] = (cart[d.q] || 0) + +d.d; if (cart[d.q] <= 0) delete cart[d.q]; saveCart(); render(true); var c = document.getElementById("cart"); if (c) c.showModal(); }
    else if (d.svc) { ui.svc = d.svc; ui.day = null; ui.slot = null; delete ui.sent.termin; loadBusy().then(function () { render(true); }); }
    else if (d.day) { ui.day = d.day; ui.slot = null; render(true); }
    else if (d.slot) { ui.slot = d.slot; render(true); var f = document.querySelector('[data-form="termin"] input'); if (f) f.focus(); }
  });

  document.addEventListener("input", function (ev) {
    if (ev.target.classList.contains("search")) {
      var sid = ev.target.dataset.sec; ui.q[sid] = ev.target.value; render(true);
      var s = document.querySelector('.search[data-sec="' + sid + '"]'); s.focus(); s.setSelectionRange(s.value.length, s.value.length);
    }
  });

  document.addEventListener("submit", function (ev) {
    var f = ev.target; if (!f.matches("#order-form,[data-form]")) return;
    ev.preventDefault();
    var data = Object.fromEntries(new FormData(f).entries()); busyBtn(f, true);
    var body, key;
    if (f.id === "order-form") {
      body = { type: "porudzbina", name: data.name, phone: data.phone, how: data.how, note: data.note, items: Object.keys(cart).map(function (id) { return { id: id, qty: cart[id] }; }), website: data.website };
    } else {
      var type = f.dataset.form; key = type;
      body = { type: type, name: data.name, phone: data.phone, note: data.note || "", website: data.website };
      if (type === "rezervacija") { body.date = data.date; body.time = data.time; body.people = data.people; }
      if (type === "porudzbina") { body.date = data.date; body.time = data.time; }
      if (type === "termin") { body.serviceId = ui.svc; body.date = ui.day; body.time = ui.slot; }
      if (type === "upit") { body.topic = data.topic || ""; body.sectionId = f.dataset.sec; key = f.dataset.sec; }
    }
    post(body).then(function (j) {
      busyBtn(f, false);
      if (!j.ok) {
        toast(j.error || "Slanje nije uspjelo. Pozovite nas telefonom.", true);
        if (j.refresh) { ui.slot = null; loadBusy().then(function () { render(true); }); }
        return;
      }
      if (f.id === "order-form") { cart = {}; saveCart(); document.getElementById("cart").close(); render(true); toast("Hvala, " + data.name + "! Porudžbina je poslata. Javljamo se da potvrdimo."); return; }
      if (body.type === "termin") { var s = last.svc(ui.svc); busy.push({ date: ui.day, time: ui.slot, minutes: s ? s.minutes : 30 }); ui.svc = ui.day = ui.slot = null; }
      ui.sent[key] = true; render(true);
    }).catch(function () { busyBtn(f, false); toast("Nema veze sa serverom. Pokušajte ponovo ili nas pozovite.", true); });
  });

  render(false);
})();

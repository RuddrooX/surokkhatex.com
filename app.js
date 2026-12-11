(() => {
  const S = window.SITE, $ = (q) => document.querySelector(q), $$ = (q) => document.querySelectorAll(q);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tk = (n) => "Tk " + Number(n).toLocaleString("en-IN");
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const ICON = {
    mask: '<svg viewBox="0 0 64 64" fill="none" stroke="#D9822B" stroke-width="3"><path d="M10 26c8-6 36-6 44 0v10c-8 10-36 10-44 0z"/><path d="M10 28H4m50 0h6M20 32h24M22 38h20"/></svg>',
    hanky: '<svg viewBox="0 0 64 64" fill="none" stroke="#D9822B" stroke-width="3"><rect x="12" y="12" width="40" height="40" rx="4"/><path d="M18 18h28v28H18z" stroke-dasharray="3 3"/></svg>',
    combo: '<svg viewBox="0 0 64 64" fill="none" stroke="#D9822B" stroke-width="3"><rect x="30" y="20" width="26" height="26" rx="3"/><path d="M6 26c6-5 20-5 26 0v8c-6 8-20 8-26 0z"/></svg>',
    cert: '<svg viewBox="0 0 64 64" fill="none" stroke="#B9A98C" stroke-width="2.5"><rect x="12" y="8" width="40" height="48" rx="3"/><path d="M20 20h24M20 28h24M20 36h14"/><circle cx="42" cy="44" r="6"/></svg>'
  };
  const ALL = [...S.people.map((p) => ({ ...p, seg: "B2C" })), ...S.hospitals.map((p) => ({ ...p, seg: "B2B" }))];

  // menu
  const mb = $(".menu-btn"), links = $(".links");
  mb.addEventListener("click", () => { const o = links.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

  // product cards
  const card = (p) => `<article class="card"><div class="pic">${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : ICON[p.icon] || ""}</div>
    <div class="body"><h3>${p.name}</h3><div class="price">${tk(p.price)} <small>/ ${p.unit}</small></div>
    <p class="note">${p.note}</p><button class="btn btn-sm" data-add="${p.id}">Add to pre-order</button></div></article>`;
  $("#peopleGrid").innerHTML = S.people.map(card).join("");
  $("#hospitalGrid").innerHTML = S.hospitals.map(card).join("");

  // tabs
  const showTab = (t) => { $$(".tab").forEach((b) => { const on = b.dataset.tab === t; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); }); $$(".panel").forEach((p) => (p.hidden = p.dataset.panel !== t)); };
  $$(".tab").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
  document.querySelector('a[href="#hospitals"]').addEventListener("click", () => showTab("hospitals"));

  // certificates
  $("#certGrid").innerHTML = S.certs.map((c) => `<article class="cert">
    <div class="cimg">${c.img ? `<a href="${c.img}" target="_blank" rel="noopener"><img src="${c.img}" alt="${c.name} certificate"></a>` : ICON.cert + "<span>Certificate will appear here</span>"}</div>
    <div class="cbody"><span class="badge ${c.status === "Received" ? "ok" : ""}">${c.status}</span><b>${c.name}</b><p>${c.std}<br>${c.by} &middot; ${c.when}</p></div></article>`).join("");

  // doctors
  const vid = (v) => {
    if (!v) return `<div class="vid"><svg viewBox="0 0 24 24" width="40" fill="#EBA33A"><path d="M8 5v14l11-7z"/></svg><span>Video testimonial</span></div>`;
    const yt = v.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
    if (yt) return `<div class="vid" style="padding:0"><iframe src="https://www.youtube.com/embed/${yt[1]}" title="Doctor testimonial" loading="lazy" allowfullscreen></iframe></div>`;
    return `<div class="vid" style="padding:0"><video src="${v}" ${P ? `poster="${P}"` : ""} controls preload="metadata" playsinline></video></div>`;
  };
  let P = "";
  $("#docGrid").innerHTML = S.doctors.map((d) => (P = d.poster || "", `<article class="doc">${vid(d.video)}<div class="who"><b>${d.name}</b><span>${d.place}</span></div></article>`)).join("");

  // order form
  const qty = store.get("stx_qty2", {});
  let buyer = "B2C";
  const visible = () => ALL.filter((p) => p.seg === buyer);
  const total = () => visible().reduce((s, p) => s + (qty[p.id] || 0) * p.price, 0);
  const units = () => visible().reduce((s, p) => s + (qty[p.id] || 0), 0);
  const draw = () => {
    $("#qtyList").innerHTML = visible().map((p) => `
      <div class="qty"><div><b>${p.name}</b><small>${tk(p.price)} / ${p.unit}</small></div>
      <div class="stepper"><button type="button" data-d="-1" data-id="${p.id}" aria-label="Less ${p.name}">&minus;</button>
      <output>${qty[p.id] || 0}</output><button type="button" data-d="1" data-id="${p.id}" aria-label="More ${p.name}">+</button></div></div>`).join("");
    $("#total").textContent = tk(total()); $("#bkAmt").textContent = tk(total());
    $(".b2b-fields").hidden = buyer !== "B2B"; $(".b2c-fields").hidden = buyer === "B2B";
  };
  const setBuyer = (b) => { buyer = b; $$("input[name=buyer]").forEach((r) => (r.checked = r.value === b)); draw(); };
  $$("input[name=buyer]").forEach((r) => r.addEventListener("change", () => r.checked && setBuyer(r.value)));
  $("#qtyList").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-id]"); if (!b) return;
    qty[b.dataset.id] = Math.max(0, Math.min(5000, (qty[b.dataset.id] || 0) + Number(b.dataset.d)));
    store.set("stx_qty2", qty); draw();
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]"); if (!a) return;
    const p = ALL.find((x) => x.id === a.dataset.add); qty[p.id] = (qty[p.id] || 0) + 1; store.set("stx_qty2", qty);
    setBuyer(p.seg); a.textContent = "Added ✓"; setTimeout(() => (a.textContent = "Add to pre-order"), 1200);
    $("#preorder").scrollIntoView({ behavior: "smooth" });
  });
  $("#bkNum").textContent = S.bkashNumber; $("#bkType").textContent = S.bkashType;
  $("#copyNum").addEventListener("click", async () => { try { await navigator.clipboard.writeText(S.bkashNumber); $("#copyNum").textContent = "Copied"; } catch { $("#copyNum").textContent = S.bkashNumber; } });
  $$("input[name=pay]").forEach((r) => r.addEventListener("change", () => { if (r.checked) $("#bkashBox").style.display = r.value === "bkash" ? "" : "none"; }));

  async function send(payload) {
    if (!S.ordersEndpoint) { const l = store.get("stx_local2", []); l.push(payload); store.set("stx_local2", l); return "local"; }
    await fetch(S.ordersEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
    return "sent";
  }
  const say = (t, ok) => { const m = $("#msg"); m.textContent = t; m.className = "msg " + (ok ? "ok" : "err"); };

  $("#orderForm").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = e.target, fd = Object.fromEntries(new FormData(f));
    if (!units()) return say("Add at least one item.", false);
    if (buyer === "B2B" && !(fd.org || "").trim()) return say("Please enter the hospital or clinic name.", false);
    if (!fd.name.trim() || !fd.address.trim()) return say("Please fill in your name and delivery address.", false);
    if (!/^01[3-9]\d{8}$/.test(fd.phone.trim())) return say("Enter an 11-digit Bangladeshi mobile number.", false);
    if (fd.pay === "bkash" && !/^[A-Za-z0-9]{8,12}$/.test((fd.trx || "").trim())) return say("Enter the bKash TrxID from your payment SMS.", false);
    const id = "STX-" + Date.now().toString(36).toUpperCase().slice(-6);
    const payload = { id, ...fd, buyer, items: visible().filter((p) => qty[p.id]).map((p) => ({ id: p.id, name: p.name, qty: qty[p.id], price: p.price })), units: units(), total: total(), at: new Date().toISOString() };
    $("#submitBtn").disabled = true;
    try { const r = await send(payload);
      say(`Thank you! Pre-order ${id} received (${tk(payload.total)}). We will call ${fd.phone} to confirm.` + (r === "local" ? " (Demo mode: saved on this device only.)" : ""), true);
      visible().forEach((p) => (qty[p.id] = 0)); store.set("stx_qty2", qty); f.reset(); setBuyer(buyer); setTimeout(loadLive, 2500);
    } catch { say("Could not send right now. Please try again.", false); }
    $("#submitBtn").disabled = false;
  });

  // live counter: real, verified totals from the Google Sheet
  async function loadLive() {
    let d = null;
    if (S.ordersEndpoint) { try { d = await (await fetch(S.ordersEndpoint + "?stats=1")).json(); } catch {} }
    if (!d) { const l = store.get("stx_local2", []); d = { orders: l.length, units: l.reduce((s, o) => s + o.units, 0), taka: l.reduce((s, o) => s + o.total, 0) };
      $("#liveNote").textContent = S.ordersEndpoint ? "Live count of verified pre-orders." : "Demo mode: connect the Google Sheet to show live totals."; }
    else $("#liveNote").textContent = "Live count of verified pre-orders (B2B + B2C).";
    if (d.wall && d.wall.length) { LIVE = d.wall.map((w, i) => ({ id: "WEB-" + i, name: w.name, cat: w.who, city: "Online", area: "", type: "Pre-Order", product: w.items, qty: "", value: Number(w.total) || 0, paid: Number(w.total) || 0, date: String(w.date || "").slice(0, 10), live: true })); renderReg(); }
    const pre = R.filter((r) => r.type === "Pre-Order");
    animate("#liveOrders", pre.length + d.orders, (n) => n.toLocaleString("en-IN"));
    animate("#liveUnits", pre.reduce((s, r) => s + r.qty, 0) + d.units, (n) => n.toLocaleString("en-IN"));
    animate("#liveTaka", pre.reduce((s, r) => s + r.paid, 0) + d.taka, tk);
    $("#liveNote").textContent = "Paid pre-orders so far" + (S.ordersEndpoint ? ", updated live." : ".");
  }
  function animate(sel, to, fmt) { const el = $(sel), t0 = performance.now(); const step = (t) => { const k = Math.min(1, (t - t0) / 900); el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }

  // ---------- pre-order & waitlist registry ----------
  const R = window.REGISTRY || []; let LIVE = [];
  const nm = (n) => { if (S.showFullNames) return n; const p = String(n).replace(/^Dr\.\s*/, "").trim().split(/\s+/); return (String(n).startsWith("Dr.") ? "Dr. " : "") + p[0] + (p[1] ? " " + p[p.length - 1][0] + "." : ""); };
  const COL = ["#EBA33A", "#1E2A9E", "#2E9E6B", "#D9822B", "#7A5AF8", "#D64541"];
  const colorOf = (s) => COL[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % COL.length];
  const sum = (a, f) => a.reduce((s, r) => s + f(r), 0);
  function kpis() {
    const all = R.concat(LIVE), pre = all.filter((r) => r.type === "Pre-Order"), wl = all.filter((r) => r.type === "Waitlist");
    const set = (k, v, f) => { const el = document.querySelector(`[data-k="${k}"]`); el.id = el.id || "k-" + k; animate("#" + el.id, v, f); };
    set("preCount", pre.length, (n) => n); set("preTaka", sum(pre, (r) => r.paid), tk);
    set("wlCount", wl.length, (n) => n); set("wlTaka", sum(wl, (r) => r.value), tk);
    set("cities", new Set(R.map((r) => r.city)).size, (n) => n);
  }
  function chart(el, key) {
    const g = {}; R.forEach((r) => { const k = r[key]; g[k] = g[k] || { p: 0, w: 0 }; g[k][r.type === "Pre-Order" ? "p" : "w"]++; });
    const rows = Object.entries(g).sort((a, b) => b[1].p + b[1].w - (a[1].p + a[1].w)), max = Math.max(...rows.map(([, v]) => v.p + v.w));
    $(el).innerHTML = rows.map(([k, v]) => `<div class="bar"><div class="lb"><b>${esc(k)}</b><span>${v.p} paid &middot; ${v.w} waitlist</span></div>
      <div class="track"><i class="p" data-w="${(v.p / max) * 100}"></i><i class="w" data-w="${(v.w / max) * 100}"></i></div></div>`).join("");
  }
  let fT = "all", shown = 12;
  ["cat", "city"].forEach((k) => [...new Set(R.map((r) => r[k]))].sort().forEach((v) => $(k === "cat" ? "#fCat" : "#fCity").insertAdjacentHTML("beforeend", `<option>${esc(v)}</option>`)));
  function renderReg() {
    const q = $("#fSearch").value.trim().toLowerCase(), c = $("#fCat").value, ci = $("#fCity").value;
    const list = LIVE.concat([...R].reverse()).filter((r) => (fT === "all" || r.type === fT) && (!c || r.cat === c) && (!ci || r.city === ci) && (!q || (r.name + " " + r.area + " " + r.city).toLowerCase().includes(q)));
    $("#regCount").textContent = `${list.length} ${list.length === 1 ? "entry" : "entries"} · ${tk(sum(list.filter((r) => r.type === "Pre-Order"), (r) => r.paid))} paid · ${tk(sum(list.filter((r) => r.type === "Waitlist"), (r) => r.value))} on waitlist`;
    $("#regList").innerHTML = list.slice(0, shown).map((r) => { const n = nm(r.name), ini = n.replace("Dr. ", "").split(" ").map((w) => w[0]).join("").slice(0, 2), pre = r.type === "Pre-Order";
      return `<div class="rc"><div class="av" style="background:${colorOf(r.name)}">${esc(ini)}</div>
        <div><b>${esc(n)}<span class="cat">${esc(r.cat)}</span></b><small>${esc(r.product)}${r.qty ? " × " + r.qty : ""}</small><small>${esc([r.area, r.city].filter(Boolean).join(", "))}${r.date ? " · " + esc(r.date) : ""}</small></div>
        <div class="amt">${tk(pre ? r.paid : r.value)}<span class="${pre ? "st-p" : "st-w"}">${pre ? "Paid" : "Waitlist"}</span></div></div>`; }).join("") || `<p class="tiny">No matches.</p>`;
    $("#moreBtn").hidden = list.length <= shown;
  }
  $("#typeChips").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (!b) return; $$("#typeChips .chip").forEach((x) => x.classList.toggle("on", x === b)); fT = b.dataset.t; shown = 12; renderReg(); });
  ["#fCat", "#fCity"].forEach((s) => $(s).addEventListener("change", () => { shown = 12; renderReg(); }));
  $("#fSearch").addEventListener("input", () => { shown = 12; renderReg(); });
  $("#moreBtn").addEventListener("click", () => { shown += 12; renderReg(); });
  chart("#chCat", "cat"); chart("#chCity", "city"); chart("#chProd", "product"); renderReg();

  // reveal on scroll + grow bars + count KPIs once visible
  let kDone = false;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add("in");
    if (e.target.classList.contains("charts")) e.target.querySelectorAll(".track i").forEach((i) => (i.style.width = i.dataset.w + "%"));
    if (e.target.classList.contains("kpis") && !kDone) { kDone = true; kpis(); } io.unobserve(e.target); }), { threshold: 0.2 });
  $$(".reveal").forEach((el) => io.observe(el));

  draw(); loadLive();
})();

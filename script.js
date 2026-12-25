"use strict";
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const naira = n => "₦" + Math.round(n).toLocaleString("en-NG");
const img = (id, w = 1000) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

const HOMES = [
  { id:1, mode:"buy", title:"5 Bed Detached Duplex with Pool", loc:"Ikoyi", type:"Duplex", price:685000000, beds:5, baths:6, sqm:820, badge:"Featured", badgeClass:"badge-brass", note:"C of O verified · staff quarters · smart home", photo:"1512917774080-9991f1c4c750", alt:"Luxury Ikoyi duplex with pool" },
  { id:2, mode:"buy", title:"4 Bed Semi-Detached Duplex", loc:"Lekki Phase 1", type:"Duplex", price:285000000, beds:4, baths:5, sqm:460, badge:"New", badgeClass:"badge-green", note:"Family room · fitted kitchen · 4-car parking", photo:"1600585154340-be6161a56a0c", alt:"Contemporary Lekki duplex exterior" },
  { id:3, mode:"buy", title:"3 Bed Terrace with BQ", loc:"Ajah", type:"Terrace", price:118000000, beds:3, baths:4, sqm:310, badge:"Good value", badgeClass:"badge-white", note:"Gated estate · 24hr power · title verified", photo:"1580587771525-78b9dba3b914", alt:"Terrace home in gated estate" },
  { id:4, mode:"buy", title:"4 Bed Penthouse, Ocean View", loc:"Victoria Island", type:"Penthouse", price:540000000, beds:4, baths:5, sqm:520, badge:"Exclusive", badgeClass:"badge-brass", note:"Private lift lobby · wraparound terrace", photo:"1600607687920-4e2a09cf159d", alt:"Penthouse living room with city view" },
  { id:5, mode:"buy", title:"5 Bed Duplex on 900sqm", loc:"Maitama, Abuja", type:"Duplex", price:620000000, beds:5, baths:6, sqm:900, badge:"Featured", badgeClass:"badge-brass", note:"Diplomatic zone · guest chalet · borehole", photo:"1600047509807-ba8f99d2cdde", alt:"Maitama Abuja detached duplex" },
  { id:6, mode:"buy", title:"4 Bed Bungalow, Big Garden", loc:"Ikeja GRA", type:"Bungalow", price:240000000, beds:4, baths:4, sqm:680, badge:"New", badgeClass:"badge-green", note:"Quiet crescent · redevelopment potential", photo:"1568605114967-8130f3a36994", alt:"Ikeja GRA bungalow with garden" },
  { id:7, mode:"buy", title:"3 Bed Apartment, Serviced Block", loc:"Lekki Phase 1", type:"Apartment", price:165000000, beds:3, baths:3, sqm:210, badge:"", badgeClass:"", note:"Pool + gym · 2 parking bays · lift", photo:"1560448204-e02f11c3d0e2", alt:"Serviced apartment living space" },
  { id:8, mode:"rent", title:"3 Bed Serviced Apartment", loc:"Victoria Island", type:"Apartment", price:12000000, beds:3, baths:3, sqm:230, badge:"Serviced", badgeClass:"badge-green", note:"Service charge included · furnished option", photo:"1522708323590-d24dbb6b0267", alt:"Furnished Victoria Island apartment" },
  { id:9, mode:"rent", title:"4 Bed Duplex, Family Street", loc:"Lekki Phase 1", type:"Duplex", price:15000000, beds:4, baths:5, sqm:450, badge:"New", badgeClass:"badge-green", note:"Service charge separate · pets considered", photo:"1600566753086-00f18fb6b3ea", alt:"Lekki family duplex exterior" },
  { id:10, mode:"rent", title:"2 Bed Apartment, City View", loc:"Ikoyi", type:"Apartment", price:8500000, beds:2, baths:2, sqm:150, badge:"", badgeClass:"", note:"24hr power · concierge · gym", photo:"1502672260266-1c1ef2d93688", alt:"Ikoyi apartment interior" },
  { id:11, mode:"rent", title:"5 Bed Duplex with Garden", loc:"Asokoro, Abuja", type:"Duplex", price:25000000, beds:5, baths:6, sqm:780, badge:"Exclusive", badgeClass:"badge-brass", note:"Embassy street · staff quarters · pool", photo:"1613977257363-707ba9348227", alt:"Asokoro Abuja luxury duplex" },
  { id:12, mode:"rent", title:"3 Bed Terrace, Gated Estate", loc:"Ajah", type:"Terrace", price:4500000, beds:3, baths:4, sqm:290, badge:"Good value", badgeClass:"badge-white", note:"Service charge included · playground", photo:"1570129477492-45c003edd2be", alt:"Terrace home for rent in Ajah" },
];

let mode = "buy";
const saved = new Set();
const cardsEl = $("#cards"), emptyEl = $("#emptyState"), countEl = $("#resultCount");

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 3200);
}

function priceLabel(h) {
  return h.mode === "rent"
    ? `${naira(h.price)} <small>/ year</small>`
    : naira(h.price);
}

function cardHTML(h) {
  const isSaved = saved.has(h.id);
  return `<article class="card">
    <div class="card-media">
      <img src="${img(h.photo)}" alt="${h.alt}" loading="lazy">
      ${h.badge ? `<span class="badge ${h.badgeClass}">${h.badge}</span>` : ""}
      <button type="button" class="save-heart ${isSaved ? "saved" : ""}" data-save="${h.id}" aria-label="${isSaved ? "Remove" : "Save"} ${h.title}" aria-pressed="${isSaved}">♥</button>
    </div>
    <div class="card-body">
      <p class="card-price">${priceLabel(h)}</p>
      <h3>${h.title}</h3>
      <p class="card-loc">📍 ${h.loc} · ${h.type}</p>
      <div class="card-specs"><span>🛏 ${h.beds} beds</span><span>🛁 ${h.baths} baths</span><span>▦ ${h.sqm} sqm</span></div>
      <p class="card-note">${h.note}</p>
      <div class="card-actions">
        <a class="btn btn-green" href="#viewing" data-book="${h.title}, ${h.loc}">Book viewing</a>
        <button type="button" class="btn btn-outline" data-details="${h.id}">Details</button>
      </div>
    </div></article>`;
}

function currentFilters() {
  return {
    keyword: $("#fKeyword").value.trim().toLowerCase(),
    loc: $("#fLocation").value,
    type: $("#fType").value,
    max: Number($("#fPrice").value) || Infinity,
    beds: Number($("#fBeds").value) || 0,
    sort: $("#sortBy").value,
  };
}

function render() {
  const f = currentFilters();
  let rows = HOMES.filter(h =>
    h.mode === mode &&
    (!f.loc || h.loc === f.loc) &&
    (!f.type || h.type === f.type) &&
    h.price <= f.max &&
    h.beds >= f.beds &&
    (!f.keyword || `${h.title} ${h.loc} ${h.type} ${h.note}`.toLowerCase().includes(f.keyword))
  );
  if (f.sort === "low") rows.sort((a, b) => a.price - b.price);
  if (f.sort === "high") rows.sort((a, b) => b.price - a.price);
  if (f.sort === "beds") rows.sort((a, b) => b.beds - a.beds);
  if (f.sort === "size") rows.sort((a, b) => b.sqm - a.sqm);

  cardsEl.innerHTML = rows.map(cardHTML).join("");
  emptyEl.hidden = rows.length > 0;
  countEl.textContent = `${rows.length} home${rows.length === 1 ? "" : "s"} ${mode === "buy" ? "for sale" : "to rent"}${f.loc ? " in " + f.loc : ""}`;
  $("#searchNote").textContent = mode === "buy"
    ? "Showing homes for sale across Lagos and Abuja."
    : "Showing homes to rent. Service charge status is on every card.";
}

function setMode(next, scroll = false) {
  mode = next;
  $$(".mode-tab").forEach(t => {
    const on = t.dataset.mode === next;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", on);
  });
  render();
  if (scroll) $("#listings").scrollIntoView({ behavior: "smooth" });
}

$$(".mode-tab").forEach(t => t.addEventListener("click", () => setMode(t.dataset.mode)));
$$("[data-mode-link]").forEach(a => a.addEventListener("click", () => setMode(a.dataset.modeLink)));
$("#searchForm").addEventListener("submit", e => {
  e.preventDefault();
  render();
  $("#listings").scrollIntoView({ behavior: "smooth" });
  toast(countEl.textContent + ".");
});
["fKeyword", "fLocation", "fType", "fPrice", "fBeds", "sortBy"].forEach(id =>
  $("#" + id).addEventListener("input", render));
$("#clearFilters").addEventListener("click", () => {
  ["fKeyword", "fLocation", "fType", "fPrice"].forEach(id => $("#" + id).value = "");
  $("#fBeds").value = "0"; $("#sortBy").value = "featured";
  render(); toast("Filters cleared.");
});
$$(".area").forEach(a => a.addEventListener("click", () => {
  $("#fLocation").value = a.dataset.area;
  render();
  $("#listings").scrollIntoView({ behavior: "smooth" });
  toast(`Homes in ${a.dataset.area}.`);
}));

/* saved homes + card actions (delegated, cards re-render) */
document.addEventListener("click", e => {
  const save = e.target.closest("[data-save]");
  if (save) {
    const id = Number(save.dataset.save);
    const home = HOMES.find(h => h.id === id);
    if (saved.has(id)) { saved.delete(id); toast(`Removed ${home.title} from saved homes.`); }
    else { saved.add(id); toast(`Saved ${home.title}. We will keep it in your shortlist.`); }
    $("#savedCount").textContent = saved.size;
    render();
    return;
  }
  const det = e.target.closest("[data-details]");
  if (det) {
    const h = HOMES.find(x => x.id === Number(det.dataset.details));
    toast(`${h.title}, ${h.loc}: ${h.beds} beds, ${h.baths} baths, ${h.sqm} sqm. ${h.note}.`);
    return;
  }
  const book = e.target.closest("[data-book]");
  if (book) {
    const sel = $("#vProperty");
    [...sel.options].forEach(o => { if (o.value === book.dataset.book) sel.value = o.value; });
  }
});
$("#savedBtn").addEventListener("click", () =>
  toast(saved.size ? `You have ${saved.size} saved home${saved.size === 1 ? "" : "s"}. Your agent can tour them back to back.` : "No saved homes yet. Tap the heart on any listing."));
$("#featuredSave").addEventListener("click", function () {
  this.textContent = "♥ Saved";
  toast("Saved The Palm Court Residence to your shortlist.");
});

/* featured gallery */
$$(".thumb").forEach(t => t.addEventListener("click", () => {
  $$(".thumb").forEach(x => x.classList.remove("active"));
  t.classList.add("active");
  const main = $("#featuredMain");
  main.src = t.dataset.src;
  main.alt = t.dataset.alt;
}));

/* mobile menu */
const burger = $("#burger"), mobile = $("#mobileMenu");
burger.addEventListener("click", () => {
  const open = mobile.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("a", mobile).forEach(a => a.addEventListener("click", () => mobile.classList.remove("open")));

/* animated counters */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, target = Number(el.dataset.count), t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / 1200, 1);
    el.textContent = Math.round(target * p);
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
  io.unobserve(el);
}), { threshold: .5 });
$$("[data-count]").forEach(el => io.observe(el));

/* mortgage calculator */
function calc() {
  const price = Number($("#calcPrice").value);
  const depPct = Number($("#calcDeposit").value);
  const rate = Number($("#calcRate").value) || 0;
  const years = Math.max(Number($("#calcYears").value) || 1, 1);
  const deposit = price * depPct / 100;
  const loan = price - deposit;
  const r = rate / 100 / 12, n = years * 12;
  const monthly = r > 0 ? loan * r / (1 - Math.pow(1 + r, -n)) : loan / n;
  $("#priceOut").textContent = naira(price);
  $("#depositOut").textContent = `${depPct}% · ${naira(deposit)}`;
  $("#monthlyOut").textContent = naira(monthly) + " / mo";
  $("#loanOut").textContent = `Loan ${naira(loan)} over ${years} years at ${rate}% · total repaid ${naira(monthly * n)}`;
}
["calcPrice", "calcDeposit", "calcRate", "calcYears"].forEach(id =>
  $("#" + id).addEventListener("input", calc));
calc();

/* viewing form */
const vSel = $("#vProperty");
vSel.innerHTML = `<option value="">Not sure yet, advise me</option>` +
  HOMES.map(h => `<option value="${h.title}, ${h.loc}">${h.title} — ${h.loc} (${h.mode === "rent" ? "rent" : "sale"})</option>`).join("") +
  `<option value="The Palm Court Residence, Ikoyi">The Palm Court Residence — Ikoyi (featured)</option>`;
$("#vDate").min = new Date().toISOString().slice(0, 10);

$("#viewing").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#vName").value.trim();
  const phone = $("#vPhone").value.trim();
  const date = $("#vDate").value;
  const msg = $("#viewingMsg");
  if (!name || phone.replace(/\D/g, "").length < 7 || !date) {
    msg.className = "form-msg err";
    msg.textContent = "Please add your name, a valid phone number and a preferred date.";
    return;
  }
  const home = vSel.value || "a shortlist matched to your brief";
  const when = new Date(date + "T12:00:00").toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long" });
  msg.className = "form-msg ok";
  msg.textContent = `Thank you, ${name.split(" ")[0]}. Viewing requested for ${home} on ${when} at ${$("#vTime").value}. Your agent will confirm on ${phone} shortly.`;
  toast("Viewing request sent. Check your phone for confirmation.");
  e.target.reset();
});

render();

// Views: the three pages of the finder, rendered into #view.
// Routes: #/ (all deals), #/real-deals, #/category/<name>, #/deal/<id>,
// #/how-we-verify. Everything is rendered from data.js; no network calls.
import { CATEGORIES, CHECKED_AT, DEALS, SALE_WINDOWS, STORES, discountPct, dollarsSaved, money, verdict } from "./data.js";

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function storeBadge(store) {
  return `<span class="store">${esc(store)}</span>`;
}

export function verdictBadge(deal) {
  const v = verdict(deal);
  return `<span class="verdict ${v.level}">${v.label} · ${discountPct(deal)}% off</span>`;
}

export function dealCard(deal) {
  return `<article class="card">
    <div class="card-top">${storeBadge(deal.store)}<span class="cat">${esc(deal.category)}</span></div>
    <h3><a href="#/deal/${deal.id}">${esc(deal.product)}</a></h3>
    <div class="price-row">
      <span class="sale-price">${money(deal.sale)}</span>
      <span class="was-price">${money(deal.was)}</span>
      <span class="save">Save ${money(dollarsSaved(deal))}</span>
    </div>
    <div>${verdictBadge(deal)}${deal.lowest ? ` <span class="lowest">★ Lowest price yet</span>` : ""}</div>
    <p class="note">${esc(deal.note)}</p>
    <div class="card-foot">
      <span class="checked">Checked ${esc(CHECKED_AT)}<br>Ends ${esc(deal.ends)}</span>
      <a class="shop-btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a>
    </div>
  </article>`;
}

function statsBar(deals) {
  const totalSaved = deals.reduce((n, d) => n + dollarsSaved(d), 0);
  const avg = deals.length ? Math.round(deals.reduce((n, d) => n + discountPct(d), 0) / deals.length) : 0;
  const real = deals.filter((d) => verdict(d).level === "real").length;
  return `<ul class="stats" aria-label="Finder stats">
    <li><b>${deals.length}</b><span>verified deals</span></li>
    <li><b>${real}</b><span>real deals (30%+ off)</span></li>
    <li><b>${avg}%</b><span>average discount</span></li>
    <li><b>${money(totalSaved)}</b><span>total savings</span></li>
  </ul>`;
}

function saleDates() {
  return `<ul class="sale-dates" aria-label="When each sale ends">${Object.entries(SALE_WINDOWS)
    .map(([store, when]) => `<li><b>${esc(store)}</b> · ${esc(when)}</li>`)
    .join("")}</ul>`;
}

export function listView(state) {
  const deals = applyFilters(state);
  const chips = CATEGORIES.map(
    (c) =>
      `<button class="chip" data-category="${esc(c)}" aria-pressed="${state.category === c}">${esc(c)}</button>`,
  ).join("");
  const stores = STORES.map(
    (s) => `<option value="${esc(s)}"${state.store === s ? " selected" : ""}>${esc(s) === "All" ? "All stores" : esc(s)}</option>`,
  ).join("");
  const sorts = [
    ["discount", "Biggest % off"],
    ["saved", "Biggest $ saved"],
    ["price", "Lowest price"],
  ]
    .map(([v, l]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${l}</option>`)
    .join("");
  const title = state.onlyReal ? "Real deals only — 30% off or more" : "Every verified deal";
  return `<section class="hero">
    <h1>Black Friday deals that are <span class="hl">actually deals.</span></h1>
    <p class="lede">15 deals at Amazon, Best Buy, Target and Walmart for Black Friday &amp; Cyber Monday 2026.
    Every price was checked on the store's own page on ${esc(CHECKED_AT)} — and every thin discount is
    labelled thin, not hyped.</p>
    ${statsBar(DEALS)}
    ${saleDates()}
  </section>
  <section class="controls" aria-label="Search and filter">
    <div class="controls-row">
      <label class="search"><input id="q" type="search" placeholder="Search deals — try “airpods”, “tv” or “lego”…" value="${esc(state.q)}" aria-label="Search deals"></label>
      <select id="store" aria-label="Filter by store">${stores}</select>
      <select id="sort" aria-label="Sort deals">${sorts}</select>
      <label class="toggle"><input id="only-real" type="checkbox"${state.onlyReal ? " checked" : ""}> Real deals only (30%+ off)</label>
    </div>
    <div class="chips" role="group" aria-label="Filter by category">${chips}</div>
    <p class="result-line"><b>${deals.length} deal${deals.length === 1 ? "" : "s"}</b> · ${esc(title)} · checked ${esc(CHECKED_AT)}</p>
  </section>
  <section class="grid" aria-label="Deals">
    ${deals.length ? deals.map(dealCard).join("") : `<p class="empty">No deals match that search. Try clearing the filters — or check the <a href="#/how-we-verify">verification notes</a>.</p>`}
  </section>`;
}

export function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.onlyReal && verdict(d).level !== "real") return false;
    if (q && !(d.product + " " + d.brand + " " + d.category + " " + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === "saved") list = [...list].sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  else if (state.sort === "price") list = [...list].sort((a, b) => a.sale - b.sale);
  else list = [...list].sort((a, b) => discountPct(b) - discountPct(a));
  return list;
}

export function detailView(deal) {
  const v = verdict(deal);
  return `<article class="detail">
    <a class="back" href="#/">← Back to all deals</a>
    <h1>${esc(deal.product)}</h1>
    <p>${storeBadge(deal.store)} · ${esc(deal.category)} · ${esc(deal.brand)}</p>
    <div class="price-row">
      <span class="sale-price">${money(deal.sale)}</span>
      <span class="was-price">${money(deal.was)}</span>
      <span class="save">Save ${money(dollarsSaved(deal))} (${discountPct(deal)}% off)</span>
    </div>
    <p>${verdictBadge(deal)}${deal.lowest ? ` <span class="lowest">★ Lowest price yet</span>` : ""}</p>
    <p><a class="shop-btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a></p>
    <table class="facts">
      <tr><th>Store</th><td>${esc(deal.store)} — ${esc(SALE_WINDOWS[deal.store])}</td></tr>
      <tr><th>Sale price</th><td>${money(deal.sale)}</td></tr>
      <tr><th>Regular price</th><td>${money(deal.was)} (the store's own regular / comparable value)</td></tr>
      <tr><th>You save</th><td>${money(dollarsSaved(deal))} — ${discountPct(deal)}% off</td></tr>
      <tr><th>Sale ends</th><td>${esc(deal.ends)}</td></tr>
      <tr><th>Price checked</th><td>${esc(CHECKED_AT)}</td></tr>
      <tr><th>How it was verified</th><td>${esc(deal.note)}</td></tr>
      <tr><th>Verdict</th><td><strong>${v.label}</strong> — ${v.level === "real" ? "a cut of 30% or more off the store's own regular price, verified on the store's page." : v.level === "good" ? "a solid cut of 15–29% — worth it if you wanted the item." : "under 15% off. Only worth it if you were buying it anyway — the discount alone is not a reason to buy."}</td></tr>
    </table>
    <p class="note">The link goes straight to the store's product page (or the store's search page where the store blocks direct crawling). Prices can change or sell out — confirm the price on the store's page before you buy.</p>
  </article>`;
}

export function verifyView() {
  return `<article class="verify">
    <a class="back" href="#/">← Back to all deals</a>
    <h1>How we verify each deal</h1>
    <p>Most “deal” sites copy a sale price and a crossed-out price and call it a day. A crossed-out price is
    easy to fake: inflate the “was” price and any discount looks huge. This finder checks each deal three ways,
    and labels the thin ones thin.</p>
    <h2>1. The store's own page, checked by hand</h2>
    <p>Every deal's sale price and regular price were read off the store's own product page (Best Buy, Amazon,
    Walmart) or the store's own search results (Target) on <strong>${esc(CHECKED_AT)}</strong>. Each deal card
    says exactly what was seen — for example, Best Buy's Hisense page showed $799.99 against a comparable value
    of $2,499.99, in stock, with a doorbuster badge.</p>
    <h2>2. A second source</h2>
    <p>Each price was cross-checked against at least one independent deal roundup published the same day
    (The Shortcut, TradingView, The Financial, Flash Deal Feed, or a live price-check video). A price only one
    source reported did not make the list.</p>
    <h2>3. The verdict is computed, not typed</h2>
    <p>The badge on every card is computed from the two prices — never typed in by hand, so it cannot flatter a
    thin cut:</p>
    <table class="plain">
      <tr><th>Discount</th><th>Badge</th><th>What it means</th></tr>
      <tr><td>30% or more</td><td>REAL DEAL</td><td>A genuine cut — the kind of discount Black Friday is for.</td></tr>
      <tr><td>15–29%</td><td>GOOD DEAL</td><td>Solid saving. Worth it if you wanted the item.</td></tr>
      <tr><td>Under 15%</td><td>THIN DISCOUNT</td><td>Only worth it if you were buying it anyway.</td></tr>
    </table>
    <div class="callout"><strong>The honest examples:</strong> the Nintendo Switch 2 bundle is only $50 off
    ($499 vs $549.99) and the MacBook Neo only $50 off ($649.99 vs $699.99). Both are in this finder because
    people are searching for them — but both wear the THIN DISCOUNT badge, not a “huge saving” label.</div>
    <h2>What this finder does not do</h2>
    <ul>
      <li>It never fetches prices at run time — what you see is what was verified on ${esc(CHECKED_AT)}.</li>
      <li>It never uses affiliate or redirect links — every “View at” link goes straight to the store.</li>
      <li>It never invents a “was” price. The regular price is the store's own figure.</li>
    </ul>
    <div class="callout warn"><strong>Prices move.</strong> Best Buy doorbusters end Saturday 28 Nov, Walmart's
    and Target's sales end Sunday 29 Nov, and Amazon's runs to Cyber Monday 30 Nov. A deal can sell out before
    then — confirm the price on the store's page before you buy.</div>
  </article>`;
}

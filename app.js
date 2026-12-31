let selectedCountry = "DE";
let currentListings = [];
let currentTradeName = "";

document.addEventListener("DOMContentLoaded", () => {
  const countries = window.EUROPEAN_COUNTRIES || [];
  const trades = window.TRADE_CATEGORIES || [];
  const hSel = document.getElementById("headerCountrySelect");
  const cSel = document.getElementById("heroCountrySelect");
  const tSel = document.getElementById("heroTradeSelect");

  const opts = countries.map(c => `<option value="${c.code}" ${c.code === selectedCountry ? "selected" : ""}>${c.name} (${c.currency})</option>`).join("");
  if (hSel) { hSel.innerHTML = opts; hSel.onchange = e => { selectedCountry = e.target.value; if (cSel) cSel.value = selectedCountry; }; }
  if (cSel) { cSel.innerHTML = opts; cSel.onchange = e => { selectedCountry = e.target.value; if (hSel) hSel.value = selectedCountry; }; }
  if (tSel) { tSel.innerHTML = `<option value="">All Trade Categories</option>` + trades.map((t, i) => `<option value="${i}">${t.name}</option>`).join(""); }

  const grid = document.getElementById("tradeGrid");
  if (grid) {
    grid.innerHTML = trades.map((t, i) => `
      <div class="trade-card" onclick="openTradeListings(${i})">
        <div><span class="trade-badge">${t.category}</span><h3>${t.name}</h3></div>
        <div class="trade-card-footer"><span>100+ active jobs</span><span class="trade-cta">Send Quote →</span></div>
      </div>`).join("");
  }

  const sBtn = document.getElementById("heroSearchBtn");
  if (sBtn) sBtn.onclick = () => openTradeListings(tSel && tSel.value !== "" ? parseInt(tSel.value, 10) : 0);

  document.querySelectorAll("[data-credit-line]").forEach(b => b.onclick = openCreditLineModal);
});

window.openTradeListings = function(idx) {
  const trade = (window.TRADE_CATEGORIES || [])[idx] || { name: "Trade" };
  currentTradeName = trade.name;
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || { code: "DE", name: "Germany", currency: "€", rate: 1 };
  const cities = (window.GEO_DATA[country.code] && window.GEO_DATA[country.code].cities) || [country.name + " Central", "North District"];
  currentListings = Array.from({ length: 100 }, (_, i) => ({
    id: i, clientName: window.getClientName(country.code, idx, i), municipality: cities[i % cities.length],
    country: country.code, currency: country.currency, price: 120 + ((i * 37 + idx * 50) % 880), status: i % 4 === 0 ? "Urgent" : "Open", quoted: false
  }));
  backToListings(0);
};

window.backToListings = function(page) {
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || { name: "Germany" };
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content"><button class="modal-close" onclick="closeModal()">&times;</button><h2>${currentTradeName} — ${country.name}</h2><p style="color:#5f6672;margin-bottom:12px;">Free Quotes Active during Launch · Select a job to bid</p><div class="listings-grid" id="listingsGrid"></div><div class="pagination" id="pagination"></div></div></div>`;
  renderListingsPage(page);
};

window.renderListingsPage = function(page) {
  const grid = document.getElementById("listingsGrid"), pag = document.getElementById("pagination");
  if (!grid) return;
  const totalPages = Math.ceil(currentListings.length / 12);
  grid.innerHTML = currentListings.slice(page * 12, (page + 1) * 12).map(item => `
    <div class="listing-card" style="flex-direction:column;align-items:stretch;gap:8px;">
      <div style="display:flex;justify-content:space-between;">
        <div><strong>${item.clientName}</strong><br><small>${item.municipality}</small></div>
        <div style="text-align:right;"><span class="listing-price">${window.formatPrice(item.price, item.country)}</span><small style="color:#2cb34f">${item.status}</small></div>
      </div>
      <button class="${item.quoted ? 'btn-outline' : 'btn-primary'}" style="width:100%;padding:7px;" onclick="openQuoteForm(${item.id}, ${page})">${item.quoted ? '✓ Quote Sent' : 'Submit Quote'}</button>
    </div>`).join("");
  pag.innerHTML = `<button class="btn-outline" ${page === 0 ? "disabled" : ""} onclick="renderListingsPage(${page - 1})">Prev</button><span>${page + 1}/${totalPages}</span><button class="btn-outline" ${page >= totalPages - 1 ? "disabled" : ""} onclick="renderListingsPage(${page + 1})">Next</button>`;
};

window.openQuoteForm = function(id, page) {
  const item = currentListings.find(l => l.id === id);
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Quote: ${item.clientName}</h2><form id="qForm"><div class="form-group"><label>Offer (${item.currency})</label><input type="number" required /></div><div class="form-group"><label>Days</label><input type="number" required /></div><div class="form-group"><label>Note</label><input type="text" required /></div><button type="submit" class="btn-primary" style="width:100%">Send Quote</button></form></div></div>`;
  document.getElementById("qForm").onsubmit = e => { e.preventDefault(); item.quoted = true; backToListings(page); };
};

window.openCreditLineModal = function() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>B2B Credit Line (€500)</h2><div class="plan-box">Plan A: 1 Lump Sum (€500)</div><div class="plan-box">Plan B: 4 Monthly Installments (€125/mo)</div><button class="btn-primary" style="width:100%" onclick="closeModal()">Close</button></div></div>`;
};

window.closeModal = function() { document.getElementById("modalRoot").innerHTML = ""; };

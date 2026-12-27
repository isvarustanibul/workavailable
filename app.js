let selectedCountry = "DE";
let currentListings = [];

document.addEventListener("DOMContentLoaded", () => {
  const countries = window.EUROPEAN_COUNTRIES || [];
  const trades = window.TRADE_CATEGORIES || [];
  const headerSelect = document.getElementById("headerCountrySelect");
  const heroCountry = document.getElementById("heroCountrySelect");
  const heroTrade = document.getElementById("heroTradeSelect");
  const opts = countries.map(c => `<option value="${c.code}" ${c.code === selectedCountry ? "selected" : ""}>${c.name} (${c.currency})</option>`).join("");

  if (headerSelect) {
    headerSelect.innerHTML = opts;
    headerSelect.addEventListener("change", e => { selectedCountry = e.target.value; if (heroCountry) heroCountry.value = selectedCountry; });
  }
  if (heroCountry) {
    heroCountry.innerHTML = opts;
    heroCountry.addEventListener("change", e => { selectedCountry = e.target.value; if (headerSelect) headerSelect.value = selectedCountry; });
  }
  if (heroTrade) {
    heroTrade.innerHTML = `<option value="">All Trade Categories</option>` + trades.map((t, i) => `<option value="${i}">${t.name}</option>`).join("");
  }

  const grid = document.getElementById("tradeGrid");
  if (grid) {
    grid.innerHTML = trades.map((t, i) => `<div class="trade-card" onclick="openTradeListings(${i})"><div><span class="trade-badge">${t.category}</span><h3>${t.name}</h3></div><div class="trade-card-footer"><span>100+ active jobs</span><span class="trade-cta">Get Quotes →</span></div></div>`).join("");
  }

  const searchBtn = document.getElementById("heroSearchBtn");
  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      const idx = heroTrade && heroTrade.value !== "" ? parseInt(heroTrade.value, 10) : 0;
      openTradeListings(idx);
    });
  }

  document.querySelectorAll("[data-register]").forEach(b => b.addEventListener("click", openKYCModal));
  document.querySelectorAll("[data-credit-line]").forEach(b => b.addEventListener("click", openCreditLineModal));
});

window.openTradeListings = function(tradeIndex) {
  const trades = window.TRADE_CATEGORIES || [];
  const trade = trades[tradeIndex] || trades[0];
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || window.EUROPEAN_COUNTRIES[0];
  const cities = (window.GEO_DATA[country.code] && window.GEO_DATA[country.code].cities) || [country.name + " Central", "North District", "South District"];

  currentListings = [];
  for (let i = 0; i < 100; i++) {
    currentListings.push({
      clientName: window.getClientName(country.code, tradeIndex, i),
      municipality: cities[i % cities.length],
      country: country.code,
      price: 120 + ((i * 37 + tradeIndex * 50) % 880),
      status: i % 4 === 0 ? "Urgent" : "Open for Quotes"
    });
  }

  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content"><button class="modal-close" onclick="closeModal()">&times;</button><h2>${trade.name} — ${country.name}</h2><p style="color:#5f6672;margin-bottom:12px;">100 active requests (${country.currency})</p><div class="listings-grid" id="listingsGrid"></div><div class="pagination" id="pagination"></div></div></div>`;
  renderListingsPage(0);
};

window.renderListingsPage = function(page) {
  const grid = document.getElementById("listingsGrid");
  const pag = document.getElementById("pagination");
  if (!grid) return;
  const perPage = 12;
  const totalPages = Math.ceil(currentListings.length / perPage);
  const slice = currentListings.slice(page * perPage, (page + 1) * perPage);
  grid.innerHTML = slice.map(item => `<div class="listing-card"><div><strong>${item.clientName}</strong><br><small style="color:#5f6672">${item.municipality}</small></div><div><span class="listing-price">${window.formatPrice(item.price, item.country)}</span><small style="color:#2cb34f;font-weight:600">${item.status}</small></div></div>`).join("");
  pag.innerHTML = `<button class="btn-outline" ${page === 0 ? "disabled" : ""} onclick="renderListingsPage(${page - 1})">Previous</button><span>Page ${page + 1} of ${totalPages}</span><button class="btn-outline" ${page >= totalPages - 1 ? "disabled" : ""} onclick="renderListingsPage(${page + 1})">Next</button>`;
};

window.openKYCModal = function() {
  const countries = window.EUROPEAN_COUNTRIES || [];
  const trades = window.TRADE_CATEGORIES || [];
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Pro KYC Registration</h2><p style="color:#2cb34f;font-weight:600;margin-bottom:14px;">Get €250 Free Welcome Bonus</p><form id="kycForm"><div class="form-group"><label>Full Name</label><input type="text" name="fullName" required /></div><div class="form-group"><label>Company Name</label><input type="text" required /></div><div class="form-group"><label>Country</label><select>${countries.map(c => `<option value="${c.code}">${c.name}</option>`).join("")}</select></div><div class="form-group"><label>Trade</label><select>${trades.map(t => `<option value="${t.id}">${t.name}</option>`).join("")}</select></div><button type="submit" class="btn-primary" style="width:100%">Claim €250 Bonus</button></form></div></div>`;
  document.getElementById("kycForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = e.target.fullName.value;
    document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm" style="text-align:center;"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Welcome, ${name}!</h2><p style="margin:12px 0;">€250 Welcome Bonus added to your account.</p><button class="btn-primary" onclick="closeModal()" style="width:100%">Done</button></div></div>`;
  });
};

window.openCreditLineModal = function() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>B2B Credit Line</h2><p style="margin-bottom:12px;">30-Day Grace Period (€0 due today)</p><div class="plan-box"><strong>Plan A:</strong> 1 Lump Sum after 30 days</div><div class="plan-box"><strong>Plan B:</strong> 4 Monthly Installments after 30 days</div><div id="planResult" class="schedule-box" style="display:none;"></div><div style="display:flex;gap:10px;margin-top:12px;"><button class="btn-primary" style="flex:1" onclick="previewPlan('A')">Plan A</button><button class="btn-outline" style="flex:1" onclick="previewPlan('B')">Plan B</button></div></div></div>`;
};

window.previewPlan = function(type) {
  const box = document.getElementById("planResult");
  box.style.display = "block";
  const d = new Date(); d.setDate(d.getDate() + 30);
  box.innerHTML = type === "A" ? `Single payment of €500 due on <strong>${d.toLocaleDateString()}</strong>.` : `4 monthly installments of €125 starting <strong>${d.toLocaleDateString()}</strong>.`;
};

window.closeModal = function() { document.getElementById("modalRoot").innerHTML = ""; };

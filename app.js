let selectedCountry = "DE";
let currentListings = [];
let currentTradeName = "";
let secretClicks = 0;

let ceoConfig = JSON.parse(localStorage.getItem("ceoConfig") || "null") || { constructionFee: 5, autoFee: 3, realEstateFee: 6, homeFee: 2, welcomeBonus: 250, creditLimit: 500 };
let managersList = JSON.parse(localStorage.getItem("managersList") || "null") || [{ id: 1, name: "Executive CEO", email: "ceo@workavailable.com", region: "Global", role: "Super Admin" }];
let vipMediaList = JSON.parse(localStorage.getItem("vipMediaList") || "null") || [{ id: 1, title: "VIP Contractor Promo", url: "https://workavailable.com" }];
let auditLogs = JSON.parse(localStorage.getItem("auditLogs") || "null") || [{ time: new Date().toLocaleString(), action: "Executive Vault Active" }];

function logAudit(txt) {
  auditLogs.unshift({ time: new Date().toLocaleString(), action: txt });
  localStorage.setItem("auditLogs", JSON.stringify(auditLogs.slice(0, 50)));
}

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
    grid.innerHTML = trades.map((t, i) => `<div class="trade-card" onclick="openTradeListings(${i})"><div><span class="trade-badge">${t.category}</span><h3>${t.name}</h3></div><div class="trade-card-footer"><span>100+ active jobs</span><span class="trade-cta">Send Quote →</span></div></div>`).join("");
  }

  const sBtn = document.getElementById("heroSearchBtn");
  if (sBtn) sBtn.onclick = () => openTradeListings(tSel && tSel.value !== "" ? parseInt(tSel.value, 10) : 0);

  document.querySelectorAll("[data-register]").forEach(b => b.onclick = openKYCModal);
  document.querySelectorAll("[data-credit-line]").forEach(b => b.onclick = openCreditLineModal);

  document.addEventListener("keydown", e => {
    if (e.key && e.key.toLowerCase() === "y" && e.ctrlKey && e.shiftKey) { e.preventDefault(); openVaultLogin(); }
  });

  const brand = document.querySelector(".brand");
  if (brand) {
    brand.onclick = e => {
      e.preventDefault();
      secretClicks++;
      if (secretClicks >= 3) { secretClicks = 0; openVaultLogin(); }
      setTimeout(() => { secretClicks = 0; }, 1500);
    };
  }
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
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || { name: "Germany", currency: "€" };
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content"><button class="modal-close" onclick="closeModal()">&times;</button><h2>${currentTradeName} — ${country.name}</h2><p style="color:#5f6672;margin-bottom:12px;">Lead Fee: €${ceoConfig.constructionFee} · Click Submit Quote to bid</p><div class="listings-grid" id="listingsGrid"></div><div class="pagination" id="pagination"></div></div></div>`;
  renderListingsPage(page);
};

window.renderListingsPage = function(page) {
  const grid = document.getElementById("listingsGrid");
  const pag = document.getElementById("pagination");
  if (!grid) return;
  const totalPages = Math.ceil(currentListings.length / 12);
  grid.innerHTML = currentListings.slice(page * 12, (page + 1) * 12).map(item => `<div class="listing-card" style="flex-direction:column;align-items:stretch;gap:8px;"><div style="display:flex;justify-content:space-between;"><div><strong>${item.clientName}</strong><br><small style="color:#5f6672">${item.municipality}</small></div><div style="text-align:right;"><span class="listing-price">${window.formatPrice(item.price, item.country)}</span><small style="color:#2cb34f;font-weight:600">${item.status}</small></div></div><button class="${item.quoted ? 'btn-outline' : 'btn-primary'}" style="width:100%;padding:7px;" onclick="openQuoteForm(${item.id}, ${page})">${item.quoted ? '✓ Quote Sent' : 'Submit Quote'}</button></div>`).join("");
  pag.innerHTML = `<button class="btn-outline" ${page === 0 ? "disabled" : ""} onclick="renderListingsPage(${page - 1})">Prev</button><span>Page ${page + 1} / ${totalPages}</span><button class="btn-outline" ${page >= totalPages - 1 ? "disabled" : ""} onclick="renderListingsPage(${page + 1})">Next</button>`;
};

window.openQuoteForm = function(id, page) {
  const item = currentListings.find(l => l.id === id);
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Quote for ${item.clientName}</h2><form id="qForm"><div class="form-group"><label>Offer (${item.currency})</label><input type="number" name="offer" required /></div><div class="form-group"><label>Days</label><input type="number" name="days" required /></div><div class="form-group"><label>Message</label><input type="text" name="msg" required /></div><button type="submit" class="btn-primary" style="width:100%">Send Quote</button></form></div></div>`;
  document.getElementById("qForm").onsubmit = e => { e.preventDefault(); item.quoted = true; logAudit(`Quote sent to ${item.clientName}`); backToListings(page); };
};

window.openKYCModal = function() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Pro KYC (€${ceoConfig.welcomeBonus} Bonus)</h2><form id="kForm"><div class="form-group"><label>Full Name</label><input type="text" name="n" required /></div><div class="form-group"><label>Company</label><input type="text" required /></div><button type="submit" class="btn-primary" style="width:100%">Claim €${ceoConfig.welcomeBonus}</button></form></div></div>`;
  document.getElementById("kForm").onsubmit = e => { e.preventDefault(); logAudit(`KYC Pro: ${e.target.n.value}`); closeModal(); alert("Welcome Bonus Credited!"); };
};

window.openCreditLineModal = function() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>B2B Credit (€${ceoConfig.creditLimit})</h2><p>30-Day Grace Period (€0 today)</p><div class="plan-box"><strong>Plan A:</strong> 1 Lump Sum (€${ceoConfig.creditLimit})</div><div class="plan-box"><strong>Plan B:</strong> 4 Installments (€${(ceoConfig.creditLimit/4).toFixed(2)}/mo)</div><button class="btn-primary" style="width:100%" onclick="closeModal()">Close</button></div></div>`;
};

window.openVaultLogin = function() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>🔒 Executive Vault Login</h2><p style="color:#5f6672;margin-bottom:10px;">PIN: <strong>2026</strong></p><form id="vLogin"><div class="form-group"><label>Role</label><select id="vRole"><option>CEO</option><option>Manager</option><option>Admin</option></select></div><div class="form-group"><label>PIN</label><input type="password" id="vPin" required /></div><button type="submit" class="btn-primary" style="width:100%">Unlock Panel</button></form></div></div>`;
  document.getElementById("vLogin").onsubmit = e => {
    e.preventDefault();
    if (document.getElementById("vPin").value === "2026") { const r = document.getElementById("vRole").value; logAudit(`${r} logged in`); openExecutiveVault(r); }
    else alert("Wrong PIN (Use 2026)");
  };
};

window.openExecutiveVault = function(role = "CEO") {

cd C:\canli_site

@'
let selectedCountry = "DE", currentListings = [], currentTradeName = "", secretClicks = 0;
let ceoConfig = JSON.parse(localStorage.getItem("ceoConfig") || '{"constructionFee":5,"welcomeBonus":250,"creditLimit":500}');
let managersList = JSON.parse(localStorage.getItem("managersList") || '[{"id":1,"name":"Executive CEO","role":"Super Admin"}]');
let vipMediaList = JSON.parse(localStorage.getItem("vipMediaList") || '[{"id":1,"title":"VIP Promo 2026","url":"https://workavailable.com"}]');
let auditLogs = JSON.parse(localStorage.getItem("auditLogs") || '[{"time":"System","action":"Vault Ready"}]');

function logAudit(t) { auditLogs.unshift({ time: new Date().toLocaleTimeString(), action: t }); localStorage.setItem("auditLogs", JSON.stringify(auditLogs.slice(0, 30))); }
document.addEventListener("DOMContentLoaded", () => {
  const countries = window.EUROPEAN_COUNTRIES || [], trades = window.TRADE_CATEGORIES || [];
  const hSel = document.getElementById("headerCountrySelect"), cSel = document.getElementById("heroCountrySelect"), tSel = document.getElementById("heroTradeSelect");
  const opts = countries.map(c => `<option value="${c.code}" ${c.code === selectedCountry ? "selected" : ""}>${c.name} (${c.currency})</option>`).join("");
  if (hSel) { hSel.innerHTML = opts; hSel.onchange = e => { selectedCountry = e.target.value; if (cSel) cSel.value = selectedCountry; }; }
  if (cSel) { cSel.innerHTML = opts; cSel.onchange = e => { selectedCountry = e.target.value; if (hSel) hSel.value = selectedCountry; }; }
  if (tSel) tSel.innerHTML = `<option value="">All Trade Categories</option>` + trades.map((t, i) => `<option value="${i}">${t.name}</option>`).join("");
  const grid = document.getElementById("tradeGrid");
  if (grid) grid.innerHTML = trades.map((t, i) => `<div class="trade-card" onclick="openTradeListings(${i})"><div><span class="trade-badge">${t.category}</span><h3>${t.name}</h3></div><div class="trade-card-footer"><span>100+ active jobs</span><span class="trade-cta">Send Quote →</span></div></div>`).join("");
  const sBtn = document.getElementById("heroSearchBtn");
  if (sBtn) sBtn.onclick = () => openTradeListings(tSel && tSel.value !== "" ? parseInt(tSel.value, 10) : 0);
  document.querySelectorAll("[data-register]").forEach(b => b.onclick = openKYCModal);
  document.querySelectorAll("[data-credit-line]").forEach(b => b.onclick = openCreditLineModal);
  document.addEventListener("keydown", e => { if (e.key && e.key.toLowerCase() === "y" && e.ctrlKey && e.shiftKey) { e.preventDefault(); openVaultLogin(); } });
  const brand = document.querySelector(".brand");
  if (brand) brand.onclick = e => { e.preventDefault(); secretClicks++; if (secretClicks >= 3) { secretClicks = 0; openVaultLogin(); } setTimeout(() => secretClicks = 0, 1500); };
});
window.openTradeListings = function(idx) {
  const trade = (window.TRADE_CATEGORIES || [])[idx] || { name: "Trade" }; currentTradeName = trade.name;
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || { code: "DE", name: "Germany", currency: "€", rate: 1 };
  const cities = (window.GEO_DATA[country.code] && window.GEO_DATA[country.code].cities) || [country.name + " Central", "North District"];
  currentListings = Array.from({ length: 100 }, (_, i) => ({ id: i, clientName: window.getClientName(country.code, idx, i), municipality: cities[i % cities.length], country: country.code, currency: country.currency, price: 120 + ((i * 37 + idx * 50) % 880), status: i % 4 === 0 ? "Urgent" : "Open", quoted: false }));
  backToListings(0);
};
window.backToListings = function(page) {
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || { name: "Germany" };
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content"><button class="modal-close" onclick="closeModal()">&times;</button><h2>${currentTradeName} — ${country.name}</h2><p style="color:#5f6672;margin-bottom:12px;">Lead Fee: €${ceoConfig.constructionFee}</p><div class="listings-grid" id="listingsGrid"></div><div class="pagination" id="pagination"></div></div></div>`;
  renderListingsPage(page);
};
window.renderListingsPage = function(page) {
  const grid = document.getElementById("listingsGrid"), pag = document.getElementById("pagination"); if (!grid) return;
  const totalPages = Math.ceil(currentListings.length / 12);
  grid.innerHTML = currentListings.slice(page * 12, (page + 1) * 12).map(item => `<div class="listing-card" style="flex-direction:column;align-items:stretch;gap:8px;"><div style="display:flex;justify-content:space-between;"><div><strong>${item.clientName}</strong><br><small>${item.municipality}</small></div><div style="text-align:right;"><span class="listing-price">${window.formatPrice(item.price, item.country)}</span><small style="color:#2cb34f">${item.status}</small></div></div><button class="${item.quoted ? 'btn-outline' : 'btn-primary'}" style="width:100%;padding:7px;" onclick="openQuoteForm(${item.id}, ${page})">${item.quoted ? '✓ Quote Sent' : 'Submit Quote'}</button></div>`).join("");
  pag.innerHTML = `<button class="btn-outline" ${page === 0 ? "disabled" : ""} onclick="renderListingsPage(${page - 1})">Prev</button><span>${page + 1}/${totalPages}</span><button class="btn-outline" ${page >= totalPages - 1 ? "disabled" : ""} onclick="renderListingsPage(${page + 1})">Next</button>`;
};
window.openQuoteForm = function(id, page) {
  const item = currentListings.find(l => l.id === id);
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Quote: ${item.clientName}</h2><form id="qForm"><div class="form-group"><label>Offer (${item.currency})</label><input type="number" required /></div><div class="form-group"><label>Days</label><input type="number" required /></div><div class="form-group"><label>Note</label><input type="text" required /></div><button type="submit" class="btn-primary" style="width:100%">Send Quote</button></form></div></div>`;
  document.getElementById("qForm").onsubmit = e => { e.preventDefault(); item.quoted = true; logAudit(`Quote sent to ${item.clientName}`); backToListings(page); };
};
window.openKYCModal = function() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Pro KYC (€${ceoConfig.welcomeBonus} Bonus)</h2><form id="kForm"><div class="form-group"><label>Full Name</label><input type="text" id="kn" required /></div><div class="form-group"><label>Company</label><input type="text" required /></div><button type="submit" class="btn-primary" style="width:100%">Claim €${ceoConfig.welcomeBonus}</button></form></div></div>`;
  document.getElementById("kForm").onsubmit = e => { e.preventDefault(); logAudit(`KYC: ${document.getElementById("kn").value}`); closeModal(); alert("Bonus Added!"); };
};
window.openCreditLineModal = function() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>B2B Credit (€${ceoConfig.creditLimit})</h2><div class="plan-box">Plan A: 1 Lump Sum (€${ceoConfig.creditLimit})</div><div class="plan-box">Plan B: 4 Installments (€${(ceoConfig.creditLimit/4).toFixed(2)}/mo)</div><button class="btn-primary" style="width:100%" onclick="closeModal()">Close</button></div></div>`;
};
window.openVaultLogin = function() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>🔒 Executive Vault</h2><p>PIN: <strong>2026</strong></p><form id="vL"><div class="form-group"><select id="vR"><option>CEO</option><option>Manager</option><option>Admin</option></select></div><div class="form-group"><input type="password" id="vP" placeholder="PIN" required /></div><button type="submit" class="btn-primary" style="width:100%">Unlock</button></form></div></div>`;
  document.getElementById("vL").onsubmit = e => { e.preventDefault(); if (document.getElementById("vP").value === "2026") { const r = document.getElementById("vR").value; logAudit(`${r} login`); openExecutiveVault(r); } else alert("Wrong PIN"); };
};
window.openExecutiveVault = function(role = "CEO") {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Executive Vault (${role})</h2><div style="display:flex;gap:8px;margin:12px 0;"><button class="btn-primary" onclick="switchVaultTab('ceo')">CEO Pricing</button><button class="btn-outline" onclick="switchVaultTab('managers')">Managers</button><button class="btn-outline" onclick="switchVaultTab('media')">VIP Media</button><button class="btn-outline" onclick="switchVaultTab('audit')">Logs</button></div><div id="vaultBody"></div></div></div>`;
  switchVaultTab("ceo");
};
window.switchVaultTab = function(tab) {
  const b = document.getElementById("vaultBody");
  if (tab === "ceo") { b.innerHTML = `<form id="cF"><div class="form-group"><label>Lead Fee (€)</label><input type="number" id="f1" value="${ceoConfig.constructionFee}" /></div><div class="form-group"><label>Bonus (€)</label><input type="number" id="f2" value="${ceoConfig.welcomeBonus}" /></div><div class="form-group"><label>Credit (€)</label><input type="number" id="f3" value="${ceoConfig.creditLimit}" /></div><button type="submit" class="btn-primary" style="width:100%">Save</button></form>`; document.getElementById("cF").onsubmit = e => { e.preventDefault(); ceoConfig = { constructionFee: +document.getElementById("f1").value, welcomeBonus: +document.getElementById("f2").value, creditLimit: +document.getElementById("f3").value }; localStorage.setItem("ceoConfig", JSON.stringify(ceoConfig)); logAudit("Pricing updated"); alert("Saved!"); }; }
  if (tab === "managers") { b.innerHTML = `<form id="mF" style="display:flex;gap:6px;margin-bottom:10px;"><input id="mn" placeholder="Name" required style="flex:1;padding:6px;" /><input id="mr" placeholder="Role" required style="flex:1;padding:6px;" /><button class="btn-primary">Add</button></form>` + managersList.map(m => `<div class="plan-box" style="display:flex;justify-content:space-between;"><span><b>${m.name}</b> (${m.role})</span><button onclick="managersList=managersList.filter(x=>x.id!==${m.id});localStorage.setItem('managersList',JSON.stringify(managersList));switchVaultTab('managers')">X</button></div>`).join(""); document.getElementById("mF").onsubmit = e => { e.preventDefault(); managersList.push({ id: Date.now(), name: document.getElementById("mn").value, role: document.getElementById("mr").value }); localStorage.setItem("managersList", JSON.stringify(managersList)); logAudit("Added manager"); switchVaultTab("managers"); }; }
  if (tab === "media") { b.innerHTML = `<form id="vF" style="display:flex;gap:6px;margin-bottom:10px;"><input id="vt" placeholder="Title" required style="flex:1;padding:6px;" /><input id="vu" placeholder="URL" required style="flex:1;padding:6px;" /><button class="btn-primary">Add</button></form>` + vipMediaList.map(v => `<div class="plan-box" style="display:flex;justify-content:space-between;"><span><b>${v.title}</b>: ${v.url}</span><button onclick="vipMediaList=vipMediaList.filter(x=>x.id!==${v.id});localStorage.setItem('vipMediaList',JSON.stringify(vipMediaList));switchVaultTab('media')">X</button></div>`).join(""); document.getElementById("vF").onsubmit = e => { e.preventDefault(); vipMediaList.push({ id: Date.now(), title: document.getElementById("vt").value, url: document.getElementById("vu").value }); localStorage.setItem("vipMediaList", JSON.stringify(vipMediaList)); logAudit("Added media"); switchVaultTab("media"); }; }
  if (tab === "audit") b.innerHTML = auditLogs.map(l => `<div class="plan-box" style="padding:6px;"><small style="color:#2cb34f">${l.time}</small>: ${l.action}</div>`).join("");
};
window.closeModal = function() { document.getElementById("modalRoot").innerHTML = ""; };

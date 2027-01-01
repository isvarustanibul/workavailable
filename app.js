window.openCreditLineModal = function() {
  const countries = (window.EUROPEAN_COUNTRIES || [])
    .map(c => `<option value="${c.name} (${c.code})" ${c.code === selectedCountry ? "selected" : ""}>${c.name} (${c.currency})</option>`)
    .join("") || `<option value="Germany (DE)">Germany (€)</option>`;

  document.getElementById("modalRoot").innerHTML = `
    <div class="modal-overlay" onclick="if(event.target===this) closeModal()">
      <div class="modal-content" style="max-width:680px;max-height:92vh;overflow-y:auto;">
        <button class="modal-close" onclick="closeModal()">&times;</button>
        <h2 style="margin-bottom:4px;">💳 B2B Platform Credit Line & Calculator</h2>
        <p style="color:#2cb34f;font-weight:700;font-size:0.9rem;margin-bottom:12px;">0% Interest Promotional Facility · Up to 10,000 €/$ · Exclusive for Registered Pros & Companies</p>

        <div style="background:#f7f8fa;border:1px solid #e2e5ec;border-radius:10px;padding:14px;margin-bottom:12px;">
          <h4 style="margin:0 0 8px;font-size:0.95rem;">1. Calculate Your Credit & Installment Plan</h4>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Requested Amount (€ / $)</label>
              <div style="display:flex;gap:6px;">
                <input type="number" id="appCredAmt" value="1000" min="100" max="10000" step="100" style="flex:2;padding:8px;border:1px solid #ccc;border-radius:6px;" />
                <select id="appCredCur" style="flex:1;padding:8px;border:1px solid #ccc;border-radius:6px;"><option value="€">EUR (€)</option><option value="$">USD ($)</option></select>
              </div>
            </div>
            <div>
              <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Repayment Term (Months)</label>
              <select id="appCredTerm" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;">
                <option value="auto">Automatic Tier Plan (Recommended)</option>
                <option value="1">1 Month (Single Lump-Sum)</option>
                <option value="4">4 Monthly Installments</option>
                <option value="8">8 Monthly Installments</option>
                <option value="12">12 Monthly Installments</option>
                <option value="18">18 Monthly Installments</option>
                <option value="24">24 Monthly Installments</option>
                <option value="30">30 Monthly Installments</option>
                <option value="36">36 Monthly Installments</option>
                <option value="48">48 Monthly Installments</option>
                <option value="60">60 Monthly Installments</option>
              </select>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;text-align:center;">
            <div style="background:#fff;border:1px solid #d1d5db;border-radius:8px;padding:8px;">
              <small style="color:#5f6672;display:block;">Monthly Payment</small>
              <strong id="calcMonthly" style="color:#1d4ed8;font-size:0.95rem;">4 x €250.00 / mo</strong>
            </div>
            <div style="background:#fff;border:1px solid #d1d5db;border-radius:8px;padding:8px;">
              <small style="color:#5f6672;display:block;">Grace / Deferral</small>
              <strong id="calcGrace" style="color:#2cb34f;font-size:0.9rem;">1-Month Deferred</strong>
            </div>
            <div style="background:#fff;border:1px solid #d1d5db;border-radius:8px;padding:8px;">
              <small style="color:#5f6672;display:block;">Upfront Doc Fee</small>
              <strong id="calcFee" style="color:#1c1e21;font-size:0.9rem;">2.0% (€20.00)</strong>
            </div>
          </div>
        </div>

        <div style="background:#fffbeb;border:1px solid #f59e0b;border-radius:10px;padding:10px 12px;margin-bottom:12px;font-size:0.82rem;color:#78350f;line-height:1.45;">
          <strong>📜 Mandatory Terms (Laws of England & Wales):</strong>
          <ul style="margin:4px 0 0;padding-left:18px;">
            <li><strong>Platform-Only Bidding Credit:</strong> Valid exclusively for bidding on <strong>gotajobfindyourpro.com</strong>. Zero cash disbursement and zero bank/EFT wire transfers.</li>
            <li><strong>Tiered Schedule & Upfront Fee:</strong> Up to €1,000 (4 mos, 1-mo deferred, 2% upfront fee); €1,001–€2,000 (8 mos, 1-mo deferred, 2.5% fee); €2,001–€3,000 (12 mos, 3% fee); €3,001–€4,000 (18 mos, 3.5% fee); €4,001–€5,000 (24 mos, 4% fee); €5,001–€10,000 (30 mos, 5% fee).</li>
            <li><strong>KYC Verification:</strong> Valid ID, tax/company registration, business address, and residential utility bill are required for CEO approval.</li>
          </ul>
        </div>

        <form id="creditAppForm" style="display:flex;flex-direction:column;gap:8px;">
          <h4 style="margin:0;font-size:0.95rem;">2. Applicant Verification Details (Required for CEO Approval)</h4>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <input type="text" id="appFullName" placeholder="Legal Full Name or Company Name *" required style="padding:8px;border:1px solid #ccc;border-radius:6px;" />
            <input type="email" id="appEmail" placeholder="Registered Account Email *" required style="padding:8px;border:1px solid #ccc;border-radius:6px;" />
            <input type="text" id="appTaxId" placeholder="Tax ID / VAT / Company Reg No *" required style="padding:8px;border:1px solid #ccc;border-radius:6px;" />
            <select id="appCountry" style="padding:8px;border:1px solid #ccc;border-radius:6px;">${countries}</select>
            <input type="text" id="appBizAddr" placeholder="Business Address (If Applicable)" style="padding:8px;border:1px solid #ccc;border-radius:6px;" />
            <input type="text" id="appHomeAddr" placeholder="Official Residential Home Address *" required style="padding:8px;border:1px solid #ccc;border-radius:6px;" />
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:0.78rem;">
            <div><label style="font-weight:700;">Tax Certificate</label><input type="file" id="appTaxFile" style="width:100%;" /></div>
            <div><label style="font-weight:700;">Home Utility Bill *</label><input type="file" id="appBillFile" required style="width:100%;" /></div>
            <div><label style="font-weight:700;">ID / Passport *</label><input type="file" id="appIdFile" required style="width:100%;" /></div>
          </div>
          <label style="font-size:0.82rem;display:flex;align-items:center;gap:6px;margin-top:4px;">
            <input type="checkbox" required /> I accept the Terms, Upfront Fee, and Governing Law of England & Wales.
          </label>
          <button type="submit" class="btn-primary" style="width:100%;padding:11px;font-size:0.95rem;">Submit Credit Application for CEO Approval</button>
        </form>
        <div id="creditAppResult"></div>
      </div>
    </div>`;

  const amtEl = document.getElementById("appCredAmt");
  const curEl = document.getElementById("appCredCur");
  const termEl = document.getElementById("appCredTerm");

  function getTierInfo(v) {
    if (v <= 1000) return { inst: 4, grace: "1-Month Deferred", fee: 2.0 };
    if (v <= 2000) return { inst: 8, grace: "1-Month Deferred", fee: 2.5 };
    if (v <= 3000) return { inst: 12, grace: "Immediate", fee: 3.0 };
    if (v <= 4000) return { inst: 18, grace: "Immediate", fee: 3.5 };
    if (v <= 5000) return { inst: 24, grace: "Immediate", fee: 4.0 };
    return { inst: 30, grace: "Immediate", fee: 5.0 };
  }

  function recalcApplicant() {
    const v = Math.min(10000, Math.max(100, Number(amtEl.value) || 1000));
    const cur = curEl.value;
    const info = getTierInfo(v);
    const months = termEl.value === "auto" ? info.inst : Number(termEl.value);
    const perMo = (v / months).toFixed(2);
    const feeVal = ((v * info.fee) / 100).toFixed(2);

    document.getElementById("calcMonthly").textContent = months === 1 ? `1 x ${cur}${v.toFixed(2)} (Lump-Sum)` : `${months} x ${cur}${perMo} / mo`;
    document.getElementById("calcGrace").textContent = info.grace;
    document.getElementById("calcFee").textContent = `${info.fee}% (${cur}${feeVal})`;
  }

  amtEl.oninput = recalcApplicant;
  curEl.onchange = recalcApplicant;
  termEl.onchange = recalcApplicant;

  document.getElementById("creditAppForm").onsubmit = e => {
    e.preventDefault();
    const v = Math.min(10000, Math.max(100, Number(amtEl.value) || 1000));
    const cur = curEl.value;
    const info = getTierInfo(v);
    const months = termEl.value === "auto" ? info.inst : Number(termEl.value);
    const feeVal = ((v * info.fee) / 100).toFixed(2);

    const appRecord = {
      id: "APP-" + Date.now().toString().slice(-6),
      name: document.getElementById("appFullName").value.trim(),
      email: document.getElementById("appEmail").value.trim(),
      taxId: document.getElementById("appTaxId").value.trim(),
      country: document.getElementById("appCountry").value,
      bizAddr: document.getElementById("appBizAddr").value.trim() || "Not Provided",
      homeAddr: document.getElementById("appHomeAddr").value.trim(),
      taxFile: (document.getElementById("appTaxFile").files[0] && document.getElementById("appTaxFile").files[0].name) || "None",
      billFile: (document.getElementById("appBillFile").files[0] && document.getElementById("appBillFile").files[0].name) || "Attached",
      idFile: (document.getElementById("appIdFile").files[0] && document.getElementById("appIdFile").files[0].name) || "Attached",
      amount: `${cur}${v.toFixed(2)}`,
      plan: `${months} Months (${info.grace})`,

Set-Location "$HOME\Desktop\workavailable"

@'
let selectedCountry = "DE", currentListings = [], currentTradeName = "";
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
  document.querySelectorAll("[data-credit-line]").forEach(b => b.onclick = openCreditLineModal);
});
window.openTradeListings = function(idx) {
  const trade = (window.TRADE_CATEGORIES || [])[idx] || { name: "Trade" };
  currentTradeName = trade.name;
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || { code: "DE", name: "Germany", currency: "€", rate: 1 };
  const cities = (window.GEO_DATA[country.code] && window.GEO_DATA[country.code].cities) || [country.name + " Central", "North District"];
  currentListings = Array.from({ length: 100 }, (_, i) => ({ id: i, clientName: window.getClientName(country.code, idx, i), municipality: cities[i % cities.length], country: country.code, currency: country.currency, price: 120 + ((i * 37 + idx * 50) % 880), status: i % 4 === 0 ? "Urgent" : "Open", quoted: false }));
  backToListings(0);
};
window.backToListings = function(page) {
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || { name: "Germany" };
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content"><button class="modal-close" onclick="closeModal()">&times;</button><h2>${currentTradeName} — ${country.name}</h2><p style="color:#5f6672;margin-bottom:12px;">Free Quotes Active · Select a job to bid</p><div class="listings-grid" id="listingsGrid"></div><div class="pagination" id="pagination"></div></div></div>`;
  renderListingsPage(page);
};
window.renderListingsPage = function(page) {
  const grid = document.getElementById("listingsGrid"), pag = document.getElementById("pagination");
  if (!grid) return;
  const totalPages = Math.ceil(currentListings.length / 12);
  grid.innerHTML = currentListings.slice(page * 12, (page + 1) * 12).map(item => `<div class="listing-card" style="flex-direction:column;align-items:stretch;gap:8px;"><div style="display:flex;justify-content:space-between;"><div><strong>${item.clientName}</strong><br><small>${item.municipality}</small></div><div style="text-align:right;"><span class="listing-price">${window.formatPrice(item.price, item.country)}</span><small style="color:#2cb34f">${item.status}</small></div></div><button class="${item.quoted ? 'btn-outline' : 'btn-primary'}" style="width:100%;padding:7px;" onclick="openQuoteForm(${item.id}, ${page})">${item.quoted ? '✓ Quote Sent' : 'Submit Quote'}</button></div>`).join("");
  pag.innerHTML = `<button class="btn-outline" ${page === 0 ? "disabled" : ""} onclick="renderListingsPage(${page - 1})">Prev</button><span>${page + 1}/${totalPages}</span><button class="btn-outline" ${page >= totalPages - 1 ? "disabled" : ""} onclick="renderListingsPage(${page + 1})">Next</button>`;
};
window.openQuoteForm = function(id, page) {
  const item = currentListings.find(l => l.id === id);
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Quote: ${item.clientName}</h2><form id="qForm"><div class="form-group"><label>Offer (${item.currency})</label><input type="number" required /></div><div class="form-group"><label>Days</label><input type="number" required /></div><div class="form-group"><label>Note</label><input type="text" required /></div><button type="submit" class="btn-primary" style="width:100%">Send Quote</button></form></div></div>`;
  document.getElementById("qForm").onsubmit = e => { e.preventDefault(); item.quoted = true; backToListings(page); };
};
window.openCreditLineModal = function() {
  const countries = (window.EUROPEAN_COUNTRIES || []).map(c => `<option value="${c.name} (${c.code})" ${c.code === selectedCountry ? "selected" : ""}>${c.name} (${c.currency})</option>`).join("") || `<option value="Germany (DE)">Germany (€)</option>`;
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content" style="max-width:650px;max-height:92vh;overflow-y:auto;"><button class="modal-close" onclick="closeModal()">&times;</button><h2>💳 B2B Platform Credit Line & Calculator</h2><p style="color:#2cb34f;font-weight:700;font-size:0.9rem;margin-bottom:10px;">0% Interest Promotional Facility · Up to 10,000 €/$ · Platform Bidding Only</p><div style="background:#f7f8fa;border:1px solid #ddd;border-radius:8px;padding:12px;margin-bottom:10px;"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div><label style="font-size:12px;font-weight:bold;">Credit Amount (€ / $)</label><div style="display:flex;gap:4px;"><input type="number" id="cAmt" value="1000" min="100" max="10000" style="width:70%;padding:7px;" /><select id="cCur" style="width:30%;padding:7px;"><option>€</option><option>$</option></select></div></div><div><label style="font-size:12px;font-weight:bold;">Term (Months)</label><select id="cTrm" style="width:100%;padding:7px;"><option value="auto">Auto Tier Plan</option><option value="1">1 Mo (Lump Sum)</option><option value="4">4 Months</option><option value="8">8 Months</option><option value="12">12 Months</option><option value="18">18 Months</option><option value="24">24 Months</option><option value="30">30 Months</option><option value="60">60 Months</option></select></div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px;text-align:center;font-size:13px;"><div style="background:#fff;padding:6px;border:1px solid #ddd;border-radius:6px;"><small>Monthly</small><br><b id="outMo" style="color:#1d4ed8;">4 x €250.00</b></div><div style="background:#fff;padding:6px;border:1px solid #ddd;border-radius:6px;"><small>Deferral</small><br><b id="outGr" style="color:#2cb34f;">1-Mo Deferred</b></div><div style="background:#fff;padding:6px;border:1px solid #ddd;border-radius:6px;"><small>Upfront Fee</small><br><b id="outFe">2% (€20.00)</b></div></div></div><div style="background:#fffbeb;border:1px solid #f59e0b;border-radius:8px;padding:10px;margin-bottom:10px;font-size:12px;color:#78350f;"><b>Terms (Laws of England & Wales):</b> Strictly valid for bidding on gotajobfindyourpro.com only. Zero cash or bank/EFT transfers. Upfront fee: 2% (≤1k), 2.5% (≤2k), 3% (≤3k), 3.5% (≤4k), 4% (≤5k), 5% (≤10k). Valid ID, Tax ID, Business & Home Address + Utility Bill required.</div><form id="cAppF" style="display:flex;flex-direction:column;gap:8px;"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><input id="aNm" placeholder="Legal Full Name / Company *" required style="padding:7px;" /><input id="aEm" type="email" placeholder="Registered Email *" required style="padding:7px;" /><input id="aTx" placeholder="Tax ID / VAT No *" required style="padding:7px;" /><select id="aCo" style="padding:7px;">${countries}</select><input id="aBz" placeholder="Business Address" style="padding:7px;" /><input id="aHm" placeholder="Official Home Address *" required style="padding:7px;" /></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:11px;"><div><b>Tax Cert</b><input type="file" id="fTx" /></div><div><b>Home Utility Bill *</b><input type="file" id="fBl" required /></div><div><b>ID / Passport *</b><input type="file" id="fId" required /></div></div><label style="font-size:12px;"><input type="checkbox" required /> I accept the Terms, Upfront Fee & Laws of England & Wales.</label><button type="submit" class="btn-primary" style="width:100%;padding:10px;">Submit Application for CEO Approval</button></form><div id="cRes"></div></div></div>`;
  const aEl = document.getElementById("cAmt"), cEl = document.getElementById("cCur"), tEl = document.getElementById("cTrm");
  function info(v) { return v<=1000?{i:4,g:"1-Mo Deferred",f:2}:v<=2000?{i:8,g:"1-Mo Deferred",f:2.5}:v<=3000?{i:12,g:"Immediate",f:3}:v<=4000?{i:18,g:"Immediate",f:3.5}:v<=5000?{i:24,g:"Immediate",f:4}:{i:30,g:"Immediate",f:5}; }
  function calc() { const v = Math.min(10000, Math.max(100, +aEl.value || 1000)), x = info(v), m = tEl.value === "auto" ? x.i : +tEl.value; document.getElementById("outMo").textContent = m === 1 ? `1 x ${cEl.value}${v}` : `${m} x ${cEl.value}${(v/m).toFixed(2)}`; document.getElementById("outGr").textContent = x.g; document.getElementById("outFe").textContent = `${x.f}% (${cEl.value}${(v*x.f/100).toFixed(2)})`; }
  aEl.oninput = calc; cEl.onchange = calc; tEl.onchange = calc;
  document.getElementById("cAppF").onsubmit = e => {
    e.preventDefault(); const v = +aEl.value || 1000, x = info(v), m = tEl.value === "auto" ? x.i : +tEl.value;
    const rec = { id: "APP-" + Date.now().toString().slice(-5), name: document.getElementById("aNm").value, email: document.getElementById("aEm").value, taxId: document.getElementById("aTx").value, country: document.getElementById("aCo").value, bizAddr: document.getElementById("aBz").value || "-", homeAddr: document.getElementById("aHm").value, billFile: (document.getElementById("fBl").files[0] && document.getElementById("fBl").files[0].name) || "Attached", idFile: (document.getElementById("fId").files[0] && document.getElementById("fId").files[0].name) || "Attached", amount: `${cEl.value}${v}`, plan: `${m} Months (${x.g})`, upfrontFee: `${cEl.value}${(v*x.f/100).toFixed(2)} (${x.f}%)`, date: new Date().toLocaleString() };
    const arr = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]"); arr.unshift(rec); localStorage.setItem("gjf_credit_apps", JSON.stringify(arr));
    document.getElementById("cAppF").style.display = "none";
    document.getElementById("cRes").innerHTML = `<div style="background:#eaf8ee;border:1px solid #2cb34f;padding:12px;border-radius:8px;margin-top:8px;"><b>✓ Submitted (${rec.id})!</b> Forwarded to CEO Approval Desk.</div>`;
  };
};
window.closeModal = function() { document.getElementById("modalRoot").innerHTML = ""; };

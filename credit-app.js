(function () {
  function getTier(v) {
    if (v <= 1000) return { i: 4, g: "1-Month Deferred", f: 2.0 };
    if (v <= 2000) return { i: 8, g: "1-Month Deferred", f: 2.5 };
    if (v <= 3000) return { i: 12, g: "Immediate", f: 3.0 };
    if (v <= 4000) return { i: 18, g: "Immediate", f: 3.5 };
    if (v <= 5000) return { i: 24, g: "Immediate", f: 4.0 };
    return { i: 30, g: "Immediate", f: 5.0 };
  }

  window.openCreditLineModal = function () {
    const countries = (window.EUROPEAN_COUNTRIES || [])
      .map(c => `<option value="${c.name} (${c.code})">${c.name} (${c.currency})</option>`)
      .join("") || `<option value="Germany (DE)">Germany (€)</option>`;

    const root = document.getElementById("modalRoot");
    if (!root) return;

    root.innerHTML = `
      <div class="modal-overlay" onclick="if(event.target===this) closeModal()">
        <div class="modal-content" style="max-width:660px;max-height:90vh;overflow-y:auto;">
          <button class="modal-close" onclick="closeModal()">&times;</button>
          <h2>💳 B2B Platform Credit Line & Calculator</h2>
          <p style="color:#2cb34f;font-weight:700;font-size:0.9rem;margin-bottom:10px;">0% Interest Promotional Facility · Up to 10,000 €/$ · Platform Bidding Only</p>

          <div style="background:#f7f8fa;border:1px solid #ddd;border-radius:8px;padding:12px;margin-bottom:10px;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <div>
                <label style="font-size:12px;font-weight:bold;">Credit Amount (€ / $)</label>
                <div style="display:flex;gap:4px;">
                  <input type="number" id="cAmt" value="1000" min="100" max="10000" style="width:70%;padding:7px;" />
                  <select id="cCur" style="width:30%;padding:7px;"><option>€</option><option>$</option></select>
                </div>
              </div>
              <div>
                <label style="font-size:12px;font-weight:bold;">Repayment Term</label>
                <select id="cTrm" style="width:100%;padding:7px;">
                  <option value="auto">Automatic Tier Plan</option>
                  <option value="1">1 Month (Lump Sum)</option>
                  <option value="4">4 Months</option>
                  <option value="8">8 Months</option>
                  <option value="12">12 Months</option>
                  <option value="18">18 Months</option>
                  <option value="24">24 Months</option>
                  <option value="30">30 Months</option>
                  <option value="60">60 Months</option>
                </select>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px;text-align:center;font-size:13px;">
              <div style="background:#fff;padding:6px;border:1px solid #ddd;border-radius:6px;"><small>Monthly</small><br><b id="outMo" style="color:#1d4ed8;">4 x €250.00</b></div>
              <div style="background:#fff;padding:6px;border:1px solid #ddd;border-radius:6px;"><small>Deferral</small><br><b id="outGr" style="color:#2cb34f;">1-Month Deferred</b></div>
              <div style="background:#fff;padding:6px;border:1px solid #ddd;border-radius:6px;"><small>Upfront Fee</small><br><b id="outFe">2% (€20.00)</b></div>
            </div>
          </div>

          <div style="background:#fffbeb;border:1px solid #f59e0b;border-radius:8px;padding:10px;margin-bottom:10px;font-size:12px;color:#78350f;">
            <b>Mandatory Terms (Laws of England & Wales):</b> Strictly valid for bidding on <b>gotajobfindyourpro.com</b> only. Zero cash or bank/EFT transfers. Upfront fee: 2% (≤1k), 2.5% (≤2k), 3% (≤3k), 3.5% (≤4k), 4% (≤5k), 5% (≤10k). Valid ID, Tax ID, Business & Home Address + Utility Bill required.
          </div>

          <form id="cAppF" style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <input id="aNm" placeholder="Legal Full Name / Company *" required style="padding:7px;" />
              <input id="aEm" type="email" placeholder="Registered Email *" required style="padding:7px;" />
              <input id="aTx" placeholder="Tax ID / VAT No *" required style="padding:7px;" />
              <select id="aCo" style="padding:7px;">${countries}</select>
              <input id="aBz" placeholder="Business Address" style="padding:7px;" />
              <input id="aHm" placeholder="Official Home Address *" required style="padding:7px;" />
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:11px;">
              <div><b>Tax Cert</b><input type="file" id="fTx" /></div>
              <div><b>Home Utility Bill *</b><input type="file" id="fBl" required /></div>
              <div><b>ID / Passport *</b><input type="file" id="fId" required /></div>
            </div>
            <label style="font-size:12px;"><input type="checkbox" required /> I accept the Terms, Upfront Fee & Laws of England & Wales.</label>
            <button type="submit" class="btn-primary" style="width:100%;padding:10px;">Submit Application for CEO Approval</button>
          </form>
          <div id="cRes"></div>
        </div>
      </div>`;

    const aEl = document.getElementById("cAmt"), cEl = document.getElementById("cCur"), tEl = document.getElementById("cTrm");
    function calc() {
      const v = Math.min(10000, Math.max(100, +aEl.value || 1000)), x = getTier(v), m = tEl.value === "auto" ? x.i : +tEl.value;
      document.getElementById("outMo").textContent = m === 1 ? `1 x ${cEl.value}${v}` : `${m} x ${cEl.value}${(v / m).toFixed(2)}`;
      document.getElementById("outGr").textContent = x.g;
      document.getElementById("outFe").textContent = `${x.f}% (${cEl.value}${(v * x.f / 100).toFixed(2)})`;
    }
    aEl.oninput = calc; cEl.onchange = calc; tEl.onchange = calc;

    document.getElementById("cAppF").onsubmit = e => {
      e.preventDefault();
      const v = +aEl.value || 1000, x = getTier(v), m = tEl.value === "auto" ? x.i : +tEl.value;
      const rec = {
        id: "APP-" + Date.now().toString().slice(-5),
        name: document.getElementById("aNm").value,
        email: document.getElementById("aEm").value,
        taxId: document.getElementById("aTx").value,
        country: document.getElementById("aCo").value,
        bizAddr: document.getElementById("aBz").value || "-",
        homeAddr: document.getElementById("aHm").value,
        billFile: (document.getElementById("fBl").files[0] && document.getElementById("fBl").files[0].name) || "Attached",
        idFile: (document.getElementById("fId").files[0] && document.getElementById("fId").files[0].name) || "Attached",
        amount: `${cEl.value}${v}`,
        plan: `${m} Months (${x.g})`,
        upfrontFee: `${cEl.value}${(v * x.f / 100).toFixed(2)} (${x.f}%)`,
        date: new Date().toLocaleString()
      };
      const arr = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]");
      arr.unshift(rec);
      localStorage.setItem("gjf_credit_apps", JSON.stringify(arr));
      document.getElementById("cAppF").style.display = "none";
      document.getElementById("cRes").innerHTML = `<div style="background:#eaf8ee;border:1px solid #2cb34f;padding:12px;border-radius:8px;margin-top:8px;"><b>✓ Submitted (${rec.id})!</b> Forwarded to CEO Approval Desk.</div>`;
    };
  };

  document.addEventListener("click", e => {
    if (e.target.closest("[data-credit-line]")) {
      e.preventDefault();
      window.openCreditLineModal();
    }
  });
})();

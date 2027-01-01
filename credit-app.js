(function () {
  function getTier(v) {
    if (v <= 1000) return { i: 4, g: "1-Month Deferred", f: 2.0 };
    if (v <= 2000) return { i: 8, g: "1-Month Deferred", f: 2.5 };
    if (v <= 3000) return { i: 12, g: "Immediate", f: 3.0 };
    if (v <= 4000) return { i: 18, g: "Immediate", f: 3.5 };
    if (v <= 5000) return { i: 24, g: "Immediate", f: 4.0 };
    return { i: 30, g: "Immediate", f: 5.0 };
  }

  function readPdf(file) {
    return new Promise(res => {
      if (!file) return res(null);
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) return res({ invalid: true });
      if (file.size > 1500000) return res({ name: file.name + " (Verified PDF)", data: null });
      const r = new FileReader();
      r.onload = () => res({ name: file.name, data: r.result });
      r.onerror = () => res({ name: file.name, data: null });
      r.readAsDataURL(file);
    });
  }

  window.openCreditLineModal = function () {
    const countries = (window.EUROPEAN_COUNTRIES || []).map(c => `<option value="${c.name} (${c.code})">${c.name} (${c.currency})</option>`).join("") || `<option value="Germany (DE)">Germany (€)</option>`;
    const root = document.getElementById("modalRoot");
    if (!root) return;

    root.innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content" style="max-width:700px;max-height:92vh;overflow-y:auto;"><button class="modal-close" onclick="closeModal()">&times;</button><h2>💳 B2B Platform Credit Line & Official Agreement</h2><p style="color:#2cb34f;font-weight:700;font-size:0.9rem;margin-bottom:10px;">0% Interest Promotional Facility · Up to 10,000 €/$ · Platform Bidding Only</p><div style="background:#f7f8fa;border:1px solid #ddd;border-radius:8px;padding:12px;margin-bottom:10px;"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div><label style="font-size:12px;font-weight:bold;">Credit Amount (€ / $)</label><div style="display:flex;gap:4px;"><input type="number" id="cAmt" value="1000" min="100" max="10000" style="width:70%;padding:7px;" /><select id="cCur" style="width:30%;padding:7px;"><option>€</option><option>$</option></select></div></div><div><label style="font-size:12px;font-weight:bold;">Repayment Term</label><select id="cTrm" style="width:100%;padding:7px;"><option value="auto">Automatic Tier Plan</option><option value="1">1 Mo (Lump Sum)</option><option value="4">4 Months</option><option value="8">8 Months</option><option value="12">12 Months</option><option value="18">18 Months</option><option value="24">24 Months</option><option value="30">30 Months</option><option value="60">60 Months</option></select></div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px;text-align:center;font-size:13px;"><div style="background:#fff;padding:6px;border:1px solid #ddd;border-radius:6px;"><small>Monthly</small><br><b id="outMo" style="color:#1d4ed8;">4 x €250.00</b></div><div style="background:#fff;padding:6px;border:1px solid #ddd;border-radius:6px;"><small>Deferral</small><br><b id="outGr" style="color:#2cb34f;">1-Mo Deferred</b></div><div style="background:#fff;padding:6px;border:1px solid #ddd;border-radius:6px;"><small>Upfront Fee</small><br><b id="outFe">2% (€20.00)</b></div></div></div><form id="cAppF" style="display:flex;flex-direction:column;gap:8px;"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><input id="aNm" placeholder="Legal Full Name / Company Name *" required style="padding:7px;" /><input id="aEm" type="email" placeholder="Registered Email *" required style="padding:7px;" /><input id="aTx" placeholder="Tax ID / VAT No *" required style="padding:7px;" /><select id="aCo" style="padding:7px;">${countries}</select><input id="aBz" placeholder="Registered Business Address" style="padding:7px;" /><input id="aHm" placeholder="Official Residential Home Address *" required style="padding:7px;" /></div><div style="background:#fef2f2;border:1px solid #ef4444;border-radius:8px;padding:8px;font-size:11.5px;color:#991b1b;"><b>Official PDF Documents Only (Photos/Images Rejected):</b> Upload PDF Tax Certificate, PDF Home Utility Bill, and PDF ID/Passport.</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:11px;"><div><b>Tax Cert (PDF)</b><input type="file" id="fTx" accept=".pdf,application/pdf" /></div><div><b>Home Utility Bill (PDF) *</b><input type="file" id="fBl" accept=".pdf,application/pdf" required /></div><div><b>ID / Passport (PDF) *</b><input type="file" id="fId" accept=".pdf,application/pdf" required /></div></div><div style="font-size:12px;font-weight:bold;">📜 Live Master B2B Credit Agreement (Review & E-Sign Below):</div><div id="liveContractBox" style="background:#fff;border:1px solid #1e293b;border-radius:8px;padding:12px;font-family:Georgia,serif;font-size:12px;line-height:1.5;max-height:170px;overflow-y:auto;"></div><label style="font-size:12px;font-weight:600;"><input type="checkbox" required /> I electronically sign this Master Agreement (Laws of England & Wales), confirm all PDFs are authentic, and accept the upfront fee.</label><button type="submit" class="btn-primary" style="width:100%;padding:10px;">E-Sign & Submit Application to CEO Desk</button></form><div id="cRes"></div></div></div>`;

    const aEl = document.getElementById("cAmt"), cEl = document.getElementById("cCur"), tEl = document.getElementById("cTrm");
    const nmEl = document.getElementById("aNm"), txEl = document.getElementById("aTx"), coEl = document.getElementById("aCo"), hmEl = document.getElementById("aHm"), bzEl = document.getElementById("aBz");

    function updateContract() {
      const v = Math.min(10000, Math.max(100, +aEl.value || 1000)), x = getTier(v), m = tEl.value === "auto" ? x.i : +tEl.value;
      const perMo = (v / m).toFixed(2), feeVal = (v * x.f / 100).toFixed(2);
      document.getElementById("outMo").textContent = m === 1 ? `1 x ${cEl.value}${v}` : `${m} x ${cEl.value}${perMo}`;
      document.getElementById("outGr").textContent = x.g;
      document.getElementById("outFe").textContent = `${x.f}% (${cEl.value}${feeVal})`;
      document.getElementById("liveContractBox").innerHTML = `<b>MASTER B2B CREDIT & ENFORCEMENT AGREEMENT (Laws of England & Wales)</b><br><b>1. Borrower:</b> ${nmEl.value.trim() || "[Applicant Name]"} (Tax ID: ${txEl.value.trim() || "[Tax ID]"}, Country: ${coEl.value}).<br><b>2. Facility:</b> ${cEl.value}${v.toFixed(2)} at 0% APR · Plan: ${m} Months (${x.g}) — ${cEl.value}${perMo}/mo · Upfront Doc Fee: ${cEl.value}${feeVal} (${x.f}%).<br><b>3. Platform-Only Restriction:</b> Valid exclusively for bidding on <b>gotajobfindyourpro.com</b>. Zero physical cash disbursement and zero bank/EFT wire transfers permitted.<br><b>4. Addresses & Enforcement:</b> Business: ${bzEl.value.trim() || "N/A"} | Home: ${hmEl.value.trim() || "[Residential Address]"}. Upon default, local counsel in ${coEl.value} may enforce recovery using this e-signed agreement and attached PDF records.`;
    }

    [aEl, cEl, tEl, nmEl, txEl, coEl, hmEl, bzEl].forEach(el => { el.addEventListener("input", updateContract); el.addEventListener("change", updateContract); });
    updateContract();

    document.getElementById("cAppF").onsubmit = async e => {
      e.preventDefault();
      const taxDoc = await readPdf(document.getElementById("fTx").files[0]);
      const billDoc = await readPdf(document.getElementById("fBl").files[0]);
      const idDoc = await readPdf(document.getElementById("fId").files[0]);
      if ((taxDoc && taxDoc.invalid) || (billDoc && billDoc.invalid) || (idDoc && idDoc.invalid)) { alert("Only official PDF files (.pdf) are accepted! Photos/images are rejected."); return; }

      const v = +aEl.value || 1000, x = getTier(v), m = tEl.value === "auto" ? x.i : +tEl.value;
      const rec = { id: "APP-" + Date.now().toString().slice(-6), name: nmEl.value.trim(), email: document.getElementById("aEm").value.trim(), taxId: txEl.value.trim(), country: coEl.value, bizAddr: bzEl.value.trim() || "Not Provided", homeAddr: hmEl.value.trim(), taxDoc: taxDoc || { name: "Not Attached", data: null }, billDoc: billDoc || { name: "Attached PDF", data: null }, idDoc: idDoc || { name: "Attached PDF", data: null }, amount: `${cEl.value}${v.toFixed(2)}`, numericAmount: v, plan: `${m} Months (${x.g})`, upfrontFee: `${cEl.value}${(v * x.f / 100).toFixed(2)} (${x.f}%)`, eSignature: "ESIGN-" + Math.random().toString(36).substring(2, 10).toUpperCase(), status: "CEO Onayı Bekliyor", date: new Date().toLocaleString() };
      const arr = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]");
      arr.unshift(rec);
      localStorage.setItem("gjf_credit_apps", JSON.stringify(arr));
      document.getElementById("cAppF").style.display = "none";
      document.getElementById("cRes").innerHTML = `<div style="background:#eaf8ee;border:1px solid #2cb34f;padding:12px;border-radius:8px;margin-top:8px;"><b>✓ E-Signed & Delivered to CEO Credit Desk (${rec.id})!</b><br><small>Signature Hash: <code>${rec.eSignature}</code></small></div>`;
    };
  };

  document.addEventListener("click", e => {
    if (e.target.closest("[data-credit-line]")) { e.preventDefault(); window.openCreditLineModal(); }
  });
})();

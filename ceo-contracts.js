(function () {
  "use strict";

  function getTier(a) {
    if (a <= 1000) return { i: 4, g: 1, f: 2.0 };
    if (a <= 2000) return { i: 8, g: 1, f: 2.5 };
    if (a <= 3000) return { i: 12, g: 0, f: 3.0 };
    if (a <= 4000) return { i: 18, g: 0, f: 3.5 };
    if (a <= 5000) return { i: 24, g: 0, f: 4.0 };
    return { i: 30, g: 0, f: 5.0 };
  }

  function buildContractHtml(d) {
    return `
      <div id="printableContractDoc" style="background:#fff;border:1px solid #1e293b;padding:16px;border-radius:8px;font-family:Georgia,serif;font-size:12.5px;line-height:1.55;color:#0f172a;max-height:330px;overflow-y:auto;">
        <div style="text-align:center;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:10px;">
          <b style="font-size:14.5px;">MASTER B2B PLATFORM CREDIT & LEGAL ENFORCEMENT AGREEMENT</b><br>
          <small>Ref: <b>${d.no}</b> | Date: <b>${d.date}</b> | Governing Law: <b>Laws of England and Wales</b></small>
        </div>
        <p><b>1. PARTIES & VERIFIED IDENTITY:</b> GotAJob FindYourPro Ltd (Laws of England & Wales) & Borrower: <b>${d.cl}</b> (Tax/Reg No: <b>${d.taxNo}</b>, Country: <b>${d.co}</b>).</p>
        <p><b>2. FACILITY & ZERO-INTEREST POLICY:</b> Credit Limit: <b>${d.am}</b> at <b>0.00% APR</b>. Repayment Plan: <b>${d.pl}</b>.</p>
        <p><b>3. UPFRONT ARRANGEMENT & E-DOC FEE (${d.feeRate}%):</b> Non-refundable upfront fee of <b>${d.fe}</b> payable via <b>${d.bk}</b> prior to credit activation.</p>
        <p><b>4. STRICT PLATFORM-ONLY RESTRICTION:</b> Valid exclusively for submitting job bids on <b>gotajobfindyourpro.com</b>. Zero physical cash disbursement and zero bank/EFT wire transfers permitted.</p>
        <p><b>5. VERIFIED SERVICE ADDRESSES & KYC FILES:</b> Business Address: <b>${d.bizAddr}</b> | Official Residential Address: <b>${d.homeAddr}</b>. Attached PDFs: Tax Cert (${d.taxDoc}) · Utility Bill (${d.billDoc}) · ID/Passport (${d.idDoc}).</p>
        <p><b>6. DEFAULT & LOCAL ATTORNEY ENFORCEMENT:</b> Upon payment default, GotAJob FindYourPro Ltd and appointed attorneys in <b>${d.co}</b> are authorized to initiate court proceedings and debt recovery using this electronically signed Agreement and attached PDF evidence. All legal costs are borne by Borrower.</p>
        <div style="margin-top:10px;padding-top:8px;border-top:1px solid #94a3b8;display:flex;justify-content:space-between;font-size:11.5px;">
          <div><b>LENDER: GotAJob FindYourPro Ltd</b><br>Final Authorization: <b>CEO</b></div>
          <div style="text-align:right;"><b>BORROWER: ${d.cl}</b><br>Tax ID: ${d.taxNo} · E-Signed</div>
        </div>
      </div>`;
  }
  window.renderCEOContracts = function (target) {
    if (!target) return;
    const opts = (window.EUROPEAN_COUNTRIES || []).map(x => `<option value="${x.name} (${x.code})">${x.name} (${x.currency})</option>`).join("") || "<option>Germany (DE)</option>";
    const savedList = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
    let draft = null;

    target.innerHTML = `
      <h2>📄 Elektronik Sözleşmeler & Avukat İcra Delil Dosyası</h2>
      <p style="font-size:12.5px;color:#555;margin-bottom:8px;">Yetkili Hukuk: <b>Laws of England & Wales</b> · Peşin Masraf: <b>%2–%5</b></p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;background:#f7f8fa;padding:11px;border-radius:8px;border:1px solid #ddd;margin-bottom:8px;font-size:12px;">
        <div><label style="font-weight:bold;">Gerçek Kişi Ad Soyad / Firma Ünvanı *</label><input id="cCl" placeholder="Örn: Hans Müller / Müller Bau GmbH" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Vergi Numarası / Sicil No *</label><input id="cTaxNo" placeholder="Örn: DE123456789" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">İş Yeri Adresi</label><input id="cBizAddr" placeholder="İş Yeri Adresi" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Resmi Ev / İkametgâh Adresi *</label><input id="cHomeAddr" placeholder="Resmi Ev Adresi" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Kredi Verilen Ülke</label><select id="cCo" style="width:100%;padding:6px;">${opts}</select></div>
        <div><label style="font-weight:bold;">Kredi Tutarı & Birim</label><div style="display:flex;gap:4px;"><input id="cAm" type="number" value="1000" style="width:70%;padding:6px;" /><select id="cCu" style="width:30%;padding:6px;"><option>€</option><option>$</option></select></div></div>
        <div><label style="font-weight:bold;">Peşin Dosya & Evrak Masrafı</label><input id="cFe" value="%2 — €20.00 (Peşin Masraf)" readonly style="width:100%;padding:6px;background:#eaf8ee;font-weight:bold;" /></div>
        <div><label style="font-weight:bold;">Ödeme Tipi & Taksit (1–60 Ay)</label><div style="display:flex;gap:4px;"><select id="cPt" style="width:65%;padding:6px;"><option value="inst">Taksitli</option><option value="cash">Taksitsiz</option></select><input id="cIn" type="number" value="4" min="1" max="60" style="width:35%;padding:6px;" /></div></div>
        <div><label style="font-weight:bold;">Aylık Ödenecek Taksit</label><input id="cMo" value="4 x €250.00 / Ay" readonly style="width:100%;padding:6px;background:#eef6ff;border:1px solid #2563eb;font-weight:bold;color:#1d4ed8;" /></div>
        <div><label style="font-weight:bold;">Peşin Tahsilat Kanalı</label><select id="cBk" style="width:100%;padding:6px;"><option>UK Corporate Bank — Faster Payments / SEPA / SWIFT</option><option>Pending UK Company & Bank Account</option></select></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" id="bGen" class="btn-outline">Sözleşme Oluştur</button>
        <button type="button" id="bApp" class="btn-primary">Elektronik İmzaya Gönder & Arşivle</button>
        <button type="button" id="bPrt" class="btn-outline" style="display:none;">🖨️ Sözleşmeyi Yazdır / PDF</button>
      </div>
      <div id="cPrv" style="margin-bottom:10px;"></div>
      <div style="border-top:1px solid #ddd;padding-top:8px;">
        <b>📁 Onaylanan ve İmzalanan Sözleşmeler Arşivi (${savedList.length})</b>
        <div id="cArc" style="max-height:140px;overflow-y:auto;margin-top:6px;">
          ${savedList.length ? savedList.map(x => `<div style="background:#f7f8fa;border:1px solid #ddd;padding:7px;margin-bottom:5px;border-radius:6px;font-size:12px;"><b>${x.no}</b> — ${x.cl} (${x.co}) | Kredi: <b>${x.am}</b> | ${x.pl} <span style="color:#2cb34f;font-weight:bold;">[${x.hs}]</span></div>`).join("") : "<small style='color:#666;'>Henüz imzalanmış sözleşme yok.</small>"}
        </div>
      </div>`;

    const am = target.querySelector("#cAm"), cu = target.querySelector("#cCu"), fe = target.querySelector("#cFe"), pt = target.querySelector("#cPt"), ins = target.querySelector("#cIn"), mo = target.querySelector("#cMo"), bk = target.querySelector("#cBk"), co = target.querySelector("#cCo");

    function updateAll() {
      const v = +am.value || 1000, t = getTier(v), cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || t.i)) : 1;
      fe.value = `%${t.f} — ${cu.value}${(v * t.f / 100).toFixed(2)} (Peşin)`;
      mo.value = pt.value === "inst" ? `${cnt} x ${cu.value}${(v / cnt).toFixed(2)} / Ay` : `Tek Ödeme: ${cu.value}${v.toFixed(2)}`;
    }
    am.oninput = () => { const t = getTier(+am.value || 1000); if (pt.value === "inst") ins.value = t.i; updateAll(); };
    cu.onchange = updateAll; ins.oninput = updateAll;
    pt.onchange = () => { ins.disabled = pt.value !== "inst"; if (pt.value !== "inst") ins.value = 1; updateAll(); };

    function makeDraft() {
      const v = +am.value || 1000, t = getTier(v), cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || t.i)) : 1;
      draft = {
        no: "GJF-UK-" + Date.now().toString().slice(-6),
        cl: target.querySelector("#cCl").value.trim() || "Doğrulanmış Üye",
        taxNo: target.querySelector("#cTaxNo").value.trim() || "-",
        bizAddr: target.querySelector("#cBizAddr").value.trim() || "-",
        homeAddr: target.querySelector("#cHomeAddr").value.trim() || "-",
        taxDoc: "PDF Doğrulandı", billDoc: "PDF Doğrulandı", idDoc: "PDF Doğrulandı",
        co: co.value, am: `${cu.value}${v.toFixed(2)}`,
        fe: `${cu.value}${(v * t.f / 100).toFixed(2)} (${t.f}%)`, feeRate: t.f,
        pl: pt.value === "inst" ? `${cnt}x ${cu.value}${(v / cnt).toFixed(2)}/mo` : `1x ${cu.value}${v.toFixed(2)}`,
        bk: bk.value, date: new Date().toLocaleDateString("en-GB")
      };
      target.querySelector("#cPrv").innerHTML = buildContractHtml(draft);
      target.querySelector("#bPrt").style.display = "inline-block";
    }

    target.querySelector("#bGen").onclick = makeDraft;

    target.querySelector("#bApp").onclick = () => {
      if (!draft) makeDraft();
      draft.hs = "E-İMZA-" + Math.random().toString(36).slice(2, 9).toUpperCase();
      const arr = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
      arr.unshift(draft);
      localStorage.setItem("gjf_signed_contracts", JSON.stringify(arr));
      alert("Sözleşme elektronik imzaya gönderildi ve arşive kaydedildi! (" + draft.no + ")");
      window.renderCEOContracts(target);
    };

    target.querySelector("#bPrt").onclick = () => {
      const el = target.querySelector("#printableContractDoc");
      if (!el) return;
      const w = window.open("", "_blank");
      w.document.write(`<html><body style="padding:25px;">${el.outerHTML}</body></html>`);
      w.document.close(); w.print();
    };
  };

  document.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.textContent.trim() === "Elektronik Sözleşmeler") {
      e.stopImmediatePropagation();
      const modal = btn.closest(".modal-content") || document.body;
      const target = modal.querySelector("div[style*='border:1px solid #ddd']") || modal.querySelector("div[style*='border']");
      setTimeout(() => window.renderCEOContracts(target), 20);
    }
  }, true);
})();

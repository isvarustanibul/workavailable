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

  const headersByLang = {
    FR: { lang: "Français", title: "CONTRAT-CADRE DE CRÉDIT COMMERCIAL B2B, DE SÉCURITÉ ET D'EXÉCUTION LÉGALE (ÉDITION 2027)", law: "Droit applicable : Lois d'Angleterre et du Pays de Galles (2027)" },
    DE: { lang: "Deutsch", title: "B2B-PLATTFORM-KREDIT-, SICHERHEITS- UND VOLLSTRECKUNGSRAHMENVERTRAG (EDITION 2027)", law: "Anwendbares Recht: Recht von England und Wales (2027)" },
    IT: { lang: "Italiano", title: "CONTRATTO QUADRO DI CREDITO COMMERCIALE B2B, GARANZIA ED ESECUZIONE LEGALE (EDIZIONE 2027)", law: "Legge applicabile: Leggi di Inghilterra e Galles (2027)" },
    ES: { lang: "Español", title: "CONTRATO MARCO DE CRÉDITO COMERCIAL B2B, GARANTÍA Y EJECUCIÓN LEGAL (EDICIÓN 2027)", law: "Ley aplicable: Leyes de Inglaterra y Gales (2027)" },
    NL: { lang: "Nederlands", title: "B2B-PLATFORM KREDIET-, ZEKERHEIDS- EN RECHTSHANDHAVINGSOVEREENKOMST (EDITIE 2027)", law: "Toepasselijk recht: Recht van Engeland en Wales (2027)" },
    EN: { lang: "English", title: "MASTER B2B COMMERCIAL PLATFORM CREDIT, SECURITY & LEGAL ENFORCEMENT AGREEMENT (2027 EDITION)", law: "Governing Law: Laws of England and Wales (2027)" }
  };

  function buildContractHtml(d) {
    const code = ((d.co.match(/\(([A-Z]{2})\)/) || [])[1] || "GB").toUpperCase();
    const map = { AT: "DE", CH: "DE", LU: "FR", MC: "FR", BE: "NL" };
    const H = headersByLang[code] || headersByLang[map[code]] || headersByLang.EN;

    return `
      <div id="printableContractDoc" style="background:#ffffff;border:1px solid #1e293b;padding:20px;border-radius:8px;font-family:'Times New Roman',Georgia,serif;font-size:12.5px;line-height:1.6;color:#0f172a;max-height:360px;overflow-y:auto;">
        <div style="text-align:center;border-bottom:2px solid #0f172a;padding-bottom:10px;margin-bottom:12px;">
          <div style="font-size:15px;font-weight:bold;">${H.title}</div>
          <div style="font-size:11.5px;color:#475569;">Ref: <b>${d.no}</b> | Date: <b>${d.date}</b> | Language: <b>${H.lang}</b> | ${H.law}</div>
        </div>

        <p><b>ARTICLE 1 — PARTIES AND CORPORATE CAPACITY:</b> This Master B2B Commercial Credit Agreement ("Agreement") is executed by and between <b>GotAJob FindYourPro Ltd</b>, incorporated and operating under the Laws of England and Wales ("Lender" / "Platform"), and <b>${d.cl}</b>, a commercial trade/service enterprise registered under Tax/Registration No. <b>${d.taxNo}</b> within the jurisdiction of <b>${d.co}</b> ("Borrower").</p>

        <p><b>ARTICLE 2 — B2B COMMERCIAL TRADE EXEMPTION (UK CONSUMER CREDIT ACT EXEMPTION):</b> The Borrower expressly confirms and warrants that it enters into this Agreement wholly for business, trade, or professional purposes. Accordingly, this facility constitutes a pure Business-to-Business (B2B) commercial trade credit arrangement and is exempt from consumer credit regulations under the Laws of England and Wales (2027).</p>

        <p><b>ARTICLE 3 — PURPOSE OF FACILITY & GLOBAL ONBOARDING:</b> The credit balance granted hereunder is strictly allocated to assist verified service providers in submitting commercial quotes and securing client contracts exclusively on <b>gotajobfindyourpro.com</b> across global markets.</p>

        <p><b>ARTICLE 4 — STRICT PLATFORM-ONLY RESTRICTION (NO CASH / NO WIRE / NO E-MONEY):</b> The granted facility limit of <b>${d.am}</b> represents non-transferable internal bidding credits only and does not constitute a bank deposit or electronic money. Under no circumstances whatsoever shall any physical cash be disbursed in person, nor shall any funds be transferred via bank wire, SEPA, SWIFT, EFT, or external payment rail to the Borrower or any third party.</p>

        <p><b>ARTICLE 5 — PROMOTIONAL ZERO-INTEREST POLICY (0.00% APR):</b> Pursuant to the Platform's 2027 global expansion program, the utilized credit principal shall bear <b>0.00% Annual Percentage Rate (0% Interest)</b> throughout the agreed repayment schedule.</p>

        <p><b>ARTICLE 6 — NON-REFUNDABLE UPFRONT ARRANGEMENT, FILE & E-DOCUMENTATION FEE (${d.feeRate}%):</b> In accordance with English commercial contract law, prior to credit activation, the Borrower shall pay a non-refundable upfront administrative, compliance file processing, and electronic documentation fee of <b>${d.fe}</b> via <b>${d.bk}</b>.</p>

        <p><b>ARTICLE 7 — REPAYMENT SCHEDULE, DEFERRAL & MONTHLY INSTALLMENTS:</b> The Borrower unconditionally undertakes to repay the full credit principal in cleared funds according to the binding schedule: <b>${d.pl}</b>, without any set-off, counterclaim, withholding, or deduction whatsoever.</p>

        <p><b>ARTICLE 8 — EVENTS OF DEFAULT & IMMEDIATE ACCELERATION:</b> Any failure to pay a scheduled installment on its due date, submission of inaccurate KYC records, insolvency, or breach of any covenant herein shall constitute an Event of Default. Upon default, the Lender may immediately suspend the Borrower's platform account and declare the entire unpaid balance immediately due and payable in full.</p>

        <p><b>ARTICLE 9 — DEFAULT RECOVERY, ADMINISTRATIVE & LEGAL ENFORCEMENT COSTS:</b> In the event of payment default, the Borrower shall indemnify and reimburse the Lender in full for all administrative recovery fees, formal legal notices, court filing charges, debt collection agency commissions, and attorney fees incurred in recovering the outstanding debt.</p>

        <p><b>ARTICLE 10 — BORROWER REPRESENTATIONS & WARRANTIES:</b> The Borrower warrants that it holds all mandatory trade permits and tax registrations required under the laws of <b>${d.co}</b> and that every document submitted during onboarding is genuine, current, and legally valid.</p>

        <p><b>ARTICLE 11 — DESIGNATED LEGAL SERVICE ADDRESSES & KYC EVIDENCE FILE:</b> The Borrower designates the following verified addresses for all formal notices, statutory demands, and court summonses: <b>Registered Business Address:</b> ${d.bizAddr} | <b>Official Residential Home Address:</b> ${d.homeAddr}. Attached Legal Evidence Records: Tax Certificate, Residential Proof Utility Bill, and Government ID/Passport.</p>

        <p><b>ARTICLE 12 — IRREVOCABLE AUTHORIZATION OF LOCAL COUNSEL & ENFORCEMENT:</b> Upon default, GotAJob FindYourPro Ltd and its appointed local attorneys/law firms in <b>${d.co}</b> are irrevocably authorized to initiate civil litigation, summary judgment, and asset enforcement proceedings using this electronically signed Agreement and attached KYC/address verification documents.</p>

        <p><b>ARTICLE 13 — ANTI-FRAUD, FAKE ACCOUNT & COLLUSION PROHIBITION:</b> Creation of fictitious accounts, identity misrepresentation, or collusive bidding with fake client profiles shall trigger immediate termination, forfeiture of platform privileges, and full civil and criminal liability.</p>

        <p><b>ARTICLE 14 — LIMITATION OF LIABILITY & INDEMNITY:</b> GotAJob FindYourPro Ltd acts solely as a digital marketplace connector and bears zero liability for workmanship, project delays, or third-party claims arising between Borrower and its clients. Borrower agrees to hold Lender harmless against all third-party claims.</p>

        <p><b>ARTICLE 15 — DATA PROTECTION & LEGAL DISCLOSURE (UK GDPR 2027):</b> Personal and corporate records are processed in strict compliance with the UK General Data Protection Regulation (UK GDPR) and Data Protection Act 2018, with explicit consent for disclosure to legal counsel, courts, and credit enforcement authorities upon default.</p>

        <p><b>ARTICLE 16 — ASSIGNMENT & TRANSFERABILITY:</b> The Borrower may not assign or transfer its rights or obligations under this Agreement without prior written CEO consent. The Lender may freely assign or transfer its receivables under this Agreement to any financial institution or legal recovery entity.</p>

        <p><b>ARTICLE 17 — ELECTRONIC EXECUTION & CRYPTOGRAPHIC SEAL VALIDITY:</b> Pursuant to the <b>UK Electronic Communications Act 2000</b> and 2027 digital execution standards, execution of this Agreement via electronic signature and SHA-256 cryptographic hash carries the exact same legal force and evidentiary admissibility as a handwritten wet-ink signature.</p>

        <p><b>ARTICLE 18 — GOVERNING LAW & EXCLUSIVE JURISDICTION (2027 LAWS OF ENGLAND & WALES):</b> This Agreement and all non-contractual obligations arising out of it shall be governed by and construed in accordance with the <b>2027 Laws of England and Wales</b>. The Courts of England and Wales shall have exclusive jurisdiction, without prejudice to Lender's right to enforce judgment in the courts of <b>${d.co}</b>.</p>

        <div style="margin-top:14px;padding-top:10px;border-top:2px solid #0f172a;display:flex;justify-content:space-between;font-size:11.5px;">
          <div><b>FOR AND ON BEHALF OF LENDER:</b><br>GotAJob FindYourPro Ltd (England & Wales)<br>Final Authorization: <b>Chief Executive Officer (CEO)</b></div>
          <div style="text-align:right;"><b>FOR AND ON BEHALF OF BORROWER:</b><br><b>${d.cl}</b> (Tax ID: ${d.taxNo})<br>Jurisdiction: ${d.co} · E-Signed (${H.lang})</div>
        </div>
      </div>`;
  }
  window.rejectSavedContract = function (idx) {
    const arr = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
    if (!arr[idx]) return;
    arr[idx].status = "CEO Tarafından Reddedildi";
    localStorage.setItem("gjf_signed_contracts", JSON.stringify(arr));
    const target = document.querySelector(".modal-content div[style*='border']") || document.body;
    window.renderCEOContracts(target);
  };

  window.deleteSavedContract = function (idx) {
    if (!confirm("Bu sözleşmeyi kalıcı olarak silmek istiyor musunuz?")) return;
    const arr = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
    arr.splice(idx, 1);
    localStorage.setItem("gjf_signed_contracts", JSON.stringify(arr));
    const target = document.querySelector(".modal-content div[style*='border']") || document.body;
    window.renderCEOContracts(target);
  };

  window.renderCEOContracts = function (target) {
    if (!target) return;
    const opts = (window.EUROPEAN_COUNTRIES || []).map(x => `<option value="${x.name} (${x.code})">${x.name} (${x.currency})</option>`).join("") || "<option>Germany (DE)</option>";
    const savedList = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
    let draft = null;

    target.innerHTML = `
      <h2>📄 Elektronik Sözleşmeler & 18 Maddelik İngiltere Hukuku İcra Dosyası</h2>
      <p style="font-size:12.5px;color:#555;margin-bottom:8px;">2027 İngiltere & Galler Kanunlarına Uyumlu · Şirketi Tam Koruyan 18 Madde</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;background:#f7f8fa;padding:11px;border-radius:8px;border:1px solid #ddd;margin-bottom:8px;font-size:12px;">
        <div><label style="font-weight:bold;">Gerçek Kişi Ad Soyad / Firma Ünvanı *</label><input id="cCl" placeholder="Örn: Hans Müller / Müller Bau GmbH" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Vergi Numarası / Sicil No *</label><input id="cTaxNo" placeholder="Örn: DE123456789" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">İş Yeri Adresi</label><input id="cBizAddr" placeholder="İş Yeri Adresi" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Resmi Ev / İkametgâh Adresi *</label><input id="cHomeAddr" placeholder="Resmi Ev Adresi" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Kredi Verilen Ülke (Sözleşme Dilini Belirler)</label><select id="cCo" style="width:100%;padding:6px;">${opts}</select></div>
        <div><label style="font-weight:bold;">Kredi Tutarı & Birim</label><div style="display:flex;gap:4px;"><input id="cAm" type="number" value="1000" style="width:70%;padding:6px;" /><select id="cCu" style="width:30%;padding:6px;"><option>€</option><option>$</option></select></div></div>
        <div><label style="font-weight:bold;">Peşin Dosya & Evrak Masrafı</label><input id="cFe" value="%2 — €20.00 (Peşin Masraf)" readonly style="width:100%;padding:6px;background:#eaf8ee;font-weight:bold;" /></div>
        <div><label style="font-weight:bold;">Ödeme Tipi & Taksit (1–60 Ay)</label><div style="display:flex;gap:4px;"><select id="cPt" style="width:65%;padding:6px;"><option value="inst">Taksitli</option><option value="cash">Taksitsiz</option></select><input id="cIn" type="number" value="4" min="1" max="60" style="width:35%;padding:6px;" /></div></div>
        <div><label style="font-weight:bold;">Aylık Ödenecek Taksit</label><input id="cMo" value="4 x €250.00 / Ay" readonly style="width:100%;padding:6px;background:#eef6ff;border:1px solid #2563eb;font-weight:bold;color:#1d4ed8;" /></div>
        <div><label style="font-weight:bold;">Peşin Tahsilat Kanalı</label><select id="cBk" style="width:100%;padding:6px;"><option>UK Corporate Bank — Faster Payments / SEPA / SWIFT</option><option>Pending UK Company & Bank Account</option></select></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" id="bGen" class="btn-outline">18 Maddelik Sözleşme Oluştur</button>
        <button type="button" id="bApp" class="btn-primary">Elektronik İmzaya Gönder & Arşivle</button>
        <button type="button" id="bCancel" class="btn-outline" style="color:#dc2626;border-color:#dc2626;">✖ Taslağı İptal Et / Temizle</button>
        <button type="button" id="bPrt" class="btn-outline" style="display:none;">🖨️ Sözleşmeyi Yazdır / PDF</button>
      </div>
      <div id="cPrv" style="margin-bottom:10px;"></div>
      <div style="border-top:1px solid #ddd;padding-top:8px;">
        <b>📁 Onaylanan ve İmzalanan Sözleşmeler Arşivi (${savedList.length})</b>
        <div id="cArc" style="max-height:170px;overflow-y:auto;margin-top:6px;">
          ${savedList.length ? savedList.map((x, idx) => `
            <div style="background:#f7f8fa;border:1px solid #ddd;padding:8px;margin-bottom:6px;border-radius:6px;font-size:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <div>
                <b>${x.no}</b> — ${x.cl} (${x.co}) | Kredi: <b>${x.am}</b> | ${x.pl}<br>
                <span style="color:${x.status && x.status.includes('Reddedildi') ? '#dc2626' : '#2cb34f'};font-weight:bold;">${x.status || 'CEO Onaylı'} [${x.hs}]</span>
              </div>
              <div style="display:flex;gap:5px;flex-shrink:0;">
                <button type="button" class="btn-outline" style="padding:4px 8px;font-size:11px;color:#d97706;border-color:#d97706;" onclick="window.rejectSavedContract(${idx})">Reddet</button>
                <button type="button" class="btn-outline" style="padding:4px 8px;font-size:11px;color:#dc2626;border-color:#dc2626;" onclick="window.deleteSavedContract(${idx})">Sil</button>
              </div>
            </div>`).join("") : "<small style='color:#666;'>Henüz imzalanmış sözleşme yok.</small>"}
        </div>
      </div>`;

    const am = target.querySelector("#cAm"), cu = target.querySelector("#cCu"), fe = target.querySelector("#cFe"), pt = target.querySelector("#cPt"), ins = target.querySelector("#cIn"), mo = target.querySelector("#cMo"), bk = target.querySelector("#cBk"), co = target.querySelector("#cCo");

    function updateAll() {
      const v = +am.value || 1000, t = getTier(v), cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || t.i)) : 1;
      fe.value = `%${t.f} — ${cu.value}${(v * t.f / 100).toFixed(2)} (Peşin)`;
      mo.value = pt.value === "inst" ? `${cnt} x ${cu.value}${(v / cnt).toFixed(2)} / Ay` : `Tek Ödeme: ${cu.value}${v.toFixed(2)}`;
      if (draft) makeDraft();
    }
    am.oninput = () => { const t = getTier(+am.value || 1000); if (pt.value === "inst") ins.value = t.i; updateAll(); };
    cu.onchange = updateAll; ins.oninput = updateAll;
    pt.onchange = () => { ins.disabled = pt.value !== "inst"; if (pt.value !== "inst") ins.value = 1; updateAll(); };

    function makeDraft() {
      const v = +am.value || 1000, t = getTier(v), cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || t.i)) : 1;
      draft = {
        no: "GJF-UK-" + Date.now().toString().slice(-6),
        cl: target.querySelector("#cCl").value.trim() || "Verified Member",
        taxNo: target.querySelector("#cTaxNo").value.trim() || "-",
        bizAddr: target.querySelector("#cBizAddr").value.trim() || "-",
        homeAddr: target.querySelector("#cHomeAddr").value.trim() || "-",
        co: co.value, am: `${cu.value}${v.toFixed(2)}`,
        fe: `${cu.value}${(v * t.f / 100).toFixed(2)} (${t.f}%)`, feeRate: t.f,
        pl: pt.value === "inst" ? `${cnt}x ${cu.value}${(v / cnt).toFixed(2)}/mo` : `1x ${cu.value}${v.toFixed(2)}`,
        bk: bk.value, date: new Date().toLocaleDateString("en-GB"),
        status: "CEO Onaylı"
      };
      target.querySelector("#cPrv").innerHTML = buildContractHtml(draft);
      target.querySelector("#bPrt").style.display = "inline-block";
    }

    target.querySelector("#bGen").onclick = makeDraft;
    co.onchange = makeDraft;

    target.querySelector("#bCancel").onclick = () => {
      draft = null;
      target.querySelector("#cPrv").innerHTML = "";
      target.querySelector("#bPrt").style.display = "none";
      target.querySelector("#cCl").value = "";
      target.querySelector("#cTaxNo").value = "";
      target.querySelector("#cBizAddr").value = "";
      target.querySelector("#cHomeAddr").value = "";
    };

    target.querySelector("#bApp").onclick = () => {
      if (!draft) makeDraft();
      draft.hs = "E-İMZA-" + Math.random().toString(36).slice(2, 9).toUpperCase();
      const arr = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
      arr.unshift(draft);
      localStorage.setItem("gjf_signed_contracts", JSON.stringify(arr));
      alert("18 Maddelik resmi sözleşme elektronik imzaya gönderildi ve arşive kaydedildi! (" + draft.no + ")");
      window.renderCEOContracts(target);
    };

    target.querySelector("#bPrt").onclick = () => {
      const el = target.querySelector("#printableContractDoc");
      if (!el) return;
      const w = window.open("", "_blank");
      w.document.write(`<html><body style="padding:30px;">${el.outerHTML}</body></html>`);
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

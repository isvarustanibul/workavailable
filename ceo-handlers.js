  window.renderCEOContracts = function (target) {
    if (!target) return;
    const opts = (window.EUROPEAN_COUNTRIES || []).map(x => `<option value="${x.name} (${x.code})">${x.name} (${x.currency})</option>`).join("") || "<option>Germany (DE)</option>";
    let draft = null;

    target.innerHTML = `
      <h2>📄 Electronic Contracts & Legal Enforcement Evidence File (KYC)</h2>
      <p style="font-size:12.5px;color:#555;margin-bottom:8px;">Governing Law: <b>Laws of England & Wales</b> · Upfront Fee: <b>2%–5%</b> · Full Legal Evidence Pack for Local Counsel Enforcement</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;background:#f7f8fa;padding:11px;border-radius:8px;border:1px solid #ddd;margin-bottom:8px;font-size:12px;">
        <div><label style="font-weight:bold;">Legal Full Name / Company Name *</label><input id="cCl" placeholder="e.g. Hans Müller / Müller Bau GmbH" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Tax ID / VAT / Company Reg No *</label><input id="cTaxNo" placeholder="e.g. DE123456789" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Business Address (If Applicable) *</label><input id="cBizAddr" placeholder="Street, No, Postal Code, City" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Residential Home Address (Mandatory) *</label><input id="cHomeAddr" placeholder="Official Residential Street Address" style="width:100%;padding:6px;" /></div>
        <div><label style="font-weight:bold;">Attach Tax Certificate / Business License</label><input type="file" id="fTaxDoc" style="width:100%;font-size:11px;" /></div>
        <div><label style="font-weight:bold;">Attach Proof of Home Address (Utility Bill) *</label><input type="file" id="fBillDoc" style="width:100%;font-size:11px;" /></div>
        <div><label style="font-weight:bold;">Attach Government ID / Passport *</label><input type="file" id="fIdDoc" style="width:100%;font-size:11px;" /></div>
        <div><label style="font-weight:bold;">Operating Country (Sets Contract Language)</label><select id="cCo" style="width:100%;padding:6px;">${opts}</select></div>
        <div><label style="font-weight:bold;">Credit Amount & Currency</label><div style="display:flex;gap:4px;"><input id="cAm" type="number" value="1000" style="width:70%;padding:6px;" /><select id="cCu" style="width:30%;padding:6px;"><option>€</option><option>$</option></select></div></div>
        <div><label style="font-weight:bold;">Upfront Arrangement & E-Doc Fee</label><input id="cFe" value="2% — €20.00 (Upfront Fee)" readonly style="width:100%;padding:6px;background:#eaf8ee;font-weight:bold;" /></div>
        <div><label style="font-weight:bold;">Repayment Type & Term (1–60 Months)</label><div style="display:flex;gap:4px;"><select id="cPt" style="width:65%;padding:6px;"><option value="inst">Installments</option><option value="cash">Lump-Sum (No Installments)</option></select><input id="cIn" type="number" value="4" min="1" max="60" style="width:35%;padding:6px;" /></div></div>
        <div><label style="font-weight:bold;">Monthly Installment Amount</label><input id="cMo" value="4 x €250.00 / Month" readonly style="width:100%;padding:6px;background:#eef6ff;border:1px solid #2563eb;font-weight:bold;color:#1d4ed8;" /></div>
        <div><label style="font-weight:bold;">Deferral / Grace Period</label><select id="cGr" style="width:100%;padding:6px;"><option value="1">1-Month (30-Day) Deferred</option><option value="0">No Deferral (Immediate)</option></select></div>
        <div><label style="font-weight:bold;">Upfront Fee Settlement Channel</label><select id="cBk" style="width:100%;padding:6px;"><option>UK Corporate Bank — Faster Payments / SEPA / SWIFT</option><option>Pending UK Company & Bank Account</option></select></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" id="bGen" class="btn-outline">1. Generate 16-Article Contract & Run AI Legal Audit</button>
        <button type="button" id="bApp" class="btn-primary" style="display:none;">2. Record Borrower E-Signature & CEO Approval</button>
        <button type="button" id="bPrt" class="btn-outline" style="display:none;">🖨️ Print / Save Legal Evidence PDF</button>
      </div>
      <div id="aiBox" style="margin-bottom:8px;"></div>
      <div id="cPrv" style="margin-bottom:10px;"></div>
      <div style="border-top:1px solid #ddd;padding-top:8px;">
        <b>📁 Approved Contracts & Legal Evidence Archive (${st.contracts.length})</b>
        <div id="cArc" style="max-height:140px;overflow-y:auto;margin-top:6px;"></div>
      </div>`;

    const am = target.querySelector("#cAm"), cu = target.querySelector("#cCu"), fe = target.querySelector("#cFe"), pt = target.querySelector("#cPt"), ins = target.querySelector("#cIn"), mo = target.querySelector("#cMo"), gr = target.querySelector("#cGr"), bk = target.querySelector("#cBk"), co = target.querySelector("#cCo");

    function updateMonthly() {
      const v = +am.value || 0, cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || 1)) : 1;
      mo.value = pt.value === "inst" ? `${cnt} x ${cu.value}${(v / cnt).toFixed(2)} / Month` : `Single Lump-Sum: ${cu.value}${v.toFixed(2)}`;
    }
    function calcAll() {
      const v = +am.value || 0, t = tier(v);
      fe.value = `${t.f}% — ${cu.value}${(v * t.f / 100).toFixed(2)} (Upfront Fee)`;
      if (pt.value === "inst") ins.value = t.i;
      gr.value = String(t.g);
      updateMonthly();
    }
    am.oninput = calcAll; cu.onchange = calcAll; ins.oninput = updateMonthly;
    pt.onchange = () => { ins.disabled = pt.value !== "inst"; if (pt.value !== "inst") ins.value = 1; else calcAll(); updateMonthly(); };

    function drawArc() {
      target.querySelector("#cArc").innerHTML = st.contracts.length
        ? st.contracts.map(x => `<div style="background:#f7f8fa;border:1px solid #ddd;padding:8px;margin-bottom:6px;border-radius:6px;font-size:12px;"><b>${x.no}</b> — ${x.cl} (Tax ID: ${x.taxNo}) | Country: <b>${x.co}</b><br>Credit: <b>${x.am}</b> | Plan: <b>${x.pl}</b> | Home Address: ${x.homeAddr}<br><small style="color:#2563eb;">Legal Evidence: Tax Cert (${x.taxDoc}) · Utility Bill (${x.billDoc}) · ID/Passport (${x.idDoc})</small><br><small style="color:#2cb34f;font-weight:bold;">[Borrower E-Signed & CEO Approved: ${x.hs}]</small></div>`).join("")
        : "<small style='color:#666;'>No archived contracts yet.</small>";
    }
    drawArc();

    function generateContract() {
      const cl = target.querySelector("#cCl").value.trim();
      const taxNo = target.querySelector("#cTaxNo").value.trim() || "Individual / Not Provided";
      const bizAddr = target.querySelector("#cBizAddr").value.trim() || "Not Provided";
      const homeAddr = target.querySelector("#cHomeAddr").value.trim();
      const taxFile = target.querySelector("#fTaxDoc").files[0]?.name || "Missing";
      const billFile = target.querySelector("#fBillDoc").files[0]?.name || "Missing";
      const idFile = target.querySelector("#fIdDoc").files[0]?.name || "Missing";

      const v = +am.value || 1000, t = tier(v), f = (v * t.f / 100).toFixed(2);
      const cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || t.i)) : 1;
      const per = (v / cnt).toFixed(2);
      const gTxt = +gr.value > 0 ? "1-Month Deferred" : "Immediate";
      const pl = pt.value === "inst" ? `${cnt}x ${cu.value}${per}/mo (${gTxt})` : `1x ${cu.value}${v.toFixed(2)} (${gTxt})`;

      draft = {
        no: "GJF-UK-" + Date.now().toString().slice(-6),
        cl: cl || "Unverified Member",
        taxNo, bizAddr,
        homeAddr: homeAddr || "Missing Address",
        taxDoc: taxFile, billDoc: billFile, idDoc: idFile,
        co: co.value, am: `${cu.value}${v.toFixed(2)}`,
        fe: `${cu.value}${f} (${t.f}%)`, feeRate: t.f,
        pl, bk: bk.value, date: new Date().toLocaleDateString("en-GB")
      };

      const risks = [];
      if (!cl) risks.push("Legal full name or registered company name is missing!");
      if (!homeAddr) risks.push("Residential home address is missing (mandatory for legal summons/enforcement)!");
      if (billFile === "Missing") risks.push("Proof of home address utility bill is not attached!");
      if (idFile === "Missing") risks.push("Government ID/Passport is not attached (fake account risk)!");
      if (v > 10000) risks.push("High credit limit over 10,000 detected.");

      const auditText = risks.length
        ? `⚠️ CRITICAL LEGAL RISK (${risks.length} Missing Evidence Items): ${risks.join(" ")} — Complete these records so local attorneys can enforce recovery upon default.`
        : "✓ LEGAL & ENFORCEMENT FILE COMPLETE — ZERO RISK: Verified identity, tax record, residential utility bill, Laws of England & Wales (Art. 14), and local attorney enforcement clause (Art. 16) fully protect the company.";

      target.querySelector("#aiBox").innerHTML = `<div style="background:#111827;color:${risks.length ? '#fbbf24' : '#34d399'};padding:10px;border-radius:6px;font-size:12px;"><b>🤖 AI LEGAL & ENFORCEMENT RISK AUDIT:</b><br>${auditText}</div>`;
      target.querySelector("#bApp").style.display = "inline-block";
      target.querySelector("#bPrt").style.display = "inline-block";
      target.querySelector("#cPrv").innerHTML = buildMultilingualContract(draft);
    }

    target.querySelector("#bGen").onclick = generateContract;
    co.onchange = () => { if (draft) generateContract(); };

    target.querySelector("#bPrt").onclick = () => {
      const docEl = target.querySelector("#printableContractDoc");
      if (!docEl) return;
      const w = window.open("", "_blank");
      w.document.write(`<html><head><title>GotAJob FindYourPro - Legal Evidence Contract</title></head><body style="padding:30px;">${docEl.outerHTML}</body></html>`);

Set-Location "$HOME\Desktop\workavailable"

@'
(function () {
  "use strict";

  let st = JSON.parse(localStorage.getItem("gjf_ceo") || '{"mode":true,"title":"Get the right pro for every job","attacks":14,"contracts":[],"countries":{},"msgs":[{"s":"Almanya Bölge Müdürü (DE)","t":"Berlin ve Münih bölgelerinde 142 yeni usta kaydı alındı."},{"s":"İngiltere Bölge Müdürü (GB)","t":"Londra ve Manchester talepleri %34 arttı."}]}');
  function sv() { localStorage.setItem("gjf_ceo", JSON.stringify(st)); }

  function tier(a) {
    if (a <= 1000) return { i: 4, g: 1, f: 2.0 };
    if (a <= 2000) return { i: 8, g: 1, f: 2.5 };
    if (a <= 3000) return { i: 12, g: 0, f: 3.0 };
    if (a <= 4000) return { i: 18, g: 0, f: 3.5 };
    if (a <= 5000) return { i: 24, g: 0, f: 4.0 };
    return { i: 30, g: 0, f: 5.0 };
  }

  const langDict = {
    DE: { lang: "Deutsch", title: "B2B-PLATTFORM-KREDIT-, IDENTITÄTS- UND VOLLSTRECKUNGSVERTRAG", a1: "ARTIKEL 1 — VERTRAGSPARTEIEN & IDENTITÄTSNACHWEIS", a2: "ARTIKEL 2 — ZWECK DER KREDITLINIE", a3: "ARTIKEL 3 — STRENGES BAR- UND BANKÜBERWEISUNGSVERBOT", a4: "ARTIKEL 4 — NULL-ZINS-POLITIK (0% ZINSEN)", a5: "ARTIKEL 5 — BEARBEITUNGS- UND DOKUMENTENGEBÜHR IM VORAUS", a6: "ARTIKEL 6 — RÜCKZAHLUNGSPLAN UND MONATLICHE RATEN", a7: "ARTIKEL 7 — VERZUG UND GESAMTFÄLLIGKEIT", a8: "ARTIKEL 8 — ZUSICHERUNGEN DES KREDITNEHMERS", a9: "ARTIKEL 9 — BETRUGSPRÄVENTION & KONTOSICHERHEIT", a10: "ARTIKEL 10 — HÖHERE GEWALT", a11: "ARTIKEL 11 — DATENSCHUTZ (DSGVO / UK GDPR)", a12: "ARTIKEL 12 — ABTRETUNGSVERBOT", a13: "ARTIKEL 13 — ELEKTRONISCHE SIGNATUR (UK ECA 2000)", a14: "ARTIKEL 14 — ANWENDBARES RECHT (ENGLAND UND WALES)", a15: "ARTIKEL 15 — ZUSTELLUNGSANSCHRIFT, STEUERNACHWEIS & WOHNSITZBELEG", a16: "ARTIKEL 16 — RECHTSVERFOLGUNG, ANWALTSVOLLMACHT & INKASSOKOSTEN", cashRule: "Dieser Kredit gilt ausschließlich für Gebote auf gotajobfindyourpro.com. Barauszahlungen oder Bank-/SEPA-/SWIFT-Überweisungen sind strikt untersagt." },
    FR: { lang: "Français", title: "CONTRAT-CADRE DE CRÉDIT B2B, VÉRIFICATION D'IDENTITÉ ET EXÉCUTION", a1: "ARTICLE 1 — PARTIES ET IDENTITÉ LÉGALE", a2: "ARTICLE 2 — OBJET DU CRÉDIT PLATEFORME", a3: "ARTICLE 3 — INTERDICTION STRICTE D'ESPÈCES ET DE VIREMENTS", a4: "ARTICLE 4 — TAUX ZÉRO (0% INTÉRÊT)", a5: "ARTICLE 5 — FRAIS DE DOSSIER ET DE DOCUMENTATION D'AVANCE", a6: "ARTICLE 6 — ÉCHÉANCIER DE REMBOURSEMENT", a7: "ARTICLE 7 — DÉFAUT DE PAIEMENT", a8: "ARTICLE 8 — DÉCLARATIONS ET GARANTIES", a9: "ARTICLE 9 — LUTTE CONTRE LA FRAUDE", a10: "ARTICLE 10 — FORCE MAJEURE", a11: "ARTICLE 11 — PROTECTION DES DONNÉES (RGPD)", a12: "ARTICLE 12 — INTERDICTION DE CESSION", a13: "ARTICLE 13 — SIGNATURE ÉLECTRONIQUE", a14: "ARTICLE 14 — DROIT APPLICABLE (ANGLETERRE ET PAYS DE GALLES)", a15: "ARTICLE 15 — ADRESSE DE NOTIFICATION, CERTIFICAT FISCAL ET JUSTIFICATIF DE DOMICILE", a16: "ARTICLE 16 — RECOUVREMENT JURIDIQUE, MANDAT D'AVOCAT ET FRAIS DE PROCÉDURE", cashRule: "Ce crédit est strictement réservé aux offres sur gotajobfindyourpro.com. Aucun paiement en espèces ni virement bancaire n'est autorisé." },
    DEFAULT: { lang: "English (International Legal Standard)", title: "MASTER B2B PLATFORM CREDIT, KYC EVIDENCE & LEGAL ENFORCEMENT AGREEMENT", a1: "ARTICLE 1 — PARTIES AND VERIFIED LEGAL IDENTITY", a2: "ARTICLE 2 — PURPOSE OF FACILITY & GLOBAL ONBOARDING", a3: "ARTICLE 3 — STRICT PLATFORM-ONLY RESTRICTION (NO CASH / NO WIRE TRANSFER)", a4: "ARTICLE 4 — ZERO-INTEREST PROMOTIONAL POLICY (0% APR)", a5: "ARTICLE 5 — UPFRONT ARRANGEMENT, FILE & ELECTRONIC DOCUMENTATION FEE", a6: "ARTICLE 6 — REPAYMENT SCHEDULE & MONTHLY INSTALLMENTS", a7: "ARTICLE 7 — EVENTS OF DEFAULT & IMMEDIATE ACCELERATION", a8: "ARTICLE 8 — BORROWER REPRESENTATIONS & WARRANTIES", a9: "ARTICLE 9 — ANTI-FRAUD & FAKE ACCOUNT PROHIBITION", a10: "ARTICLE 10 — FORCE MAJEURE", a11: "ARTICLE 11 — DATA PROTECTION & CONFIDENTIALITY (UK GDPR)", a12: "ARTICLE 12 — PROHIBITION OF ASSIGNMENT", a13: "ARTICLE 13 — ELECTRONIC SIGNATURE VALIDITY (UK ECA 2000)", a14: "ARTICLE 14 — GOVERNING LAW & JURISDICTION (LAWS OF ENGLAND AND WALES)", a15: "ARTICLE 15 — OFFICIAL SERVICE ADDRESSES, TAX CERTIFICATE & UTILITY BILL EVIDENCE", a16: "ARTICLE 16 — LEGAL RECOVERY, LOCAL COUNSEL AUTHORIZATION & ENFORCEMENT COSTS", cashRule: "Granted exclusively for submitting job bids on gotajobfindyourpro.com. Zero cash disbursement in person and zero bank wire/EFT transfers permitted." }
  };

  function buildMultilingualContract(d) {
    const codeMatch = (d.co.match(/\(([A-Z]{2})\)/) || [])[1] || "GB";
    const mapLang = { AT: "DE", CH: "DE", LU: "FR", MC: "FR" };
    const key = langDict[codeMatch] ? codeMatch : (mapLang[codeMatch] || "DEFAULT");
    const L = langDict[key];

    return `
      <div id="printableContractDoc" style="background:#ffffff;border:1px solid #1e293b;padding:18px;border-radius:8px;font-family:'Times New Roman',Georgia,serif;font-size:12.5px;line-height:1.58;color:#0f172a;max-height:350px;overflow-y:auto;">
        <div style="text-align:center;border-bottom:2px solid #0f172a;padding-bottom:10px;margin-bottom:12px;">
          <div style="font-size:15px;font-weight:bold;">${L.title}</div>
          <div style="font-size:11.5px;color:#475569;">Ref: <b>${d.no}</b> | Date: <b>${d.date}</b> | Language: <b>${L.lang}</b> | Governing Law: <b>Laws of England and Wales</b></div>
        </div>
        <p><b>${L.a1}:</b> GotAJob FindYourPro Ltd (Laws of England and Wales) & Verified Borrower: <b>${d.cl}</b> (Tax/Reg No: <b>${d.taxNo}</b>, Jurisdiction: <b>${d.co}</b>).</p>
        <p><b>${L.a2}:</b> Global onboarding credit facility for verified service providers on <b>gotajobfindyourpro.com</b>.</p>
        <p><b>${L.a3}:</b> Facility Limit: <b>${d.am}</b>. ${L.cashRule}</p>
        <p><b>${L.a4}:</b> <b>0.00% APR (0% Interest)</b> promotional facility rate.</p>
        <p><b>${L.a5} (${d.feeRate}%):</b> Non-refundable upfront arrangement, file & electronic contract fee of <b>${d.fe}</b> payable upfront via <b>${d.bk}</b>.</p>
        <p><b>${L.a6}:</b> Agreed Repayment Plan: <b>${d.pl}</b>.</p>
        <p><b>${L.a7}:</b> Non-payment on due date triggers immediate account suspension and full acceleration of unpaid principal.</p>
        <p><b>${L.a8}:</b> Borrower warrants true legal identity, valid trade license, and authentic supporting documentation.</p>
        <p><b>${L.a9}:</b> Fake accounts, identity misrepresentation, or bid manipulation result in immediate termination and criminal/civil liability.</p>
        <p><b>${L.a10}:</b> Force majeure events suspend non-monetary obligations while accrued balances remain binding.</p>
        <p><b>${L.a11}:</b> Full compliance with UK GDPR and local data protection laws in <b>${d.co}</b>.</p>
        <p><b>${L.a12}:</b> Borrower may not assign or transfer this facility without prior written CEO consent.</p>
        <p><b>${L.a13}:</b> Borrower's Electronic Signature and SHA-256 hash verification carry full legal admissibility under the UK Electronic Communications Act 2000.</p>
        <p><b>${L.a14}:</b> Governed exclusively by the <b>Laws of England and Wales</b> (Courts of England and Wales), alongside mandatory enforcement provisions in <b>${d.co}</b>.</p>
        <p><b>${L.a15}:</b> Borrower designates the following verified addresses for all formal legal notices and court summons: <b>Business Address:</b> ${d.bizAddr} | <b>Residential Home Address:</b> ${d.homeAddr}. Attached Legal Evidence Files: <b>Tax Certificate:</b> [${d.taxDoc}] | <b>Residential Proof Utility Bill:</b> [${d.billDoc}] | <b>ID/Passport:</b> [${d.idDoc}].</p>
        <p><b>${L.a16}:</b> In the event of default, GotAJob FindYourPro Ltd and its appointed local attorneys/law firms in <b>${d.co}</b> are irrevocably authorized to initiate court proceedings, debt enforcement, and asset recovery using this electronically signed Agreement and attached identity/address documents. All legal, court, and attorney fees shall be borne solely by the Borrower.</p>
        <div style="margin-top:12px;padding-top:8px;border-top:1px solid #94a3b8;display:flex;justify-content:space-between;font-size:11.5px;">
          <div><b>LENDER: GotAJob FindYourPro Ltd</b><br>Final Authorization: <b>CEO</b></div>
          <div style="text-align:right;"><b>BORROWER: ${d.cl}</b><br>Tax ID: ${d.taxNo} · E-Signed & Verified</div>
        </div>
      </div>`;
  }
(function () {
  const prevExtra = window.renderCEOExtra;
  window.renderCEOExtra = function (target, sectionName) {
    if (target && (sectionName === "Kredi Başvuruları" || sectionName === "Credit Applications")) {
      const apps = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]");
      target.innerHTML = `
        <h2>💳 Gelen Kredi Başvuruları & KYC İnceleme (${apps.length})</h2>
        <p style="font-size:12.5px;color:#555;margin-bottom:10px;">Ana sayfadan başvuru yapan usta ve firmaların kimlik, adres ve kredi talepleri burada listelenir.</p>
        <div style="max-height:320px;overflow-y:auto;">
          ${apps.length ? apps.map((a, idx) => `
            <div style="background:#f7f8fa;border:1px solid #ddd;border-radius:8px;padding:10px;margin-bottom:8px;font-size:12.5px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>${a.id} — ${a.name} (${a.country})</strong>
                <span style="color:#2cb34f;font-weight:bold;">${a.amount} · ${a.plan}</span>
              </div>
              <div style="margin:4px 0;color:#444;">E-posta: ${a.email} · Vergi No: <b>${a.taxId}</b> · Peşin Masraf: <b>${a.upfrontFee}</b></div>
              <div style="margin:4px 0;color:#444;">İş Adresi: ${a.bizAddr} | Ev Adresi: <b>${a.homeAddr}</b></div>
              <div style="margin:4px 0;color:#2563eb;font-size:11.5px;">Belgeler: Adres Faturası (${a.billFile}) · Kimlik/Pasaport (${a.idFile}) · Tarih: ${a.date}</div>
              <div style="margin-top:6px;display:flex;gap:8px;">
                <button type="button" class="btn-primary" style="padding:5px 10px;font-size:12px;" onclick="window.approveAppToContract(${idx})">✓ Onayla ve Sözleşmeye Aktar</button>
                <button type="button" class="btn-outline" style="padding:5px 10px;font-size:12px;" onclick="window.deleteCreditApp(${idx})">Reddet / Sil</button>
              </div>
            </div>
          `).join("") : "<p style='color:#666;'>Henüz bekleyen kredi başvurusu yok. Ana sayfadaki Credit Line formundan test başvurusu gönderebilirsiniz.</p>"}
        </div>`;
      return;
    }
    if (typeof prevExtra === "function") prevExtra(target, sectionName);
  };

  window.approveAppToContract = function (idx) {
    const apps = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]");
    const app = apps[idx];
    if (!app) return;
    const content = document.querySelector(".modal-content div[style*='border']") || document.body;
    if (typeof window.renderCEOContracts === "function") {
      window.renderCEOContracts(content);
      setTimeout(() => {
        if (document.getElementById("cCl")) document.getElementById("cCl").value = app.name;
        if (document.getElementById("cTaxNo")) document.getElementById("cTaxNo").value = app.taxId;
        if (document.getElementById("cBizAddr")) document.getElementById("cBizAddr").value = app.bizAddr;
        if (document.getElementById("cHomeAddr")) document.getElementById("cHomeAddr").value = app.homeAddr;
        const numAmt = parseFloat(String(app.amount).replace(/[^0-9.]/g, "")) || 1000;
        if (document.getElementById("cAm")) {
          document.getElementById("cAm").value = numAmt;
          document.getElementById("cAm").dispatchEvent(new Event("input"));
        }
      }, 50);
    }
  };

  window.deleteCreditApp = function (idx) {
    const apps = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]");
    apps.splice(idx, 1);
    localStorage.setItem("gjf_credit_apps", JSON.stringify(apps));
    const content = document.querySelector(".modal-content div[style*='border']");
    if (content) window.renderCEOExtra(content, "Kredi Başvuruları");
  };
})();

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

  const dict = {
    FR: {
      lang: "Français",
      title: "CONTRAT-CADRE DE CRÉDIT B2B ET D'EXÉCUTION LÉGALE",
      law: "Droit applicable : Lois d'Angleterre et du Pays de Galles",
      p1: "<b>1. PARTIES ET IDENTITÉ VÉRIFIÉE :</b> GotAJob FindYourPro Ltd (Lois d'Angleterre et du Pays de Galles) et l'Emprunteur :",
      p2: "<b>2. CRÉDIT ET POLITIQUE À TAUX ZÉRO :</b> Limite de crédit : <b>{am}</b> à <b>0,00% TAEG</b>. Plan de remboursement : <b>{pl}</b>.",
      p3: "<b>3. FRAIS DE DOSSIER ET DE DOCUMENTATION D'AVANCE ({fr}%) :</b> Frais initiaux non remboursables de <b>{fe}</b> payables d'avance via <b>{bk}</b> avant l'activation du crédit.",
      p4: "<b>4. RESTRICTION STRICTE À LA PLATEFORME :</b> Valable exclusivement pour soumettre des offres sur <b>gotajobfindyourpro.com</b>. Aucun versement en espèces ni virement bancaire/SEPA/SWIFT n'est autorisé.",
      p5: "<b>5. ADRESSES VÉRIFIÉES ET DOSSIER KYC :</b> Adresse professionnelle : <b>{bz}</b> | Domicile officiel : <b>{hm}</b>. PDF joints : Certificat fiscal, Facture domicile, Pièce d'identité.",
      p6: "<b>6. DÉFAUT DE PAIEMENT ET RECOUVREMENT PAR AVOCAT :</b> En cas de non-paiement, GotAJob FindYourPro Ltd et les avocats désignés en <b>{co}</b> sont autorisés à engager des poursuites judiciaires et le recouvrement forcé sur la base de ce contrat signé électroniquement. Tous les frais juridiques sont à la charge de l'Emprunteur."
    },
    DE: {
      lang: "Deutsch",
      title: "B2B-PLATTFORM-KREDIT- UND RECHTSVOLLSTRECKUNGSVERTRAG",
      law: "Anwendbares Recht: Recht von England und Wales",
      p1: "<b>1. VERTRAGSPARTEIEN UND GEPRÜFTE IDENTITÄT:</b> GotAJob FindYourPro Ltd (Recht von England und Wales) & Kreditnehmer:",
      p2: "<b>2. KREDITLINIE UND NULL-ZINS-POLITIK:</b> Kreditlimit: <b>{am}</b> zu <b>0,00% Zinsen</b>. Rückzahlungsplan: <b>{pl}</b>.",
      p3: "<b>3. BEARBEITUNGS- UND DOKUMENTENGEBÜHR IM VORAUS ({fr}%):</b> Nicht erstattungsfähige Vorausgebühr von <b>{fe}</b>, zahlbar vor Aktivierung über <b>{bk}</b>.",
      p4: "<b>4. STRENGE PLATTFORMBINDUNG:</b> Gilt ausschließlich für Gebote auf <b>gotajobfindyourpro.com</b>. Barauszahlung oder Bank-/EFT-Überweisung ist strengstens untersagt.",
      p5: "<b>5. ZUSTELLUNGSANSCHRIFTEN UND KYC-UNTERLAGEN:</b> Geschäftsadresse: <b>{bz}</b> | Wohnadresse: <b>{hm}</b>. Beigefügte PDFs: Steuernachweis, Verbrauchsrechnung, Ausweis/Reisepass.",
      p6: "<b>6. ZAHLUNGSVERZUG UND ANWALTLICHE VOLLSTRECKUNG:</b> Bei Zahlungsverzug sind GotAJob FindYourPro Ltd und beauftragte Rechtsanwälte in <b>{co}</b> berechtigt, gerichtliche Schritte und Zwangsvollstreckung einzuleiten. Alle Rechtskosten trägt der Kreditnehmer."
    },
    IT: {
      lang: "Italiano",
      title: "CONTRATTO QUADRO DI CREDITO B2B E TUTELA LEGALE",
      law: "Legge applicabile: Leggi di Inghilterra e Galles",
      p1: "<b>1. PARTI E IDENTITÀ VERIFICATA:</b> GotAJob FindYourPro Ltd (Leggi di Inghilterra e Galles) e Mutuatario:",
      p2: "<b>2. LINEA DI CREDITO E TASSO ZERO:</b> Limite di credito: <b>{am}</b> al <b>0,00% TAEG</b>. Piano di rimborso: <b>{pl}</b>.",
      p3: "<b>3. SPESE DI ISTRUTTORIA E DOCUMENTAZIONE ANTICIPATE ({fr}%):</b> Commissione anticipata non rimborsabile di <b>{fe}</b> pagabile tramite <b>{bk}</b> prima dell'attivazione.",
      p4: "<b>4. USO ESCLUSIVO SULLA PIATTAFORMA:</b> Valido esclusivamente per inviare offerte su <b>gotajobfindyourpro.com</b>. Vietato qualsiasi pagamento in contanti o bonifico bancario.",
      p5: "<b>5. INDIRIZZI VERIFICATI E DOCUMENTI KYC:</b> Sede legale: <b>{bz}</b> | Residenza ufficiale: <b>{hm}</b>. PDF allegati: Certificato fiscale, Bolletta utenze, Documento d'identità.",
      p6: "<b>6. INADEMPIMENTO E RECUPERO LEGALE:</b> In caso di mancato pagamento, GotAJob FindYourPro Ltd e gli avvocati incaricati in <b>{co}</b> sono autorizzati ad avviare azioni legali e recupero crediti. Tutte le spese legali sono a carico del Mutuatario."
    },
    ES: {
      lang: "Español",
      title: "CONTRATO MARCO DE CRÉDITO B2B Y EJECUCIÓN LEGAL",
      law: "Ley aplicable: Leyes de Inglaterra y Gales",
      p1: "<b>1. PARTES E IDENTIDAD VERIFICADA:</b> GotAJob FindYourPro Ltd (Leyes de Inglaterra y Gales) y Prestatario:",
      p2: "<b>2. LÍNEA DE CRÉDITO Y POLÍTICA SIN INTERESES:</b> Límite de crédito: <b>{am}</b> al <b>0,00% TAE</b>. Plan de pago: <b>{pl}</b>.",
      p3: "<b>3. COMISIÓN ANTICIPADA DE APERTURA Y DOCUMENTACIÓN ({fr}%):</b> Tarifa inicial no reembolsable de <b>{fe}</b> pagadera por adelantado vía <b>{bk}</b> antes de la activación.",
      p4: "<b>4. USO EXCLUSIVO EN LA PLATAFORMA:</b> Válido exclusivamente para pujar en <b>gotajobfindyourpro.com</b>. Prohibido el desembolso en efectivo o transferencia bancaria.",
      p5: "<b>5. DOMICILIOS VERIFICADOS Y ARCHIVOS KYC:</b> Dirección comercial: <b>{bz}</b> | Domicilio residencial: <b>{hm}</b>. PDF adjuntos: Certificado fiscal, Factura de suministros, Pasaporte/DNI.",
      p6: "<b>6. INCUMPLIMIENTO Y COBRO POR ABOGADOS LOCALES:</b> En caso de impago, GotAJob FindYourPro Ltd y los abogados designados en <b>{co}</b> quedan autorizados para iniciar acciones judiciales. Todos los gastos legales correrán a cargo del Prestatario."
    },
    NL: {
      lang: "Nederlands",
      title: "B2B PLATFORM KREDIET- EN RECHTSHANDHAVINGSOVEREENKOMST",
      law: "Toepasselijk recht: Recht van Engeland en Wales",
      p1: "<b>1. PARTIJEN EN GEVERIFIEERDE IDENTITEIT:</b> GotAJob FindYourPro Ltd (Recht van Engeland en Wales) & Kredietnemer:",
      p2: "<b>2. KREDIETFACILITEIT EN NUL-RENTEBELEID:</b> Kredietlimiet: <b>{am}</b> tegen <b>0,00% JKP</b>. Terugbetalingsplan: <b>{pl}</b>.",
      p3: "<b>3. VOORAF TE BETALEN ADMINISTRATIE- EN DOCUMENTKOSTEN ({fr}%):</b> Niet-restitueerbare voorafgaande vergoeding van <b>{fe}</b> via <b>{bk}</b> vóór activering.",
      p4: "<b>4. STRIKT PLATFORMGEBRUIK:</b> Uitsluitend geldig voor biedingen op <b>gotajobfindyourpro.com</b>. Contante uitbetaling of bankoverschrijving is verboden.",
      p5: "<b>5. GEVERIFIEERDE ADRESSEN EN KYC-BESTANDEN:</b> Zakelijk adres: <b>{bz}</b> | Woonadres: <b>{hm}</b>. Bijgevoegde PDF's: Belastingcertificaat, Energierekening, ID/Paspoort.",
      p6: "<b>6. VERZUIM EN INVORDERING DOOR ADVOCATEN:</b> Bij wanbetaling zijn GotAJob FindYourPro Ltd en aangestelde advocaten in <b>{co}</b> gemachtigd gerechtelijke stappen te ondernemen. Alle juridische kosten zijn voor rekening van Kredietnemer."
    },
    EN: {
      lang: "English",
      title: "MASTER B2B PLATFORM CREDIT & LEGAL ENFORCEMENT AGREEMENT",
      law: "Governing Law: Laws of England and Wales",
      p1: "<b>1. PARTIES & VERIFIED IDENTITY:</b> GotAJob FindYourPro Ltd (Laws of England & Wales) & Borrower:",
      p2: "<b>2. FACILITY & ZERO-INTEREST POLICY:</b> Credit Limit: <b>{am}</b> at <b>0.00% APR</b>. Repayment Plan: <b>{pl}</b>.",
      p3: "<b>3. UPFRONT ARRANGEMENT & E-DOC FEE ({fr}%):</b> Non-refundable upfront fee of <b>{fe}</b> payable via <b>{bk}</b> prior to credit activation.",
      p4: "<b>4. STRICT PLATFORM-ONLY RESTRICTION:</b> Valid exclusively for submitting job bids on <b>gotajobfindyourpro.com</b>. Zero physical cash disbursement and zero bank/EFT wire transfers permitted.",
      p5: "<b>5. VERIFIED SERVICE ADDRESSES & KYC FILES:</b> Business Address: <b>{bz}</b> | Official Residential Address: <b>{hm}</b>. Attached PDFs: Tax Cert, Utility Bill, ID/Passport.",
      p6: "<b>6. DEFAULT & LOCAL ATTORNEY ENFORCEMENT:</b> Upon payment default, GotAJob FindYourPro Ltd and appointed attorneys in <b>{co}</b> are authorized to initiate court proceedings and debt recovery using this electronically signed Agreement. All legal costs are borne by Borrower."
    }
  };

  function buildContractHtml(d) {
    const code = ((d.co.match(/\(([A-Z]{2})\)/) || [])[1] || "GB").toUpperCase();
    const map = { AT: "DE", CH: "DE", LU: "FR", MC: "FR", BE: "NL" };
    const L = dict[code] || dict[map[code]] || dict.EN;
    const fmt = s => s.replace("{am}", d.am).replace("{pl}", d.pl).replace("{fr}", d.feeRate).replace("{fe}", d.fe).replace("{bk}", d.bk).replace("{bz}", d.bizAddr).replace("{hm}", d.homeAddr).replace("{co}", d.co);

    return `
      <div id="printableContractDoc" style="background:#fff;border:1px solid #1e293b;padding:16px;border-radius:8px;font-family:Georgia,serif;font-size:12.5px;line-height:1.55;color:#0f172a;max-height:310px;overflow-y:auto;">
        <div style="text-align:center;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:10px;">
          <b style="font-size:14.5px;">${L.title}</b><br>
          <small>Ref: <b>${d.no}</b> | Date: <b>${d.date}</b> | Language: <b>${L.lang}</b> | ${L.law}</small>
        </div>
        <p>${L.p1} <b>${d.cl}</b> (Tax/Reg No: <b>${d.taxNo}</b>, Country: <b>${d.co}</b>).</p>
        <p>${fmt(L.p2)}</p>
        <p>${fmt(L.p3)}</p>
        <p>${fmt(L.p4)}</p>
        <p>${fmt(L.p5)}</p>
        <p>${fmt(L.p6)}</p>
        <div style="margin-top:10px;padding-top:8px;border-top:1px solid #94a3b8;display:flex;justify-content:space-between;font-size:11.5px;">
          <div><b>LENDER: GotAJob FindYourPro Ltd</b><br>Final Authorization: <b>CEO</b></div>
          <div style="text-align:right;"><b>BORROWER: ${d.cl}</b><br>Tax ID: ${d.taxNo} · E-Signed (${L.lang})</div>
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
      <h2>📄 Elektronik Sözleşmeler & Avukat İcra Delil Dosyası</h2>
      <p style="font-size:12.5px;color:#555;margin-bottom:8px;">Seçilen ülkenin diline otomatik çevrilir · Yetkili Hukuk: <b>Laws of England & Wales</b></p>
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
        <button type="button" id="bGen" class="btn-outline">Sözleşme Oluştur</button>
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


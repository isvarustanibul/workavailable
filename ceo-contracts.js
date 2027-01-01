(function () {
  function tier(a) {
    if (a <= 1000) return { i: 4, f: 2 };
    if (a <= 2000) return { i: 8, f: 2.5 };
    if (a <= 3000) return { i: 12, f: 3 };
    if (a <= 4000) return { i: 18, f: 3.5 };
    if (a <= 5000) return { i: 24, f: 4 };
    return { i: 30, f: 5 };
  }

  const T = {
    ES: {
      lang: "Español",
      title: "CONTRATO MARCO DE CRÉDITO B2B Y EJECUCIÓN LEGAL (2027)",
      law: "Ley Aplicable: Leyes de Inglaterra y Gales (2027)",
      n: "Prestatario", id: "ID / Pasaporte", tx: "RFC / NIF", co: "País", bz: "Domicilio Comercial", hm: "Domicilio Oficial", am: "Crédito (0% Interés)", pl: "Plan Mensual", fe: "Comisión Anticipada",
      a1: "ARTÍCULO 1: Celebrado entre GotAJob FindYourPro Ltd (Inglaterra y Gales) y el Prestatario arriba indicado.",
      a2: "ARTÍCULO 2: Crédito exclusivamente comercial B2B para ofertar en gotajobfindyourpro.com. Prohibido efectivo o transferencia bancaria.",
      a3: "ARTÍCULO 3: Comisión inicial no reembolsable pagadera por adelantado antes de activar.",
      a4: "ARTÍCULO 4: El impago hace exigible la totalidad del saldo más gastos legales y abogados locales en el país del Prestatario."
    },
    FR: {
      lang: "Français",
      title: "CONTRAT-CADRE DE CRÉDIT B2B ET EXÉCUTION LÉGALE (2027)",
      law: "Droit Applicable : Lois d'Angleterre et du Pays de Galles (2027)",
      n: "Emprunteur", id: "ID / Passeport", tx: "Numéro Fiscal", co: "Pays", bz: "Adresse Pro", hm: "Domicile Officiel", am: "Crédit (0% Intérêt)", pl: "Plan Mensuel", fe: "Frais Initiaux",
      a1: "ARTICLE 1 : Conclu entre GotAJob FindYourPro Ltd (Angleterre et Pays de Galles) et l'Emprunteur ci-dessus.",
      a2: "ARTICLE 2 : Crédit strictement professionnel B2B pour soumettre des devis sur gotajobfindyourpro.com. Aucun espèce ni virement.",
      a3: "ARTICLE 3 : Frais initiaux non remboursables payables d'avance avant activation.",
      a4: "ARTICLE 4 : Tout retard rend le solde exigible plus frais d'avocat local."
    },
    DE: {
      lang: "Deutsch",
      title: "B2B-PLATTFORM-KREDIT- UND VOLLSTRECKUNGSVERTRAG (2027)",
      law: "Anwendbares Recht: Recht von England und Wales (2027)",
      n: "Kreditnehmer", id: "Ausweis / Pass", tx: "Steuernummer", co: "Land", bz: "Geschäftsadresse", hm: "Wohnadresse", am: "Kredit (0% Zins)", pl: "Monatsplan", fe: "Vorausgebühr",
      a1: "ARTIKEL 1: Geschlossen zwischen GotAJob FindYourPro Ltd (England und Wales) und dem oben genannten Kreditnehmer.",
      a2: "ARTIKEL 2: Gewerblicher B2B-Kredit nur für Gebote auf gotajobfindyourpro.com. Kein Bargeld, keine Überweisung.",
      a3: "ARTIKEL 3: Nicht erstattungsfähige Vorausgebühr vor Aktivierung zahlbar.",
      a4: "ARTIKEL 4: Verzug führt zur sofortigen Gesamtfälligkeit inkl. lokaler Anwaltskosten."
    },
    IT: {
      lang: "Italiano",
      title: "CONTRATTO QUADRO DI CREDITO B2B E TUTELA LEGALE (2027)",
      law: "Legge Applicabile: Leggi di Inghilterra e Galles (2027)",
      n: "Mutuatario", id: "Documento / Passaporto", tx: "Codice Fiscale / P.IVA", co: "Paese", bz: "Sede Legale", hm: "Residenza Ufficiale", am: "Credito (0% TAEG)", pl: "Piano Mensile", fe: "Spese Anticipate",
      a1: "ARTICOLO 1: Stipulato tra GotAJob FindYourPro Ltd (Inghilterra e Galles) e il Mutuatario sopra indicato.",
      a2: "ARTICOLO 2: Credito esclusivamente commerciale B2B per offerte su gotajobfindyourpro.com. Vietati contanti o bonifici.",
      a3: "ARTICOLO 3: Commissione anticipata non rimborsabile pagabile prima dell'attivazione.",
      a4: "ARTICOLO 4: Il mancato pagamento comporta l'immediata esigibilità del saldo e delle spese legali locali."
    },
    EN: {
      lang: "English",
      title: "MASTER B2B COMMERCIAL CREDIT & LEGAL ENFORCEMENT AGREEMENT (2027)",
      law: "Governing Law: 2027 Laws of England and Wales",
      n: "Borrower", id: "ID / Passport", tx: "Tax / VAT ID", co: "Country", bz: "Business Address", hm: "Home Address", am: "Credit (0% APR)", pl: "Monthly Plan", fe: "Upfront Fee",
      a1: "ARTICLE 1: Entered into between GotAJob FindYourPro Ltd (England & Wales) and the Borrower above.",
      a2: "ARTICLE 2: Strictly commercial B2B credit for bidding on gotajobfindyourpro.com only. Zero cash or wire transfers.",
      a3: "ARTICLE 3: Non-refundable upfront arrangement fee payable prior to activation.",
      a4: "ARTICLE 4: Default triggers immediate acceleration and full local attorney recovery costs."
    }
  };

  function getLang(c) {
    const s = String(c).toUpperCase();
    if (/MX|ES|AR|CO|CL|MEXICO|SPAIN/.test(s)) return T.ES;
    if (/FR|BE|LU|FRANCE/.test(s)) return T.FR;
    if (/DE|AT|CH|GERMANY/.test(s)) return T.DE;
    if (/IT|ITALY/.test(s)) return T.IT;
    return T.EN;
  }

  function makeRow(label, val) {
    return "<tr><td style='padding:5px;border:1px solid #cbd5e1;width:38%'><b>" + label + ":</b></td><td style='padding:5px;border:1px solid #cbd5e1'>" + val + "</td></tr>";
  }

  function buildDoc(d) {
    const L = getLang(d.co);
    const rows = makeRow(L.n, d.cl) + makeRow(L.id, d.id) + makeRow(L.tx, d.tx) + makeRow(L.co, d.co) + makeRow(L.bz, d.bz) + makeRow(L.hm, d.hm) + makeRow(L.am, d.am) + makeRow(L.pl, d.pl) + makeRow(L.fe, d.fe);
    return "<div id='printableContractDoc' translate='no' class='notranslate' style='background:#fff;border:1px solid #0f172a;padding:15px;border-radius:8px;font-family:Georgia,serif;font-size:12.5px;line-height:1.5;max-height:340px;overflow-y:auto'>" +
      "<div style='text-align:center;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:8px'><b>" + L.title + "</b><br><small>Ref: <b>" + d.no + "</b> | " + d.dt + " | Language: <b>" + L.lang + "</b> | " + L.law + "</small></div>" +
      "<table style='width:100%;border-collapse:collapse;margin-bottom:8px;font-size:12px'>" + rows + "</table>" +
      "<p><b>" + L.a1 + "</b></p><p>" + L.a2 + "</p><p>" + L.a3 + "</p><p>" + L.a4 + "</p>" +
      "<div style='margin-top:10px;padding-top:8px;border-top:1px solid #0f172a;display:flex;justify-content:space-between;font-size:12px'>" +
      "<div><b>GotAJob FindYourPro Ltd (UK)</b><br>CEO Approved</div>" +
      "<div style='text-align:right'><b>" + d.cl + "</b> (ID: " + d.id + ")<br>E-Sign: <i style='color:#1d4ed8'>" + d.cl + "</i> · <code>" + d.hs + "</code></div></div></div>";
  }
  window.delC = function (i) {
    const a = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
    a.splice(i, 1);
    localStorage.setItem("gjf_signed_contracts", JSON.stringify(a));
    window.renderCEOContracts(document.querySelector(".modal-content div[style*='border']"));
  };

  window.renderCEOContracts = function (t) {
    if (!t) return;
    const cs = ["Mexico (MX)", "Spain (ES)", "France (FR)", "Germany (DE)", "Italy (IT)", "Netherlands (NL)", "United Kingdom (GB)", "United States (US)"].map(x => "<option value='" + x + "'>" + x + "</option>").join("");
    const list = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
    let d = null;

    t.innerHTML = "<h2>📄 Elektronik Sözleşmeler (2027 UK Law)</h2>" +
      "<div style='display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f7f8fa;padding:10px;border-radius:8px;border:1px solid #ddd;margin-bottom:8px;font-size:12px'>" +
      "<div><b>Borçlu Ad Soyad / Firma</b><input id='cCl' placeholder='Carlos Mendez' style='width:100%;padding:5px'></div>" +
      "<div><b>Kimlik / Pasaport No</b><input id='cId' placeholder='P12345678' style='width:100%;padding:5px'></div>" +
      "<div><b>Vergi / Sicil No</b><input id='cTx' placeholder='RFC123456' style='width:100%;padding:5px'></div>" +
      "<div><b>Ülke (Sözleşme Dili)</b><select id='cCo' style='width:100%;padding:5px'>" + cs + "</select></div>" +
      "<div><b>İş Yeri Adresi</b><input id='cBz' placeholder='İş Adresi' style='width:100%;padding:5px'></div>" +
      "<div><b>Resmi Ev Adresi</b><input id='cHm' placeholder='Ev Adresi' style='width:100%;padding:5px'></div>" +
      "<div><b>Kredi Tutarı</b><div style='display:flex;gap:4px'><input id='cAm' type='number' value='1000' style='width:70%;padding:5px'><select id='cCu' style='width:30%;padding:5px'><option>$</option><option>€</option></select></div></div>" +
      "<div><b>Taksit (1-60 Ay)</b><input id='cIn' type='number' value='4' min='1' max='60' style='width:100%;padding:5px'></div></div>" +
      "<div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'>" +
      "<button type='button' id='bGen' class='btn-outline'>Sözleşme Oluştur</button>" +
      "<button type='button' id='bApp' class='btn-primary'>E-İmzaya Gönder & Arşivle</button>" +
      "<button type='button' id='bClr' class='btn-outline' style='color:#dc2626'>İptal Et</button>" +
      "<button type='button' id='bPrt' class='btn-outline' style='display:none'>🖨️ Yazdır / PDF</button></div>" +
      "<div id='cPrv' style='margin-bottom:8px'></div>" +
      "<div style='border-top:1px solid #ddd;padding-top:6px'><b>📁 Arşiv (" + list.length + ")</b>" +
      "<div style='max-height:130px;overflow-y:auto;margin-top:4px'>" + (list.map((x, i) => "<div style='background:#f7f8fa;border:1px solid #ddd;padding:6px;margin-bottom:4px;border-radius:6px;font-size:12px;display:flex;justify-content:space-between'><span><b>" + x.no + "</b> — " + x.cl + " | " + x.co + " | <b>" + x.am + "</b></span><button type='button' onclick='delC(" + i + ")' style='color:#dc2626;border:none;background:none;cursor:pointer;font-weight:bold'>Sil</button></div>").join("") || "<small>Kayıt yok.</small>") + "</div></div>";

    const make = () => {
      const v = +t.querySelector("#cAm").value || 1000;
      const cu = t.querySelector("#cCu").value;
      const info = tier(v);
      const cnt = Math.min(60, Math.max(1, +t.querySelector("#cIn").value || info.i));
      d = {
        no: "GJF-" + Date.now().toString().slice(-6),
        cl: t.querySelector("#cCl").value || "Verified Borrower",
        id: t.querySelector("#cId").value || "ID-VERIFIED",
        tx: t.querySelector("#cTx").value || "TAX-VERIFIED",
        bz: t.querySelector("#cBz").value || "N/A",
        hm: t.querySelector("#cHm").value || "Verified Address",
        co: t.querySelector("#cCo").value,
        am: cu + v.toFixed(2),
        pl: cnt + "x " + cu + (v / cnt).toFixed(2) + "/mo",
        fe: cu + (v * info.f / 100).toFixed(2) + " (" + info.f + "%)",
        dt: new Date().toLocaleDateString("en-GB"),
        hs: "ESIGN-" + Math.random().toString(36).slice(2, 8).toUpperCase()
      };
      t.querySelector("#cPrv").innerHTML = buildDoc(d);
      t.querySelector("#bPrt").style.display = "inline-block";
    };

    t.querySelector("#bGen").onclick = make;
    t.querySelector("#cCo").onchange = make;
    t.querySelector("#bClr").onclick = () => { d = null; t.querySelector("#cPrv").innerHTML = ""; t.querySelector("#bPrt").style.display = "none"; };
    t.querySelector("#bApp").onclick = () => { if (!d) make(); const a = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]"); a.unshift(d); localStorage.setItem("gjf_signed_contracts", JSON.stringify(a)); window.renderCEOContracts(t); };
    t.querySelector("#bPrt").onclick = () => { const w = window.open("", "_blank"); w.document.write("<html><body style='padding:25px'>" + t.querySelector("#printableContractDoc").outerHTML + "</body></html>"); w.document.close(); w.print(); };
  };

  document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b && b.textContent.trim() === "Elektronik Sözleşmeler") {
      e.stopImmediatePropagation();
      const box = (b.closest(".modal-content") || document.body).querySelector("div[style*='border']");
      setTimeout(() => window.renderCEOContracts(box), 10);
    }
  }, true);
})();

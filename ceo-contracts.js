(function(){
  function getTier(a){return a<=1000?{i:4,g:1,f:2}:a<=2000?{i:8,g:1,f:2.5}:a<=3000?{i:12,g:0,f:3}:a<=4000?{i:18,g:0,f:3.5}:a<=5000?{i:24,g:0,f:4}:{i:30,g:0,f:5};}
  const L10N={
    ES:{lang:"Español",title:"CONTRATO MARCO DE CRÉDITO COMERCIAL B2B Y EJECUCIÓN LEGAL (2027)",law:"Ley Aplicable: Leyes de Inglaterra y Gales (2027)",secA:"SECCIÓN A — IDENTIDAD DEL PRESTATARIO, DOMICILIOS Y PLAN",n:"Nombre / Empresa:",id:"ID / Pasaporte:",tx:"NIF / RFC:",co:"País:",bz:"Domicilio Comercial:",hm:"Domicilio Oficial:",am:"Crédito e Interés:",pl:"Plan Mensual:",fe:"Comisión Anticipada:",a1:"<b>ARTÍCULO 1 — PARTES:</b> Entre <b>GotAJob FindYourPro Ltd</b> (Inglaterra y Gales) y <b>{cl}</b> (ID: {id}, RFC/NIF: {tx}) en <b>{co}</b>.",a2:"<b>ARTÍCULO 2 — EXENCIÓN B2B (UK 2027):</b> Crédito exclusivamente comercial B2B.",a3:"<b>ARTÍCULO 3 — USO EXCLUSIVO EN PLATAFORMA:</b> Límite de <b>{am}</b> válido solo para ofertas en <b>gotajobfindyourpro.com</b>. Prohibido efectivo o transferencia bancaria.",a4:"<b>ARTÍCULO 4 — COMISIÓN ANTICIPADA ({fr}%):</b> Tarifa no reembolsable de <b>{fe}</b> vía <b>{bk}</b> antes de activar.",a5:"<b>ARTÍCULO 5 — PAGO Y MORA:</b> El Prestatario pagará <b>{pl}</b>. El impago hace exigible la totalidad del saldo más gastos legales.",a6:"<b>ARTÍCULO 6 — COBRO POR ABOGADOS LOCALES:</b> En caso de mora, GotAJob FindYourPro Ltd y los abogados en <b>{co}</b> pueden iniciar acciones judiciales con este contrato firmado.",a7:"<b>ARTÍCULO 7 — LEY APLICABLE:</b> Regido por las <b>Leyes de Inglaterra y Gales (2027)</b> y ejecutable en <b>{co}</b>.",lb:"PRESTAMISTA (GotAJob FindYourPro Ltd)",bb:"FIRMA ELECTRÓNICA DEL PRESTATARIO"},
    FR:{lang:"Français",title:"CONTRAT-CADRE DE CRÉDIT COMMERCIAL B2B ET EXÉCUTION LÉGALE (2027)",law:"Droit Applicable : Lois d'Angleterre et du Pays de Galles (2027)",secA:"SECTION A — IDENTITÉ DE L'EMPRUNTEUR, ADRESSES ET ÉCHÉANCIER",n:"Nom / Société :",id:"Identité / Passeport :",tx:"Numéro Fiscal :",co:"Pays :",bz:"Adresse Pro :",hm:"Domicile Officiel :",am:"Crédit et Taux :",pl:"Plan Mensuel :",fe:"Frais Initiaux :",a1:"<b>ARTICLE 1 — PARTIES :</b> Entre <b>GotAJob FindYourPro Ltd</b> (Angleterre et Pays de Galles) et <b>{cl}</b> (ID : {id}, Fiscal : {tx}) en <b>{co}</b>.",a2:"<b>ARTICLE 2 — EXEMPTION B2B (UK 2027) :</b> Crédit strictement professionnel B2B.",a3:"<b>ARTICLE 3 — USAGE EXCLUSIF PLATEFORME :</b> Limite de <b>{am}</b> valable uniquement sur <b>gotajobfindyourpro.com</b>. Aucun espèce ni virement.",a4:"<b>ARTICLE 4 — FRAIS INITIAUX ({fr}%) :</b> Frais non remboursables de <b>{fe}</b> via <b>{bk}</b>.",a5:"<b>ARTICLE 5 — PAIEMENT ET DÉFAUT :</b> L'Emprunteur paiera <b>{pl}</b>. Tout retard rend le solde exigible plus frais d'avocat.",a6:"<b>ARTICLE 6 — RECOUVREMENT PAR AVOCAT :</b> En cas de défaut, les avocats désignés en <b>{co}</b> sont autorisés à agir en justice.",a7:"<b>ARTICLE 7 — DROIT APPLICABLE :</b> Régie par les <b>Lois d'Angleterre et du Pays de Galles (2027)</b>, exécutoire en <b>{co}</b>.",lb:"PRÊTEUR (GotAJob FindYourPro Ltd)",bb:"SIGNATURE ÉLECTRONIQUE DE L'EMPRUNTEUR"},
    DE:{lang:"Deutsch",title:"B2B-PLATTFORM-KREDIT- UND VOLLSTRECKUNGSVERTRAG (2027)",law:"Anwendbares Recht: Recht von England und Wales (2027)",secA:"ABSCHNITT A — IDENTITÄT DES KREDITNEHMERS, ANSCHRIFTEN & PLAN",n:"Name / Firma:",id:"Ausweis / Pass:",tx:"Steuernummer:",co:"Land:",bz:"Geschäftsadresse:",hm:"Wohnadresse:",am:"Kredit & Zins:",pl:"Monatsplan:",fe:"Vorausgebühr:",a1:"<b>ARTIKEL 1 — PARTEIEN:</b> Zwischen <b>GotAJob FindYourPro Ltd</b> (England und Wales) und <b>{cl}</b> (ID: {id}, Steuer: {tx}) in <b>{co}</b>.",a2:"<b>ARTIKEL 2 — B2B-AUSNAHME (UK 2027):</b> Ausschließlich gewerblicher B2B-Kredit.",a3:"<b>ARTIKEL 3 — PLATTFORMBINDUNG:</b> Limit von <b>{am}</b> gilt nur für Gebote auf <b>gotajobfindyourpro.com</b>. Kein Bargeld, keine Überweisung.",a4:"<b>ARTIKEL 4 — VORAUSGEBÜHR ({fr}%):</b> Nicht erstattungsfähige Gebühr von <b>{fe}</b> über <b>{bk}</b>.",a5:"<b>ARTIKEL 5 — RÜCKZAHLUNG & VERZUG:</b> Zahlung von <b>{pl}</b>. Bei Verzug Gesamtfälligkeit inkl. Anwaltskosten.",a6:"<b>ARTIKEL 6 — ANWALTLICHE VOLLSTRECKUNG:</b> Anwälte in <b>{co}</b> sind zur gerichtlichen Vollstreckung ermächtigt.",a7:"<b>ARTIKEL 7 — RECHT:</b> Unterliegt dem <b>Recht von England und Wales (2027)</b>, vollstreckbar in <b>{co}</b>.",lb:"KREDITGEBER (GotAJob FindYourPro Ltd)",bb:"ELEKTRONISCHE SIGNATUR KREDITNEHMER"},
    IT:{lang:"Italiano",title:"CONTRATTO QUADRO DI CREDITO B2B E TUTELA LEGALE (2027)",law:"Legge Applicabile: Leggi di Inghilterra e Galles (2027)",secA:"SEZIONE A — IDENTITÀ DEL MUTUATARIO, INDIRIZZI E PIANO",n:"Nome / Azienda:",id:"Documento / Passaporto:",tx:"Codice Fiscale / P.IVA:",co:"Paese:",bz:"Sede Legale:",hm:"Residenza Ufficiale:",am:"Credito e Tasso:",pl:"Piano Mensile:",fe:"Spese Anticipate:",a1:"<b>ARTICOLO 1 — PARTI:</b> Tra <b>GotAJob FindYourPro Ltd</b> (Inghilterra e Galles) e <b>{cl}</b> (ID: {id}, P.IVA: {tx}) in <b>{co}</b>.",a2:"<b>ARTICOLO 2 — ESENZIONE B2B (UK 2027):</b> Credito esclusivamente commerciale B2B.",a3:"<b>ARTICOLO 3 — USO PIATTAFORMA:</b> Limite di <b>{am}</b> valido solo su <b>gotajobfindyourpro.com</b>. Vietati contanti o bonifici.",a4:"<b>ARTICOLO 4 — COMMISSIONE ANTICIPATA ({fr}%):</b> Tariffa non rimborsabile di <b>{fe}</b> tramite <b>{bk}</b>.",a5:"<b>ARTICOLO 5 — RIMBORSO E MORA:</b> Pagamento di <b>{pl}</b>. Il ritardo comporta decadenza dal termine e spese legali.",a6:"<b>ARTICOLO 6 — RECUPERO LEGALE:</b> Gli avvocati incaricati in <b>{co}</b> sono autorizzati ad avviare azioni legali.",a7:"<b>ARTICOLO 7 — LEGGE APPLICABILE:</b> Regolato dalle <b>Leggi di Inghilterra e Galles (2027)</b>, esecutivo in <b>{co}</b>.",lb:"FINANZIATORE (GotAJob FindYourPro Ltd)",bb:"FIRMA ELETTRONICA DEL MUTUATARIO"},
    NL:{lang:"Nederlands",title:"B2B-PLATFORM KREDIET- EN RECHTSHANDHAVINGSOVEREENKOMST (2027)",law:"Toepasselijk Recht: Recht van Engeland en Wales (2027)",secA:"SECTIE A — IDENTITEIT KREDIETNEMER, ADRESSEN & PLAN",n:"Naam / Bedrijf:",id:"ID / Paspoort:",tx:"BTW / KvK:",co:"Land:",bz:"Zakelijk Adres:",hm:"Woonadres:",am:"Krediet & Rente:",pl:"Maandplan:",fe:"Voorafgaande Kosten:",a1:"<b>ARTIKEL 1 — PARTIJEN:</b> Tussen <b>GotAJob FindYourPro Ltd</b> (Engeland en Wales) en <b>{cl}</b> (ID: {id}, BTW: {tx}) in <b>{co}</b>.",a2:"<b>ARTIKEL 2 — B2B VRIJSTELLING (UK 2027):</b> Uitsluitend zakelijk B2B-krediet.",a3:"<b>ARTIKEL 3 — PLATFORMGEBRUIK:</b> Limiet van <b>{am}</b> uitsluitend voor biedingen op <b>gotajobfindyourpro.com</b>. Geen contant of overboeking.",a4:"<b>ARTIKEL 4 — VOORAFGAANDE VERGOEDING ({fr}%):</b> Kosten van <b>{fe}</b> vooraf via <b>{bk}</b>.",a5:"<b>ARTIKEL 5 — BETALING & VERZUIM:</b> Betaling van <b>{pl}</b>. Bij verzuim direct opeisbaar incl. juridische kosten.",a6:"<b>ARTIKEL 6 — INVORDERING DOOR ADVOCATEN:</b> Advocaten in <b>{co}</b> zijn gemachtigd gerechtelijke stappen te ondernemen.",a7:"<b>ARTIKEL 7 — RECHT:</b> Beheerst door het <b>Recht van Engeland en Wales (2027)</b>, afdwingbaar in <b>{co}</b>.",lb:"KREDIETVERSTREKKER (GotAJob FindYourPro Ltd)",bb:"ELEKTRONISCHE HANDTEKENING KREDIETNEMER"},
    EN:{lang:"English",title:"MASTER B2B COMMERCIAL PLATFORM CREDIT & LEGAL ENFORCEMENT AGREEMENT (2027)",law:"Governing Law: 2027 Laws of England and Wales",secA:"SECTION A — BORROWER VERIFIED IDENTITY, ADDRESSES & FACILITY SCHEDULE",n:"Borrower Name / Company:",id:"ID / Passport No:",tx:"Tax ID / VAT No:",co:"Country / Jurisdiction:",bz:"Business Address:",hm:"Residential Home Address:",am:"Credit Facility & Interest:",pl:"Monthly Repayment Plan:",fe:"Upfront Arrangement Fee:",a1:"<b>ARTICLE 1 — PARTIES:</b> Between <b>GotAJob FindYourPro Ltd</b> (England & Wales) and <b>{cl}</b> (ID: {id}, Tax ID: {tx}) in <b>{co}</b>.",a2:"<b>ARTICLE 2 — B2B EXEMPTION (2027 UK LAW):</b> Strictly commercial B2B facility.",a3:"<b>ARTICLE 3 — PLATFORM-ONLY RESTRICTION:</b> Limit of <b>{am}</b> valid exclusively for bidding on <b>gotajobfindyourpro.com</b>. Zero cash or wire transfers.",a4:"<b>ARTICLE 4 — UPFRONT FEE ({fr}%):</b> Non-refundable fee of <b>{fe}</b> payable via <b>{bk}</b>.",a5:"<b>ARTICLE 5 — REPAYMENT & DEFAULT:</b> Borrower agrees to pay <b>{pl}</b>. Default triggers immediate acceleration and legal fees.",a6:"<b>ARTICLE 6 — LOCAL COUNSEL ENFORCEMENT:</b> Appointed attorneys in <b>{co}</b> are irrevocably authorized to initiate court recovery.",a7:"<b>ARTICLE 7 — GOVERNING LAW:</b> Governed by the <b>2027 Laws of England and Wales</b>, enforceable in <b>{co}</b>.",lb:"LENDER (GotAJob FindYourPro Ltd)",bb:"BORROWER ELECTRONIC SIGNATURE"}
  };

  function getLang(c){
    const s=String(c||"").toUpperCase();
    if(s.includes("(MX)")||s.includes("(ES)")||s.includes("(AR)")||s.includes("(CO)")||s.includes("(CL)")||s.includes("MEXICO")||s.includes("SPAIN")) return L10N.ES;
    if(s.includes("(FR)")||s.includes("(BE)")||s.includes("(LU)")||s.includes("FRANCE")) return L10N.FR;
    if(s.includes("(DE)")||s.includes("(AT)")||s.includes("(CH)")||s.includes("GERMANY")) return L10N.DE;
    if(s.includes("(IT)")||s.includes("ITALY")) return L10N.IT;
    if(s.includes("(NL)")||s.includes("NETHERLANDS")) return L10N.NL;
    return L10N.EN;
  }

  function buildDoc(d){
    const L=getLang(d.co);
    const f=t=>t.replace(/\{cl\}/g,d.cl).replace(/\{id\}/g,d.idNo).replace(/\{tx\}/g,d.taxNo).replace(/\{co\}/g,d.co).replace(/\{am\}/g,d.am).replace(/\{pl\}/g,d.pl).replace(/\{fr\}/g,d.feeRate).replace(/\{fe\}/g,d.fe).replace(/\{bk\}/g,d.bk);

Set-Location "$HOME\Desktop\workavailable"

@'
(function () {
  function getTier(a) {
    if (a <= 1000) return { i: 4, f: 2 };
    if (a <= 2000) return { i: 8, f: 2.5 };
    if (a <= 3000) return { i: 12, f: 3 };
    if (a <= 4000) return { i: 18, f: 3.5 };
    if (a <= 5000) return { i: 24, f: 4 };
    return { i: 30, f: 5 };
  }

  const L10N = {
    ES: {
      lang: "Español",
      title: "CONTRATO MARCO DE CRÉDITO COMERCIAL B2B Y EJECUCIÓN LEGAL (2027)",
      law: "Ley Aplicable: Leyes de Inglaterra y Gales (2027)",
      secA: "SECCIÓN A — IDENTIDAD DEL PRESTATARIO, DOMICILIOS Y PLAN",
      n: "Nombre / Empresa:", id: "ID / Pasaporte:", tx: "NIF / RFC:", co: "País:", bz: "Domicilio Comercial:", hm: "Domicilio Oficial:", am: "Crédito e Interés:", pl: "Plan Mensual:", fe: "Comisión Anticipada:",
      a1: "<b>ARTÍCULO 1 — PARTES:</b> Entre <b>GotAJob FindYourPro Ltd</b> (Inglaterra y Gales) y <b>{cl}</b> (ID: {id}, RFC/NIF: {tx}) en <b>{co}</b>.",
      a2: "<b>ARTÍCULO 2 — EXENCIÓN B2B (UK 2027):</b> Crédito exclusivamente comercial B2B.",
      a3: "<b>ARTÍCULO 3 — USO EXCLUSIVO EN PLATAFORMA:</b> Límite de <b>{am}</b> válido solo para ofertas en <b>gotajobfindyourpro.com</b>. Prohibido efectivo o transferencia bancaria.",
      a4: "<b>ARTÍCULO 4 — COMISIÓN ANTICIPADA ({fr}%):</b> Tarifa no reembolsable de <b>{fe}</b> vía <b>{bk}</b> antes de activar.",
      a5: "<b>ARTÍCULO 5 — PAGO Y MORA:</b> El Prestatario pagará <b>{pl}</b>. El impago hace exigible el total más gastos legales.",
      a6: "<b>ARTÍCULO 6 — COBRO POR ABOGADOS LOCALES:</b> En caso de mora, GotAJob FindYourPro Ltd y los abogados en <b>{co}</b> pueden iniciar acciones judiciales con este contrato firmado.",
      a7: "<b>ARTÍCULO 7 — LEY APLICABLE:</b> Regido por las <b>Leyes de Inglaterra y Gales (2027)</b> y ejecutable en <b>{co}</b>.",
      lb: "PRESTAMISTA (GotAJob FindYourPro Ltd)", bb: "FIRMA ELECTRÓNICA DEL PRESTATARIO"
    },
    FR: {
      lang: "Français",
      title: "CONTRAT-CADRE DE CRÉDIT COMMERCIAL B2B ET EXÉCUTION LÉGALE (2027)",
      law: "Droit Applicable : Lois d'Angleterre et du Pays de Galles (2027)",
      secA: "SECTION A — IDENTITÉ DE L'EMPRUNTEUR, ADRESSES ET ÉCHÉANCIER",
      n: "Nom / Société :", id: "Identité / Passeport :", tx: "Numéro Fiscal :", co: "Pays :", bz: "Adresse Pro :", hm: "Domicile Officiel :", am: "Crédit et Taux :", pl: "Plan Mensuel :", fe: "Frais Initiaux :",
      a1: "<b>ARTICLE 1 — PARTIES :</b> Entre <b>GotAJob FindYourPro Ltd</b> (Angleterre et Pays de Galles) et <b>{cl}</b> (ID : {id}, Fiscal : {tx}) en <b>{co}</b>.",
      a2: "<b>ARTICLE 2 — EXEMPTION B2B (UK 2027) :</b> Crédit strictement professionnel B2B.",
      a3: "<b>ARTICLE 3 — USAGE EXCLUSIF PLATEFORME :</b> Limite de <b>{am}</b> valable uniquement sur <b>gotajobfindyourpro.com</b>. Aucun espèce ni virement.",
      a4: "<b>ARTICLE 4 — FRAIS INITIAUX ({fr}%) :</b> Frais non remboursables de <b>{fe}</b> via <b>{bk}</b>.",
      a5: "<b>ARTICLE 5 — PAIEMENT ET DÉFAUT :</b> L'Emprunteur paiera <b>{pl}</b>. Tout retard rend le solde exigible plus frais d'avocat.",
      a6: "<b>ARTICLE 6 — RECOUVREMENT PAR AVOCAT :</b> En cas de défaut, les avocats désignés en <b>{co}</b> sont autorisés à agir en justice.",
      a7: "<b>ARTICLE 7 — DROIT APPLICABLE :</b> Régie par les <b>Lois d'Angleterre et du Pays de Galles (2027)</b>, exécutoire en <b>{co}</b>.",
      lb: "PRÊTEUR (GotAJob FindYourPro Ltd)", bb: "SIGNATURE ÉLECTRONIQUE DE L'EMPRUNTEUR"
    },
    DE: {
      lang: "Deutsch",
      title: "B2B-PLATTFORM-KREDIT- UND VOLLSTRECKUNGSRAHMENVERTRAG (2027)",
      law: "Anwendbares Recht: Recht von England und Wales (2027)",
      secA: "ABSCHNITT A — IDENTITÄT DES KREDITNEHMERS, ANSCHRIFTEN & PLAN",
      n: "Name / Firma:", id: "Ausweis / Pass:", tx: "Steuernummer:", co: "Land:", bz: "Geschäftsadresse:", hm: "Wohnadresse:", am: "Kredit & Zins:", pl: "Monatsplan:", fe: "Vorausgebühr:",
      a1: "<b>ARTIKEL 1 — PARTEIEN:</b> Zwischen <b>GotAJob FindYourPro Ltd</b> (England und Wales) und <b>{cl}</b> (ID: {id}, Steuer: {tx}) in <b>{co}</b>.",
      a2: "<b>ARTIKEL 2 — B2B-AUSNAHME (UK 2027):</b> Ausschließlich gewerblicher B2B-Kredit.",
      a3: "<b>ARTIKEL 3 — PLATTFORMBINDUNG:</b> Limit von <b>{am}</b> gilt nur für Gebote auf <b>gotajobfindyourpro.com</b>. Kein Bargeld, keine Überweisung.",
      a4: "<b>ARTIKEL 4 — VORAUSGEBÜHR ({fr}%):</b> Nicht erstattungsfähige Gebühr von <b>{fe}</b> über <b>{bk}</b>.",
      a5: "<b>ARTIKEL 5 — RÜCKZAHLUNG & VERZUG:</b> Zahlung von <b>{pl}</b>. Bei Verzug Gesamtfälligkeit inkl. Anwaltskosten.",
      a6: "<b>ARTIKEL 6 — ANWALTLICHE VOLLSTRECKUNG:</b> Anwälte in <b>{co}</b> sind zur gerichtlichen Vollstreckung ermächtigt.",
      a7: "<b>ARTIKEL 7 — RECHT:</b> Unterliegt dem <b>Recht von England und Wales (2027)</b>, vollstreckbar in <b>{co}</b>.",
      lb: "KREDITGEBER (GotAJob FindYourPro Ltd)", bb: "ELEKTRONISCHE SIGNATUR KREDITNEHMER"
    },
    EN: {
      lang: "English",
      title: "MASTER B2B COMMERCIAL PLATFORM CREDIT & LEGAL ENFORCEMENT AGREEMENT (2027)",
      law: "Governing Law: 2027 Laws of England and Wales",
      secA: "SECTION A — BORROWER VERIFIED IDENTITY, ADDRESSES & FACILITY SCHEDULE",
      n: "Borrower Name / Company:", id: "ID / Passport No:", tx: "Tax ID / VAT No:", co: "Country / Jurisdiction:", bz: "Business Address:", hm: "Residential Home Address:", am: "Credit Facility & Interest:", pl: "Monthly Repayment Plan:", fe: "Upfront Arrangement Fee:",
      a1: "<b>ARTICLE 1 — PARTIES:</b> Between <b>GotAJob FindYourPro Ltd</b> (England & Wales) and <b>{cl}</b> (ID: {id}, Tax ID: {tx}) in <b>{co}</b>.",
      a2: "<b>ARTICLE 2 — B2B EXEMPTION (2027 UK LAW):</b> Strictly commercial B2B facility.",
      a3: "<b>ARTICLE 3 — PLATFORM-ONLY RESTRICTION:</b> Limit of <b>{am}</b> valid exclusively for bidding on <b>gotajobfindyourpro.com</b>. Zero cash or wire transfers.",
      a4: "<b>ARTICLE 4 — UPFRONT FEE ({fr}%):</b> Non-refundable fee of <b>{fe}</b> payable via <b>{bk}</b>.",
      a5: "<b>ARTICLE 5 — REPAYMENT & DEFAULT:</b> Borrower agrees to pay <b>{pl}</b>. Default triggers immediate acceleration and legal fees.",
      a6: "<b>ARTICLE 6 — LOCAL COUNSEL ENFORCEMENT:</b> Appointed attorneys in <b>{co}</b> are irrevocably authorized to initiate court recovery.",
      a7: "<b>ARTICLE 7 — GOVERNING LAW:</b> Governed by the <b>2027 Laws of England and Wales</b>, enforceable in <b>{co}</b>.",
      lb: "LENDER (GotAJob FindYourPro Ltd)", bb: "BORROWER ELECTRONIC SIGNATURE"
    }
  };
  function getLang(c) {
    const s = String(c || "").toUpperCase();
    if (s.includes("(MX)") || s.includes("(ES)") || s.includes("(AR)") || s.includes("(CO)") || s.includes("(CL)") || s.includes("MEXICO") || s.includes("SPAIN")) return L10N.ES;
    if (s.includes("(FR)") || s.includes("(BE)") || s.includes("(LU)") || s.includes("FRANCE")) return L10N.FR;
    if (s.includes("(DE)") || s.includes("(AT)") || s.includes("(CH)") || s.includes("GERMANY")) return L10N.DE;
    return L10N.EN;
  }

  function buildDoc(d) {
    const L = getLang(d.co);
    const f = t => t.replace(/\{cl\}/g, d.cl).replace(/\{id\}/g, d.idNo).replace(/\{tx\}/g, d.taxNo).replace(/\{co\}/g, d.co).replace(/\{am\}/g, d.am).replace(/\{pl\}/g, d.pl).replace(/\{fr\}/g, d.feeRate).replace(/\{fe\}/g, d.fe).replace(/\{bk\}/g, d.bk);
    const wrap = document.createElement("div");
    wrap.id = "printableContractDoc";
    wrap.setAttribute("translate", "no");
    wrap.className = "notranslate";
    wrap.style.cssText = "background:#fff;border:1px solid #0f172a;padding:16px;border-radius:8px;font-family:Georgia,serif;font-size:12.5px;line-height:1.55;color:#0f172a;max-height:350px;overflow-y:auto;";
    wrap.innerHTML =
      "<div style='text-align:center;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:10px;'><b>" + L.title + "</b><br><small>Ref: <b>" + d.no + "</b> | Date: <b>" + d.date + "</b> | Language: <b>" + L.lang + "</b> | " + L.law + "</small></div>" +
      "<table style='width:100%;border-collapse:collapse;margin-bottom:10px;font-size:12px;border:1px solid #0f172a;'>" +
      "<tr style='background:#f1f5f9;'><th colspan='2' style='padding:6px;text-align:left;border-bottom:1px solid #0f172a;'>" + L.secA + "</th></tr>" +
      "<tr><td style='padding:5px;border:1px solid #cbd5e1;width:38%;'><b>" + L.n + "</b></td><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + d.cl + "</b></td></tr>" +
      "<tr><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + L.id + "</b></td><td style='padding:5px;border:1px solid #cbd5e1;'>" + d.idNo + "</td></tr>" +
      "<tr><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + L.tx + "</b></td><td style='padding:5px;border:1px solid #cbd5e1;'>" + d.taxNo + "</td></tr>" +
      "<tr><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + L.co + "</b></td><td style='padding:5px;border:1px solid #cbd5e1;'>" + d.co + "</td></tr>" +
      "<tr><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + L.bz + "</b></td><td style='padding:5px;border:1px solid #cbd5e1;'>" + d.bizAddr + "</td></tr>" +
      "<tr><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + L.hm + "</b></td><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + d.homeAddr + "</b></td></tr>" +
      "<tr><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + L.am + "</b></td><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + d.am + "</b> (0.00% APR)</td></tr>" +
      "<tr><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + L.pl + "</b></td><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + d.pl + "</b></td></tr>" +
      "<tr><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + L.fe + "</b></td><td style='padding:5px;border:1px solid #cbd5e1;'><b>" + d.fe + "</b> (" + d.bk + ")</td></tr></table>" +
      "<p>" + f(L.a1) + "</p><p>" + f(L.a2) + "</p><p>" + f(L.a3) + "</p><p>" + f(L.a4) + "</p><p>" + f(L.a5) + "</p><p>" + f(L.a6) + "</p><p>" + f(L.a7) + "</p>" +
      "<table style='width:100%;border-collapse:collapse;margin-top:10px;font-size:12px;border:1px solid #0f172a;'>" +
      "<tr style='background:#f1f5f9;'><th style='padding:6px;text-align:left;border:1px solid #0f172a;width:50%;'>" + L.lb + "</th><th style='padding:6px;text-align:left;border:1px solid #0f172a;width:50%;'>" + L.bb + "</th></tr>" +
      "<tr><td style='padding:7px;border:1px solid #0f172a;'><b>GotAJob FindYourPro Ltd (UK)</b><br>Authorized: <b>CEO</b> · Sealed</td>" +
      "<td style='padding:7px;border:1px solid #0f172a;'><b>" + d.cl + "</b> (ID: " + d.idNo + ")<br>E-Sign: <span style='font-family:cursive;font-size:14px;color:#1d4ed8;'>" + d.cl + "</span><br>Hash: <code>" + d.hs + "</code></td></tr></table>";
    return wrap.outerHTML;
  }
  window.rejectSavedContract = function (i) {
    const a = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
    if (!a[i]) return;
    a[i].status = "CEO Tarafından Reddedildi";
    localStorage.setItem("gjf_signed_contracts", JSON.stringify(a));
    const t = document.querySelector(".modal-content div[style*='border']") || document.body;
    window.renderCEOContracts(t);
  };

  window.deleteSavedContract = function (i) {
    if (!confirm("Bu sözleşmeyi silmek istiyor musunuz?")) return;
    const a = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
    a.splice(i, 1);
    localStorage.setItem("gjf_signed_contracts", JSON.stringify(a));
    const t = document.querySelector(".modal-content div[style*='border']") || document.body;
    window.renderCEOContracts(t);
  };

  window.renderCEOContracts = function (target) {
    if (!target) return;
    const base = [
      { name: "Mexico", code: "MX", currency: "$" },
      { name: "Spain", code: "ES", currency: "€" },
      { name: "France", code: "FR", currency: "€" },
      { name: "Germany", code: "DE", currency: "€" },
      { name: "United Kingdom", code: "GB", currency: "£" },
      { name: "United States", code: "US", currency: "$" }
    ];
    const all = base.concat((window.EUROPEAN_COUNTRIES || []).filter(c => !base.some(b => b.code === c.code)));
    const opts = all.map(x => "<option value='" + x.name + " (" + x.code + ")'>" + x.name + " (" + x.code + ")</option>").join("");
    const list = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]");
    let draft = null;

    target.innerHTML =
      "<h2>📄 Elektronik Sözleşmeler & Çok Dilli İcra Dosyası (2027 UK Law)</h2>" +
      "<div style='display:grid;grid-template-columns:1fr 1fr;gap:7px;background:#f7f8fa;padding:11px;border-radius:8px;border:1px solid #ddd;margin-bottom:8px;font-size:12px;'>" +
      "<div><b>Borçlu Adı Soyadı / Firma *</b><input id='cCl' placeholder='Carlos Mendez' style='width:100%;padding:6px;' /></div>" +
      "<div><b>Kimlik / Pasaport No *</b><input id='cIdNo' placeholder='P123456789' style='width:100%;padding:6px;' /></div>" +
      "<div><b>Vergi / Sicil No *</b><input id='cTaxNo' placeholder='RFC123456' style='width:100%;padding:6px;' /></div>" +
      "<div><b>Ülke (Sözleşme Dilini Belirler)</b><select id='cCo' style='width:100%;padding:6px;'>" + opts + "</select></div>" +
      "<div><b>İş Yeri Adresi</b><input id='cBizAddr' placeholder='Cadde, No, Şehir' style='width:100%;padding:6px;' /></div>" +
      "<div><b>Resmi Ev Adresi *</b><input id='cHomeAddr' placeholder='Resmi Ev Adresi' style='width:100%;padding:6px;' /></div>" +
      "<div><b>Kredi Tutarı</b><div style='display:flex;gap:4px;'><input id='cAm' type='number' value='1000' style='width:70%;padding:6px;' /><select id='cCu' style='width:30%;padding:6px;'><option>$</option><option>€</option></select></div></div>" +
      "<div><b>Peşin Dosya Masrafı</b><input id='cFe' value='%2 — $20.00' readonly style='width:100%;padding:6px;background:#eaf8ee;font-weight:bold;' /></div>" +
      "<div><b>Taksit (1–60 Ay)</b><div style='display:flex;gap:4px;'><select id='cPt' style='width:65%;padding:6px;'><option value='inst'>Taksitli</option><option value='cash'>Taksitsiz</option></select><input id='cIn' type='number' value='4' min='1' max='60' style='width:35%;padding:6px;' /></div></div>" +
      "<div><b>Aylık Taksit</b><input id='cMo' value='4 x $250.00 / Ay' readonly style='width:100%;padding:6px;background:#eef6ff;border:1px solid #2563eb;font-weight:bold;color:#1d4ed8;' /></div>" +
      "<div style='grid-column:span 2;'><b>Tahsilat Kanalı</b><select id='cBk' style='width:100%;padding:6px;'><option>UK Corporate Bank — Faster Payments / SEPA / SWIFT</option><option>Pending UK Company & Bank Account</option></select></div></div>" +
      "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;'>" +
      "<button type='button' id='bGen' class='btn-outline'>Sözleşme Oluştur</button>" +
      "<button type='button' id='bApp' class='btn-primary'>Elektronik İmzaya Gönder & Arşivle</button>" +
      "<button type='button' id='bCancel' class='btn-outline' style='color:#dc2626;border-color:#dc2626;'>✖ Taslağı İptal Et</button>" +
      "<button type='button' id='bPrt' class='btn-outline' style='display:none;'>🖨️ Yazdır / PDF</button></div>" +
      "<div id='cPrv' style='margin-bottom:10px;'></div>" +
      "<div style='border-top:1px solid #ddd;padding-top:8px;'><b>📁 Arşivlenen Sözleşmeler (" + list.length + ")</b><div id='cArc' style='max-height:150px;overflow-y:auto;margin-top:6px;'></div></div>";

    const arc = target.querySelector("#cArc");
    arc.innerHTML = list.length ? list.map((x, i) => "<div style='background:#f7f8fa;border:1px solid #ddd;padding:7px;margin-bottom:5px;border-radius:6px;font-size:12px;display:flex;justify-content:space-between;align-items:center;'><div><b>" + x.no + "</b> — " + x.cl + " | " + x.co + " | <b>" + x.am + "</b> <span style='color:#2cb34f;'>[" + (x.status || "CEO Onaylı") + "]</span></div><div style='display:flex;gap:4px;'><button type='button' class='btn-outline' style='padding:3px 7px;font-size:11px;' onclick='window.rejectSavedContract(" + i + ")'>Reddet</button><button type='button' class='btn-outline' style='padding:3px 7px;font-size:11px;color:#dc2626;' onclick='window.deleteSavedContract(" + i + ")'>Sil</button></div></div>").join("") : "<small>Henüz sözleşme yok.</small>";

    const am = target.querySelector("#cAm"), cu = target.querySelector("#cCu"), fe = target.querySelector("#cFe"), pt = target.querySelector("#cPt"), ins = target.querySelector("#cIn"), mo = target.querySelector("#cMo"), bk = target.querySelector("#cBk"), co = target.querySelector("#cCo");
    function upd() {
      const v = +am.value || 1000, t = getTier(v), cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || t.i)) : 1;
      fe.value = "%" + t.f + " — " + cu.value + (v * t.f / 100).toFixed(2);
      mo.value = pt.value === "inst" ? cnt + " x " + cu.value + (v / cnt).toFixed(2) + " / Ay" : "Tek Ödeme: " + cu.value + v.toFixed(2);
      if (draft) make();
    }
    am.oninput = () => { const t = getTier(+am.value || 1000); if (pt.value === "inst") ins.value = t.i; upd(); };
    cu.onchange = upd; ins.oninput = upd;
    pt.onchange = () => { ins.disabled = pt.value !== "inst"; if (pt.value !== "inst") ins.value = 1; upd(); };

    function make() {
      const v = +am.value || 1000, t = getTier(v), cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || t.i)) : 1;
      draft = { no: "GJF-UK-" + Date.now().toString().slice(-6), cl: target.querySelector("#cCl").value.trim() || "Verified Borrower", idNo: target.querySelector("#cIdNo").value.trim() || "ID-VERIFIED", taxNo: target.querySelector("#cTaxNo").value.trim() || "TAX-VERIFIED", bizAddr: target.querySelector("#cBizAddr").value.trim() || "N/A", homeAddr: target.querySelector("#cHomeAddr").value.trim() || "Verified Address", co: co.value, am: cu.value + v.toFixed(2), fe: cu.value + (v * t.f / 100).toFixed(2) + " (" + t.f + "%)", feeRate: t.f, pl: pt.value === "inst" ? cnt + "x " + cu.value + (v / cnt).toFixed(2) + "/mo" : "1x " + cu.value + v.toFixed(2), bk: bk.value, date: new Date().toLocaleDateString("en-GB"), status: "CEO Onaylı", hs: "ESIGN-" + Math.random().toString(36).slice(2, 9).toUpperCase() };
      target.querySelector("#cPrv").innerHTML = buildDoc(draft);
      target.querySelector("#bPrt").style.display = "inline-block";
    }

    target.querySelector("#bGen").onclick = make;
    co.onchange = make;
    target.querySelector("#bCancel").onclick = () => { draft = null; target.querySelector("#cPrv").innerHTML = ""; target.querySelector("#bPrt").style.display = "none"; };
    target.querySelector("#bApp").onclick = () => { if (!draft) make(); const a = JSON.parse(localStorage.getItem("gjf_signed_contracts") || "[]"); a.unshift(draft); localStorage.setItem("gjf_signed_contracts", JSON.stringify(a)); alert("Sözleşme seçilen ülkenin dilinde kaydedildi!"); window.renderCEOContracts(target); };
    target.querySelector("#bPrt").onclick = () => { const el = target.querySelector("#printableContractDoc"); if (!el) return; const w = window.open("", "_blank"); w.document.write("<html><body style='padding:30px;'>" + el.outerHTML + "</body></html>"); w.document.close(); w.print(); };
  };

  document.addEventListener("click", function (e) {
    const b = e.target.closest("button");
    if (b && b.textContent.trim() === "Elektronik Sözleşmeler") {
      e.stopImmediatePropagation();
      const m = b.closest(".modal-content") || document.body, t = m.querySelector("div[style*='border:1px solid #ddd']") || m.querySelector("div[style*='border']");
      setTimeout(() => window.renderCEOContracts(t), 20);
    }
  }, true);
})();

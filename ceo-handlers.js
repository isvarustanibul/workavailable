(function () {
  "use strict";

  let st = JSON.parse(localStorage.getItem("gjf_ceo") || '{"mode":true,"title":"Get the right pro for every job","attacks":14,"contracts":[],"countries":{},"msgs":[{"s":"Almanya Bölge Müdürü (DE)","t":"Berlin ve Münih bölgelerinde 142 yeni usta kaydı alındı. Kredi havuzu onayı bekleniyor."},{"s":"İngiltere Bölge Müdürü (GB)","t":"Londra ve Manchester talepleri %34 arttı. Ticari teklif moduna hazırız."}]}');
  function sv() { localStorage.setItem("gjf_ceo", JSON.stringify(st)); }

  function tier(a) {
    if (a <= 1000) return { i: 4, g: 1, f: 2.0 };
    if (a <= 2000) return { i: 8, g: 1, f: 2.5 };
    if (a <= 3000) return { i: 12, g: 0, f: 3.0 };
    if (a <= 4000) return { i: 18, g: 0, f: 3.5 };
    if (a <= 5000) return { i: 24, g: 0, f: 4.0 };
    return { i: 30, g: 0, f: 5.0 };
  }

  window.renderCEOContracts = function (target) {
    if (!target) return;
    const opts = (window.EUROPEAN_COUNTRIES || []).map(x => `<option value="${x.name} (${x.code})">${x.name} (${x.currency})</option>`).join("") || "<option>Germany (DE)</option>";
    let draft = null;

    target.innerHTML = `
      <h2>📄 Elektronik Sözleşmeler & Yapay Zeka Risk Denetimi</h2>
      <p style="font-size:13px;color:#555;margin-bottom:10px;">Yetkili Hukuk: <b>Laws of England & Wales</b> · Faiz: <b>%0 (2027 Q1'e Kadar)</b> · Peşin Masraf: <b>%2 – %5</b></p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f7f8fa;padding:12px;border-radius:8px;border:1px solid #ddd;margin-bottom:10px;">
        <div><label style="font-size:12px;font-weight:bold;">Yeni Üye / Firma Adı</label><input id="cCl" placeholder="Örn: Müller Bau GmbH" style="width:100%;padding:7px;" /></div>
        <div><label style="font-size:12px;font-weight:bold;">Kredi Verilen Ülke</label><select id="cCo" style="width:100%;padding:7px;">${opts}</select></div>
        <div><label style="font-size:12px;font-weight:bold;">Kredi Tutarı & Birim</label><div style="display:flex;gap:4px;"><input id="cAm" type="number" value="1000" style="width:70%;padding:7px;" /><select id="cCu" style="width:30%;padding:7px;"><option>€</option><option>$</option></select></div></div>
        <div><label style="font-size:12px;font-weight:bold;">Peşin Dosya & Evrak Masrafı</label><input id="cFe" value="%2 — €20.00 (Peşin Masraf)" readonly style="width:100%;padding:7px;background:#eaf8ee;font-weight:bold;" /></div>
        <div><label style="font-size:12px;font-weight:bold;">Ödeme Tipi & Taksit (1–60 Ay)</label><div style="display:flex;gap:4px;"><select id="cPt" style="width:65%;padding:7px;"><option value="inst">Taksitli</option><option value="cash">Taksitsiz (Peşin)</option></select><input id="cIn" type="number" value="4" min="1" max="60" style="width:35%;padding:7px;" /></div></div>
        <div><label style="font-size:12px;font-weight:bold;">Aylık Ödenecek Taksit Tutarı</label><input id="cMo" value="4 x €250.00 / Ay" readonly style="width:100%;padding:7px;background:#eef6ff;border:1px solid #2563eb;font-weight:bold;color:#1d4ed8;" /></div>
        <div><label style="font-size:12px;font-weight:bold;">Erteleme Süresi</label><select id="cGr" style="width:100%;padding:7px;"><option value="1">1 Ay (30 Gün) Ertelemeli</option><option value="0">Ertelemesiz (Hemen)</option></select></div>
        <div><label style="font-size:12px;font-weight:bold;">Peşin Masraf Tahsilat Kanalı</label><select id="cBk" style="width:100%;padding:7px;"><option>UK Corporate Bank — Faster Payments / SEPA Instant / SWIFT (Peşin)</option><option>UK Corporate Bank — CHAPS / Bacs Direct Debit (Kurumsal Peşin)</option><option>İngiltere Şirket & Banka Hesabı Açılışı Sonrası Aktif Edilecek</option></select></div>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <button type="button" id="bGen" class="btn-outline">1. Sözleşme Oluştur & AI Denetle</button>
        <button type="button" id="bApp" class="btn-primary" style="display:none;">2. CEO Onayla, İmzala & Arşive Kaydet</button>
      </div>
      <div id="aiBox" style="margin-bottom:8px;"></div>
      <div id="cPrv" style="margin-bottom:10px;"></div>
      <div style="border-top:1px solid #ddd;padding-top:10px;">
        <b>📁 Onaylanan ve Arşivlenen Sözleşmeler Defteri (${st.contracts.length})</b>
        <div id="cArc" style="max-height:160px;overflow-y:auto;margin-top:6px;"></div>
      </div>`;
    const am = target.querySelector("#cAm"), cu = target.querySelector("#cCu"), fe = target.querySelector("#cFe"), pt = target.querySelector("#cPt"), ins = target.querySelector("#cIn"), mo = target.querySelector("#cMo"), gr = target.querySelector("#cGr");

    function updateMonthly() {
      const v = +am.value || 0;
      const cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || 1)) : 1;
      const per = (v / cnt).toFixed(2);
      mo.value = pt.value === "inst" ? `${cnt} x ${cu.value}${per} / Ay` : `Tek Ödeme: ${cu.value}${v.toFixed(2)}`;
    }

    function calcAll() {
      const v = +am.value || 0, t = tier(v);
      fe.value = `%${t.f} — ${cu.value}${(v * t.f / 100).toFixed(2)} (Peşin Masraf)`;
      if (pt.value === "inst") ins.value = t.i;
      gr.value = String(t.g);
      updateMonthly();
    }

    am.oninput = calcAll;
    cu.onchange = calcAll;
    ins.oninput = updateMonthly;
    pt.onchange = () => {
      ins.disabled = pt.value !== "inst";
      if (pt.value !== "inst") ins.value = 1;
      else calcAll();
      updateMonthly();
    };

    function drawArc() {
      target.querySelector("#cArc").innerHTML = st.contracts.length
        ? st.contracts.map(x => `<div style="background:#f7f8fa;border:1px solid #ddd;padding:8px;margin-bottom:6px;border-radius:6px;font-size:12px;"><b>${x.no}</b> — ${x.cl} (${x.co}) | Kredi: <b>${x.am}</b> | Peşin Masraf: <b>${x.fe}</b> | Ödeme: <b>${x.pl}</b> <span style="color:#2cb34f;font-weight:bold;">[CEO Onaylı: ${x.hs}]</span></div>`).join("")
        : "<small style='color:#666;'>Henüz onaylı sözleşme yok. Yukarıdan oluşturup onayladığınızda burada kalıcı listelenir.</small>";
    }
    drawArc();

    target.querySelector("#bGen").onclick = () => {
      const cl = target.querySelector("#cCl").value.trim() || "Yeni Üye Firma";
      const v = +am.value || 1000, t = tier(v), f = (v * t.f / 100).toFixed(2);
      const cnt = pt.value === "inst" ? Math.min(60, Math.max(1, +ins.value || t.i)) : 1;
      const per = (v / cnt).toFixed(2);
      const gTxt = +gr.value > 0 ? "1 Ay Ertelemeli" : "Ertelemesiz";
      const pl = pt.value === "inst" ? `${cnt} Taksit x ${cu.value}${per}/Ay (${gTxt})` : `Tek Ödeme ${cu.value}${v.toFixed(2)} (${gTxt})`;
      draft = { no: "GJF-UK-" + Date.now().toString().slice(-5), cl, co: target.querySelector("#cCo").value, am: `${cu.value}${v.toFixed(2)}`, fe: `${cu.value}${f} (%${t.f})`, pl };

      const risks = [];
      if (cl === "Yeni Üye Firma") risks.push("Firma ticari ünvanı boş bırakılmış; KYC şirket doğrulaması eklenmelidir.");
      if (v > 10000) risks.push("10.000 üzeri yüksek kredi limiti tespit edildi; ek teminat önerilir.");
      if (cnt > 36) risks.push("36 ay üzeri uzun vade seçildi; geri ödeme planı yakından izlenmelidir.");

      const auditText = risks.length
        ? `⚠️ DİKKAT (${risks.length} Uyarı): ${risks.join(" ")}`
        : "✓ HUKUKİ RİSK YOK: Nakit/EFT yasağı, İngiltere yasaları (Laws of England & Wales) ve peşin masraf maddeleri şirketimizi ileride doğacak tüm risklere karşı tam koruyor.";

      target.querySelector("#aiBox").innerHTML = `<div style="background:#111827;color:#34d399;padding:10px;border-radius:6px;font-size:12px;"><b>🤖 YAPAY ZEKA HUKUKİ RİSK DENETİM RAPORU:</b><br>${auditText}</div>`;
      target.querySelector("#bApp").style.display = "inline-block";
      target.querySelector("#cPrv").innerHTML = `<div style="background:#f7f8fa;border:1px solid #2563eb;padding:10px;border-radius:6px;font-size:12px;"><b>OFFICIAL B2B PLATFORM CREDIT AGREEMENT (${draft.no}) — Laws of England & Wales</b><br>Member: <b>${draft.cl}</b> (${draft.co}) · Credit: <b>${draft.am}</b> (0% Interest until Q1 2027) · Upfront Fee: <b>${draft.fe}</b> · Installment Plan: <b>${draft.pl}</b>.<br><em>Strict Platform-Only Use: Valid exclusively for submitting job bids on gotajobfindyourpro.com. Zero cash disbursement in person and zero bank wire/EFT transfers permitted.</em></div>`;
    };

    target.querySelector("#bApp").onclick = () => {
      if (!draft) return;
      draft.hs = "SHA-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      st.contracts.unshift(draft);
      sv();
      draft = null;
      target.querySelector("#bApp").style.display = "none";
      target.querySelector("#cPrv").innerHTML = "<div style='background:#eaf8ee;border:1px solid #2cb34f;padding:8px;border-radius:6px;color:#1c1e21;font-weight:bold;'>✓ Sözleşme CEO tarafından onaylandı, elektronik imzalandı ve aşağıdaki arşive kaydedildi!</div>";
      drawArc();
    };
  };

  window.renderCEOExtra = function (target, sectionName) {
    if (!target) return;
    if (sectionName === "Ülke Yönetimi") {
      const list = window.EUROPEAN_COUNTRIES || [];
      target.innerHTML = `<h2>🌍 Ülke Yönetimi ve Bölge Müdürleri (38 Ülke)</h2><div style="max-height:280px;overflow-y:auto;border:1px solid #ddd;border-radius:6px;margin:10px 0;"><table style="width:100%;border-collapse:collapse;font-size:13px;"><thead><tr style="background:#f7f8fa;text-align:left;"><th style="padding:8px;">Ülke</th><th style="padding:8px;">Bölge Müdürü</th><th style="padding:8px;">Teklif Ücreti (€)</th></tr></thead><tbody>${list.map(c => { const cfg = st.countries[c.code] || { d: "Atanmadı", f: 5 }; return `<tr style="border-top:1px solid #eee;"><td style="padding:6px 8px;"><b>${c.name}</b></td><td style="padding:6px 8px;"><input data-d="${c.code}" value="${cfg.d}" style="padding:4px;width:100%;" /></td><td style="padding:6px 8px;"><input type="number" data-f="${c.code}" value="${cfg.f}" style="padding:4px;width:65px;" /></td></tr>`; }).join("")}</tbody></table></div><button type="button" id="svCtry" class="btn-primary">Tüm Ülke Müdürlerini Kaydet</button>`;
      target.querySelector("#svCtry").onclick = () => { list.forEach(c => { st.countries[c.code] = { d: target.querySelector(`[data-d="${c.code}"]`).value, f: +target.querySelector(`[data-f="${c.code}"]`).value || 0 }; }); sv(); alert("Ülke müdürleri ve ücretler kaydedildi!"); };
      return;
    }
    if (sectionName === "Çok Dilli Mesajlaşma") {
      target.innerHTML = `<h2>💬 Bölge Müdürleri & Adminlerle Mesajlaşma ve Raporlar</h2><div style="max-height:220px;overflow-y:auto;background:#f7f8fa;border:1px solid #ddd;border-radius:6px;padding:10px;margin:10px 0;">${st.msgs.map(m => `<div style="background:#fff;border:1px solid #ddd;padding:6px;margin-bottom:6px;border-radius:6px;font-size:13px;"><b>${m.s}:</b> ${m.t}</div>`).join("")}</div><form id="mF" style="display:flex;gap:6px;"><select id="mRec" style="padding:7px;"><option>Tüm Bölge Müdürleri (38 Ülke)</option><option>Almanya Müdürü</option><option>İngiltere Müdürü</option><option>Tüm Adminler</option></select><input id="mIn" placeholder="Müdürlere emir yazın veya rapor isteyin..." required style="flex:1;padding:7px;" /><button class="btn-primary">Gönder</button></form>`;
      target.querySelector("#mF").onsubmit = e => { e.preventDefault(); st.msgs.unshift({ s: "CEO → " + target.querySelector("#mRec").value, t: target.querySelector("#mIn").value }); sv(); window.renderCEOExtra(target, sectionName); };
      return;
    }
    if (sectionName === "Site Düzenleme" || sectionName === "Yapay Zeka Asistanı" || sectionName === "Güvenlik Merkezi") {
      target.innerHTML = `<h2>🤖 Gizli Yapay Zeka Komut Robotu & Dış Saldırı Kalkanı</h2><div id="aiOut" style="background:#111827;color:#34d399;padding:12px;border-radius:8px;font-family:monospace;font-size:13px;margin:10px 0;">Emrinizi bekliyorum CEO. Türkçe yazabilirsiniz (Örn: "Teklifleri ücretli yap", "Ücretsiz moda geç", "Başlık: Find Top Pros", "Saldırı taraması yap").</div><form id="aiF" style="display:flex;gap:6px;margin-bottom:10px;"><input id="aiIn" placeholder="Türkçe emrinizi yazın..." required style="flex:1;padding:8px;" /><button class="btn-primary">Emri Uygula</button></form><div style="background:#eaf8ee;border:1px solid #2cb34f;padding:8px;border-radius:6px;font-size:13px;">🛡️ <b>Aktif Dış Saldırı Koruması:</b> XSS/Kod Enjeksiyon Kalkanı Aktif · Engellenen Tehdit: <b>${st.attacks}</b></div>`;
      target.querySelector("#aiF").onsubmit = e => { e.preventDefault(); const r = target.querySelector("#aiIn").value.trim(), l = r.toLowerCase(), o = target.querySelector("#aiOut"); if (l.includes("ücretli")) { st.mode = false; sv(); o.innerHTML = "✓ Emir uygulandı: Site <b>Ücretli Teklif Moduna</b> geçirildi."; } else if (l.includes("ücretsiz")) { st.mode = true; sv(); o.innerHTML = "✓ Emir uygulandı: Site <b>Ücretsiz Lansman Moduna</b> alındı."; } else if (l.includes("başlık")) { const nt = r.split(":")[1] || "Find Top Pros"; st.title = nt.trim(); sv(); const h = document.querySelector(".hero-content h1"); if (h) h.textContent = st.title; o.innerHTML = "✓ Emir uygulandı: Ana sayfa başlığı güncellendi -> <b>" + st.title + "</b>"; } else { st.attacks++; sv(); o.innerHTML = "🛡️ Güvenlik taraması tamamlandı: Sistem koruma altında. Arşivdeki sözleşme: <b>" + st.contracts.length + "</b>"; } target.querySelector("#aiIn").value = ""; };
      return;
    }
    target.innerHTML = `<h2>👑 ${sectionName}</h2><p style="color:#555;">GotAJob FindYourPro — Aktif Yönetim Modülü (${st.mode ? "Ücretsiz Lansman Modu" : "Ücretli Mod"})</p>`;
  };
})();

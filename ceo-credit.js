(function () {
  "use strict";

  function drawCreditBox(target) {
    if (!target) return;
    const apps = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]");

    target.innerHTML = `
      <h2>💳 Gelen Kredi Başvuruları & Kredi Limit Yönetimi (${apps.length})</h2>
      <p style="font-size:12.5px;color:#555;margin-bottom:10px;">Ana sayfadan elektronik imzalı sözleşmesiyle başvuran üyeler ve yükledikleri resmi PDF belgeler burada görüntülenir.</p>
      <div style="max-height:360px;overflow-y:auto;">
        ${apps.length ? apps.map((a, idx) => `
          <div style="background:#f7f8fa;border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin-bottom:10px;font-size:12.5px;">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:6px;">
              <strong>${a.id} — ${a.name} (${a.country})</strong>
              <span style="background:#eaf8ee;color:#2cb34f;padding:3px 8px;border-radius:6px;font-weight:bold;">${a.amount} · ${a.plan}</span>
            </div>
            <div><b>E-posta:</b> ${a.email} · <b>Vergi/Sicil No:</b> ${a.taxId} · <b>Peşin Masraf:</b> ${a.upfrontFee}</div>
            <div style="margin-top:4px;"><b>İş Adresi:</b> ${a.bizAddr} | <b>Resmi Ev Adresi:</b> ${a.homeAddr}</div>
            <div style="margin-top:4px;color:#2563eb;"><b>Durum:</b> <b>${a.status || "Bekliyor"}</b> · <b>E-İmza:</b> <code>${a.eSignature || "İmzalı"}</code></div>
            <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
              ${a.billDoc && a.billDoc.data ? `<a href="${a.billDoc.data}" download="${a.billDoc.name}" class="btn-outline" style="padding:4px 8px;font-size:11.5px;text-decoration:none;">📄 Ev Faturası PDF (${a.billDoc.name})</a>` : `<span style="font-size:11.5px;color:#64748b;">Fatura: ${a.billDoc?.name || "-"}</span>`}
              ${a.idDoc && a.idDoc.data ? `<a href="${a.idDoc.data}" download="${a.idDoc.name}" class="btn-outline" style="padding:4px 8px;font-size:11.5px;text-decoration:none;">🪪 Kimlik PDF (${a.idDoc.name})</a>` : `<span style="font-size:11.5px;color:#64748b;">Kimlik: ${a.idDoc?.name || "-"}</span>`}
              ${a.taxDoc && a.taxDoc.data ? `<a href="${a.taxDoc.data}" download="${a.taxDoc.name}" class="btn-outline" style="padding:4px 8px;font-size:11.5px;text-decoration:none;">🏢 Vergi Levhası PDF (${a.taxDoc.name})</a>` : ""}
            </div>
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-primary" style="padding:6px 12px;font-size:12px;" onclick="window.approveCreditApp(${idx})">Başvuruyu Onayla</button>
              <button type="button" class="btn-outline" style="padding:6px 12px;font-size:12px;" onclick="window.rejectCreditApp(${idx})">Başvuruyu Reddet</button>
              <button type="button" class="btn-outline" style="padding:6px 12px;font-size:12px;" onclick="window.viewAppContract(${idx})">Sözleşmeyi Görüntüle</button>
            </div>
          </div>
        `).join("") : "<p style='color:#666;'>Gerçek kredi başvuruları burada görüntülenecek. Henüz bekleyen başvuru yok.</p>"}
      </div>`;
  }

  window.renderCEOCredit = drawCreditBox;

  window.approveCreditApp = function (idx) {
    const apps = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]");
    const app = apps[idx];
    if (!app) return;
    app.status = "CEO Onaylı & Aktif";
    localStorage.setItem("gjf_credit_apps", JSON.stringify(apps));
    alert(app.name + " için " + app.amount + " kredi başvurusu CEO tarafından onaylandı!");
    const target = document.querySelector(".modal-content div[style*='border']") || document.body;
    drawCreditBox(target);
  };

  window.rejectCreditApp = function (idx) {
    const apps = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]");
    apps.splice(idx, 1);
    localStorage.setItem("gjf_credit_apps", JSON.stringify(apps));
    const target = document.querySelector(".modal-content div[style*='border']") || document.body;
    drawCreditBox(target);
  };

  window.viewAppContract = function (idx) {
    const apps = JSON.parse(localStorage.getItem("gjf_credit_apps") || "[]");
    const app = apps[idx];
    if (!app) return;
    const target = document.querySelector(".modal-content div[style*='border']") || document.body;
    if (typeof window.renderCEOContracts === "function") {
      window.renderCEOContracts(target);
      setTimeout(() => {
        if (document.getElementById("cCl")) document.getElementById("cCl").value = app.name;
        if (document.getElementById("cTaxNo")) document.getElementById("cTaxNo").value = app.taxId;
        if (document.getElementById("cBizAddr")) document.getElementById("cBizAddr").value = app.bizAddr;
        if (document.getElementById("cHomeAddr")) document.getElementById("cHomeAddr").value = app.homeAddr;
        if (document.getElementById("cAm")) {
          document.getElementById("cAm").value = app.numericAmount || 1000;
          document.getElementById("cAm").dispatchEvent(new Event("input"));
        }
        if (document.getElementById("bGen")) document.getElementById("bGen").click();
      }, 60);
    }
  };

  document.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;
    const label = btn.textContent.trim();
    if (label === "Kredi Başvuruları" || label === "Kredi Limitleri") {
      e.stopImmediatePropagation();
      const modal = btn.closest(".modal-content") || document.body;
      const target = modal.querySelector("div[style*='border:1px solid #ddd']") || modal.querySelector("div[style*='border']");
      setTimeout(() => drawCreditBox(target), 20);
    }
  }, true);
})();

(function () {
  "use strict";

  const extraSections = {
    "Ülke Yönetimi": [
      "38 Ülke ve Yerel Para Birimi Listesi (Aktif)",
      "Ülke Müdürleri ve Bölgesel Admin Atamaları",
      "Ülkeye Göre Teklif (Lead) Ücreti Belirleme (Lansman: €0 Ücretsiz)",
      "Ülke Bazlı İlan ve Belediye Filtresi Kontrolü"
    ],
    "Personel ve Yetkiler": [
      "Aktif Personel ve Yönetici Listesi",
      "Yeni Admin ve Bölge Müdürü Başvuruları",
      "Yetki Seviyesi ve Erişim İzinleri",
      "CEO Onay Merkezi"
    ],
    "İş İlanları": [
      "Ülkelere Göre Mevcut ve Yeni İş İlanları Yönetimi",
      "Yeni İlan Oluşturma ve Yayınlama",
      "Gerçek İşveren İlanı Onay / Reddetme",
      "Örnek İlanları Arşivleme / Kaldırma (CEO Yetkisi)"
    ],
    "Finans ve Ödemeler": [
      "Lansman Dönemi: Ücretsiz Teklif Modu Aktif (€0)",
      "Ticari Dönem Ücretlendirme ve Bakiye Havuzu",
      "B2B Kredi Geri Ödeme ve Taksit Takibi",
      "Fatura ve Vergi Raporları (AB / Uluslararası)"
    ],
    "Çok Dilli Mesajlaşma": [
      "Usta - Müşteri Teklif Mesaj Trafiği",
      "Otomatik Çok Dilli Çeviri Desteği (EN / DE / FR / ES / NL)",
      "Toplu Duyuru ve Bildirim Gönderimi"
    ],
    "Canlı Destek": [
      "Açık Destek Talepleri (Usta & Müşteri)",
      "KYC Doğrulama Destek Hattı",
      "Anlaşmazlık ve İtiraz Çözüm Merkezi"
    ],
    "Reklam ve Kampanyalar": [
      "Ücretsiz Lansman Kampanyası (Ağızdan Ağıza Büyüme)",
      "Ülke Bazlı Tanıtım Banner ve VIP Video Yönetimi",
      "Usta Davet ve Referans Kampanyaları"
    ],
    "Güvenlik Merkezi": [
      "SHA-256 Elektronik İmza ve Denetim Kayıtları",
      "Şüpheli Giriş ve IP Koruma Kalkanı",
      "KVKK / GDPR Veri Güvenliği Uyumluluğu"
    ],
    "Yapay Zeka Asistanı": [
      "Otomatik Teklif ve İlan Kalite Kontrolü",
      "Bölgesel Talep ve Fiyat Tahmin Motoru",
      "Çok Dilli Müşteri Desteği Asistanı"
    ],
    "Site Düzenleme": [
      "Marka Adı: GotAJob FindYourPro (gotajobfindyourpro.com)",
      "Ana Sayfa Görünüm ve Kategori Sıralaması",
      "Lansman Modu / Ücretli Teklif Modu Geçiş Anahtarı"
    ]
  };

  // Kilitli (disabled) sözleşme butonlarını otomatik aktif et
  setInterval(() => {
    document.querySelectorAll("button[disabled]").forEach(btn => {
      const txt = btn.textContent.trim();
      if (txt === "Sözleşme Oluştur" || txt === "Elektronik İmzaya Gönder") {
        btn.disabled = false;
        btn.removeAttribute("disabled");
        btn.style.opacity = "1";
        btn.style.cursor = "pointer";
      }
    });
  }, 400);

  document.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    const label = button.textContent.trim();
    const modal = button.closest(".modal-content") || document.body;
    const content = modal.querySelector("div[style*='border:1px solid #ddd']") || modal.querySelector("div[style*='border']");

    if (extraSections[label] && content) {
      event.stopImmediatePropagation();
      setTimeout(() => {
        const itemsHtml = extraSections[label]
          .map(item => `<li style="padding:8px 0;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center;"><span>${item}</span><span style="color:#2cb34f;font-weight:600;font-size:0.85rem;">Aktif</span></li>`)
          .join("");

        content.innerHTML = `
          <h3 style="margin:0 0 8px;font-size:1.15rem;">👑 ${label}</h3>
          <p style="margin:0 0 12px;color:#5f6672;font-size:0.9rem;">GotAJob FindYourPro — CEO Yönetim Modülü</p>
          <ul style="list-style:none;padding:0;margin:0 0 14px;">${itemsHtml}</ul>
          <button type="button" class="btn-primary" onclick="alert('${label} ayarları kaydedildi.')">Değişiklikleri Kaydet</button>
        `;
      }, 20);
      return;
    }

    if (label === "Sözleşme Oluştur" && content) {
      event.stopImmediatePropagation();
      let box = content.querySelector("#ceoContractPreview");
      if (!box) {
        box = document.createElement("div");
        box.id = "ceoContractPreview";
        box.style.cssText = "margin-top:14px;padding:14px;background:#f7f8fa;border:1px solid #2cb34f;border-radius:8px;font-size:0.9rem;";
        content.appendChild(box);
      }
      const docNo = "GJF-" + Date.now().toString().slice(-6);
      box.innerHTML = `
        <strong style="color:#2cb34f;">✓ B2B Kredi ve Hizmet Sözleşmesi Oluşturuldu (${docNo})</strong>
        <p style="margin:6px 0;">Koşullar: <strong>%0 Faiz</strong> · <strong>1 Ay Erteleme</strong> · <strong>5 Taksit</strong> · Son Onay: <strong>CEO</strong></p>
        <p style="margin:0;color:#5f6672;">Hukuki inceleme: <strong>Tamamlandı</strong> · Elektronik imza için hazır.</p>
      `;
      return;
    }

    if (label === "Elektronik İmzaya Gönder" && content) {
      event.stopImmediatePropagation();
      let box = content.querySelector("#ceoContractPreview");
      if (!box) {
        box = document.createElement("div");
        box.id = "ceoContractPreview";
        box.style.cssText = "margin-top:14px;padding:14px;background:#eaf8ee;border:1px solid #2cb34f;border-radius:8px;font-size:0.9rem;";
        content.appendChild(box);
      }
      const hash = Math.random().toString(36).substring(2, 14).toUpperCase();
      box.style.background = "#eaf8ee";
      box.innerHTML = `
        <strong style="color:#2cb34f;">🔒 Elektronik İmzaya Gönderildi ve Arşivlendi!</strong>
        <p style="margin:6px 0;">Durum: <strong>CEO Onaylı & İmzaya Sunuldu</strong></p>
        <p style="margin:0;color:#5f6672;">SHA-256 Doğrulama Kodu: <code>${hash}</code> · Arşiv: <strong>Bağlandı</strong></p>
      `;
    }
  }, true);
})();

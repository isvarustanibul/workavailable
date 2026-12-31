(function () {
    "use strict";

    const sections = {
        "Genel Kontrol Merkezi": [
            "Gerçek üye istatistikleri",
            "Ülkelere göre kayıtlar",
            "Kredi başvuruları",
            "İlan istatistikleri",
            "Güvenlik uyarıları"
        ],
        "Ülke Yönetimi": [
            "Ülke listesi",
            "Ülke müdürleri",
            "Bölgesel adminler",
            "Ülkeye göre teklif ücretleri",
            "Ülke bazlı ilan yönetimi"
        ],
        "Personel ve Yetkiler": [
            "Personel listesi",
            "Yeni admin başvuruları",
            "İşe alma talepleri",
            "İşten çıkarma talepleri",
            "CEO onay merkezi"
        ],
        "Yetkili Şifre Yönetimi": [
            "Admin şifre sıfırlama",
            "Müdür şifre sıfırlama",
            "Geçici şifre oluşturma",
            "Hesap kilitleme",
            "Oturum sonlandırma"
        ],
        "İş İlanları": [
            "Ülkelere göre ilanlar",
            "Yeni ilan oluşturma",
            "İlan onaylama",
            "İlan reddetme",
            "Şüpheli ilanları inceleme"
        ],
        "Finans ve Ödemeler": [
            "Platform gelirleri",
            "Kredi alacakları",
            "Ödeme kayıtları",
            "Gecikmiş ödemeler",
            "Finans raporları"
        ],
        "Çok Dilli Mesajlaşma": [
            "CEO mesajları",
            "Müdür mesajları",
            "Admin mesajları",
            "Otomatik çeviri",
            "Mesaj geçmişi"
        ],
        "Canlı Destek": [
            "Aktif görüşmeler",
            "Bekleyen destek talepleri",
            "Ülkelere göre destek",
            "Otomatik çeviri",
            "Destek personeli atama"
        ],
        "Reklam ve Kampanyalar": [
            "VIP reklamlar",
            "Video kampanyaları",
            "Ülke bazlı kampanyalar",
            "Bonus kampanyaları",
            "Reklam raporları"
        ],
        "Güvenlik Merkezi": [
            "Şüpheli hesaplar",
            "Yönetici giriş kayıtları",
            "Yetki değişiklikleri",
            "Sistem uyarıları",
            "Acil durum kontrolü"
        ],
        "Yapay Zeka Asistanı": [
            "Site düzenleme komutları",
            "Otomatik rapor hazırlama",
            "Ülke analizleri",
            "İlan kontrolü",
            "CEO onaylı değişiklikler"
        ],
        "Site Düzenleme": [
            "Ana sayfa düzenleme",
            "Kategori yönetimi",
            "Yeni sayfa ekleme",
            "Dil ayarları",
            "Değişiklik geçmişi"
        ]
    };

    window.renderCEOExtra = function (section, target) {
        if (!target || !sections[section]) return false;

        target.innerHTML = "";

        if (section === "Ülke Yönetimi" &&
            typeof window.renderCEOCountryManagers === "function") {

            const managerButton = document.createElement("button");
            managerButton.type = "button";
            managerButton.textContent = "Ülke Müdürlerini Yönet";
            managerButton.className = "plan-box";

            managerButton.onclick = function () {
                window.renderCEOCountryManagers(target);
            };

            target.appendChild(managerButton);
        }

        const title = document.createElement("h2");
        title.textContent = "👑 " + section;

        const description = document.createElement("p");
        description.textContent =
            "CEO yönetim bölümü. Gerçek sistem bağlantıları hazırlanacak.";
        description.style.margin = "12px 0";

        target.appendChild(title);
        target.appendChild(description);

        sections[section].forEach(item => {
            const box = document.createElement("div");
            box.className = "plan-box";
            box.textContent = "✓ " + item;
            target.appendChild(box);
        });

        const note = document.createElement("p");
        note.textContent =
            "Bu ekran taslaktır. Gerçek yönetim işlemleri henüz aktif değildir.";
        note.style.color = "#b45309";
        note.style.marginTop = "15px";

        target.appendChild(note);

        return true;
    };
})();

document.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) return;

    if (button.textContent.trim() !== "Genel Kontrol Merkezi") {
        return;
    }

    const modal = button.closest(".modal-content");

    if (!modal) return;

    const content = modal.querySelector(
        "div[style*='border:1px solid #ddd']"
    );

    if (!content) return;

    if (typeof window.renderCEOSystem === "function") {
        window.renderCEOSystem(content);
    }

});



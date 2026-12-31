(function () {
    "use strict";

    const ceoSections = [
        "Genel Kontrol Merkezi",
        "Gerçek Üye Yönetimi",
        "Kredi Başvuruları",
        "Kredi Limitleri",
        "Elektronik Sözleşmeler",
        "Ülke Yönetimi",
        "Personel ve Yetkiler",
        "Yetkili Şifre Yönetimi",
        "İş İlanları",
        "Finans ve Ödemeler",
        "Çok Dilli Mesajlaşma",
        "Canlı Destek",
        "Reklam ve Kampanyalar",
        "Güvenlik Merkezi",
        "Yapay Zeka Asistanı",
        "Site Düzenleme"
    ];

    window.openCEOPrototype = function() {
        const root = document.getElementById("modalRoot");

        if (!root) {
            alert("CEO panel alanı bulunamadı.");
            return;
        }

        root.innerHTML = "";

        const overlay = document.createElement("div");
        overlay.className = "modal-overlay";

        const panel = document.createElement("div");
        panel.className = "modal-content";
        panel.style.maxWidth = "1100px";

        const title = document.createElement("h2");
        title.textContent = "👑 CEO Kontrol Merkezi";

        const info = document.createElement("p");
        info.textContent = "İş Var Ustanı Bul | CEO Yönetim Taslağı";

        const menu = document.createElement("div");
        menu.style.cssText =
            "display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:20px;";

        const content = document.createElement("div");
        content.style.cssText =
            "margin-top:20px;padding:20px;border:1px solid #ddd;border-radius:10px;";

        const close = document.createElement("button");
        close.textContent = "Kapat";
        close.className = "btn-outline";
        close.onclick = () => root.innerHTML = "";

        ceoSections.forEach(section => {
            const button = document.createElement("button");
            button.textContent = section;
            button.className = "btn-outline";

          button.onclick = () => {

    if (section === "Genel Kontrol Merkezi") {
        if (typeof window.renderCEOSystem === "function") {
            window.renderCEOSystem(content);
            return;
        }
    }

    content.innerHTML = "";

        if (section === "Personel ve Yetkiler" &&
            typeof window.renderCEOAccess === "function") {
            window.renderCEOAccess(content);
            return;
        }

        if (section === "Yetkili Şifre Yönetimi" &&
            typeof window.renderCEOPassword === "function") {
            window.renderCEOPassword(content);
            return;
        }

        if (section === "Ülke Yönetimi" &&
            typeof window.renderCEOCountries === "function") {
            window.renderCEOCountries(content);
            return;
        }

    if (section === "Gerçek Üye Yönetimi") {
        if (typeof window.renderCEOMembers === "function") {
            window.renderCEOMembers(content);
        } else {
            content.textContent = "Üye yönetimi modülü bulunamadı.";
        }
        return;
    }

    if (section === "Kredi Başvuruları" ||
        section === "Kredi Limitleri") {

        if (typeof window.renderCEOCredit === "function") {
            window.renderCEOCredit(content);
        } else {
            content.textContent = "Kredi yönetimi modülü bulunamadı.";
        }
        return;
    }

    if (section === "Elektronik Sözleşmeler") {
        if (typeof window.renderCEOContracts === "function") {
            window.renderCEOContracts(content);
        } else {
            content.textContent = "Sözleşme modülü bulunamadı.";
        }
        return;
    }

    if (typeof window.renderCEOExtra === "function" &&
    window.renderCEOExtra(section, content)) {
    return;
}

content.textContent = section + " bölümü henüz hazırlanmadı.";
};  

            menu.appendChild(button);
        });

        panel.appendChild(close);
        panel.appendChild(title);
        panel.appendChild(info);
        panel.appendChild(menu);
        panel.appendChild(content);
        overlay.appendChild(panel);
        root.appendChild(overlay);
    }

    
})();




document.addEventListener("DOMContentLoaded", function () {

    document.addEventListener("click", function (event) {

        const button = event.target.closest("button");
        if (!button) return;

        const section = button.textContent.trim();

        const content = document.querySelector(
            ".modal-content div[style*='border:1px solid #ddd']"
        );

        if (!content) return;

        if (typeof window.renderCEOExtra === "function") {
            window.renderCEOExtra(section, content);
        }

    });

});







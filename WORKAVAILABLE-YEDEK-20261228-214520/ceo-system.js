(function () {
    "use strict";

    window.renderCEOSystem = function (target) {
        if (!target) return;

        const countries = window.EUROPEAN_COUNTRIES || [];
        const trades = window.TRADE_CATEGORIES || [];

        const modules = [
            ["Üye Yönetimi", typeof window.renderCEOMembers === "function"],
            ["Kredi Yönetimi", typeof window.renderCEOCredit === "function"],
            ["Elektronik Sözleşmeler", typeof window.renderCEOContracts === "function"],
            ["Ek CEO Bölümleri", typeof window.renderCEOExtra === "function"]
        ];

        target.innerHTML = "";

        const title = document.createElement("h2");
        title.textContent = "👑 CEO Genel Kontrol Merkezi";

        const info = document.createElement("p");
        info.textContent = "Platform teknik durum ve sistem kontrol ekranı";

        target.appendChild(title);
        target.appendChild(info);

        const stats = [
            ["Tanımlı Ülkeler", countries.length],
            ["Hizmet Kategorileri", trades.length],
            ["Gerçek Üyeler", "Veritabanı bağlı değil"],
            ["Gerçek İlanlar", "Veritabanı bağlı değil"]
        ];

        stats.forEach(([name, value]) => {
            const box = document.createElement("div");
            box.className = "plan-box";
            box.style.marginTop = "10px";
            box.textContent = name + ": " + value;
            target.appendChild(box);
        });

        const heading = document.createElement("h3");
        heading.textContent = "Sistem Modülleri";
        heading.style.marginTop = "20px";
        target.appendChild(heading);

        modules.forEach(([name, active]) => {
            const box = document.createElement("div");
            box.className = "plan-box";
            box.textContent =
                name + ": " + (active ? "Kod yüklendi" : "Modül bulunamadı");
            target.appendChild(box);
        });

        const warning = document.createElement("p");
        warning.textContent =
            "Bu ekran yalnızca teknik kontrolleri gösterir. Gerçek kullanıcı ve finans verileri henüz bağlı değildir.";
        warning.style.marginTop = "15px";
        warning.style.color = "#b45309";
        target.appendChild(warning);
    };
})();

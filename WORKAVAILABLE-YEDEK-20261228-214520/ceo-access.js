(function () {
    "use strict";

    const key = "workavailable_country_managers";

    function load() {
        try {
            return JSON.parse(localStorage.getItem(key)) || {};
        } catch (error) {
            return {};
        }
    }

    window.renderCEOAccess = function (target) {
        if (!target) return;

        const countries = window.EUROPEAN_COUNTRIES || [];
        const managers = load();

        const managerCount = Object.keys(managers).length;
        console.log("CEO Yönetici Kayıt Sayısı:", managerCount);

        target.innerHTML = "";

        const recordInfo = document.createElement("p");
        recordInfo.textContent =
            "Tarayıcıda kayıtlı yönetici sayısı: " +
            Object.keys(managers).length;
        target.appendChild(recordInfo);

        const title = document.createElement("h2");
        title.textContent = "👑 CEO Personel Erişim Yönetimi";
        target.appendChild(title);

        const notice = document.createElement("p");
        notice.textContent =
            "Bu ekran yerel yetki planlarını yönetir. Gerçek giriş erişimini değiştirmez.";
        target.appendChild(notice);

        let count = 0;

        countries.forEach(function (country) {
            const manager = managers[country.code];

            if (!manager || !manager.name) return;

            count++;

            const box = document.createElement("div");
            box.className = "plan-box";
            box.style.marginTop = "12px";

            const heading = document.createElement("h3");
            heading.textContent = country.name + " - " + manager.name;

            const email = document.createElement("p");
            email.textContent = "E-posta: " + (manager.email || "Belirtilmedi");

            const role = document.createElement("p");
            role.textContent =
                "Görev: " +
                (manager.role === "regional"
                    ? "Bölgesel Yönetici"
                    : "Ülke Müdürü");

            const status = document.createElement("p");

            const toggle = document.createElement("button");
            toggle.type = "button";

            function update() {
                const active = manager.status === "active";

                status.textContent =
                    "Yetki planı: " + (active ? "Aktif" : "Pasif");

                toggle.textContent =
                    active ? "Pasif Yap" : "Aktif Yap";

                toggle.style.background =
                    active ? "#dc2626" : "#16a34a";

                toggle.style.color = "white";
                toggle.style.padding = "8px 12px";
                toggle.style.border = "none";
                toggle.style.borderRadius = "6px";
            }

            toggle.onclick = function () {
                const next = manager.status === "active"
                    ? "passive"
                    : "active";

                const updated = Object.assign({}, managers, {
                    [country.code]: Object.assign({}, manager, {
                        status: next
                    })
                });

                try {
                    localStorage.setItem(key, JSON.stringify(updated));
                    manager.status = next;
                    update();
                    alert("Yetki planı güncellendi.");
                } catch (error) {
                    alert("Kayıt başarısız.");
                }
            };

            update();

            box.appendChild(heading);
            box.appendChild(email);
            box.appendChild(role);
            box.appendChild(status);
            box.appendChild(toggle);

            target.appendChild(box);
        });

        if (count === 0) {
            const empty = document.createElement("p");
            empty.textContent = "Henüz kayıtlı yönetici bulunmuyor.";
            target.appendChild(empty);
        }
    };
})();



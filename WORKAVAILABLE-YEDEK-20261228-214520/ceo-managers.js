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

    window.renderCEOCountryManagers = function (target) {
        if (!target) return;

        const countries = window.EUROPEAN_COUNTRIES || [];
        const saved = load();

        target.innerHTML = "";

        const title = document.createElement("h2");
        title.textContent = "👑 Ülke Müdürleri ve Bölgesel Yöneticiler";
        target.appendChild(title);

        countries.forEach(function (country) {

            const box = document.createElement("div");
            box.className = "plan-box";
            box.style.marginTop = "12px";

            const heading = document.createElement("h3");
            heading.textContent = country.name;

            const name = document.createElement("input");
            name.placeholder = "Ülke müdürü adı";

            const email = document.createElement("input");
            email.type = "email";
            email.placeholder = "E-posta adresi";

            const region = document.createElement("input");
            region.placeholder = "Bölge / şehir";

            const regionalManager = document.createElement("input");
            regionalManager.placeholder = "Bölgesel yönetici adı";

            const current = saved[country.code] || {};

            name.value = current.name || "";
            email.value = current.email || "";
            region.value = current.region || "";
            regionalManager.value = current.regionalManager || "";

            [name, email, region, regionalManager].forEach(function (input) {
                input.style.display = "block";
                input.style.margin = "8px 0";
                input.style.padding = "8px";
                input.style.width = "90%";
                box.appendChild(input);
            });

            const save = document.createElement("button");
            save.type = "button";
            save.textContent = "Yöneticileri Kaydet";

            save.onclick = function () {
                const updated = Object.assign({}, saved, {
                    [country.code]: {
                        name: name.value.trim(),
                        email: email.value.trim(),
                        region: region.value.trim(),
                        regionalManager: regionalManager.value.trim()
                    }
                });

                try {
                    localStorage.setItem(key, JSON.stringify(updated));
                    Object.assign(saved, updated);
                    alert("Yönetici bilgileri kaydedildi.");
                } catch (error) {
                    alert("Kayıt başarısız.");
                }
            };

            const remove = document.createElement("button");
            remove.type = "button";
            remove.textContent = "Kaydı Sil";
            remove.style.marginLeft = "8px";

            remove.onclick = function () {
                if (!confirm("Bu ülkenin yönetici kaydı silinsin mi?")) return;

                const updated = Object.assign({}, saved);
                delete updated[country.code];

                try {
                    localStorage.setItem(key, JSON.stringify(updated));
                    delete saved[country.code];

                    name.value = "";
                    email.value = "";
                    region.value = "";
                    regionalManager.value = "";

                    alert("Kayıt silindi.");
                } catch (error) {
                    alert("Silme başarısız.");
                }
            };

            box.insertBefore(heading, box.firstChild);
            box.appendChild(save);
            box.appendChild(remove);

            target.appendChild(box);
        });
    };
})();

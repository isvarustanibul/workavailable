(function () {
    "use strict";

    window.renderCEOCountries = function (target) {
        if (!target) return;

        const countries = window.EUROPEAN_COUNTRIES || [];
        const trades = window.TRADE_CATEGORIES || [];

        const statusKey = "workavailable_country_status";
        const priceKey = "workavailable_country_prices";
        const categoryKey = "workavailable_category_prices";

        function load(key) {
            try {
                return JSON.parse(localStorage.getItem(key)) || {};
            } catch (error) {
                return {};
            }
        }

        const statuses = load(statusKey);
        const prices = load(priceKey);
        const categoryPrices = load(categoryKey);

        target.innerHTML = "";

        const managerButton = document.createElement("button");
        managerButton.type = "button";
        managerButton.textContent = "👑 Ülke Müdürlerini Yönet";
        managerButton.style.padding = "12px";
        managerButton.style.marginBottom = "15px";
        managerButton.style.background = "#1d4ed8";
        managerButton.style.color = "white";
        managerButton.style.border = "none";
        managerButton.style.borderRadius = "8px";
        managerButton.style.cursor = "pointer";

        managerButton.onclick = function () {
            if (typeof window.renderCEOCountryManagers === "function") {
                window.renderCEOCountryManagers(target);
            } else {
                alert("Yönetici modülü yüklenemedi.");
            }
        };

        target.appendChild(managerButton);

        const title = document.createElement("h2");
        title.textContent = "🌍 CEO Ülke Yönetimi";
        target.appendChild(title);

        countries.forEach(function (country) {

            const box = document.createElement("div");
            box.className = "plan-box";
            box.style.marginTop = "12px";

            const heading = document.createElement("h3");
            heading.textContent = country.name;

            const currency = document.createElement("p");
            currency.textContent =
                "Para birimi: " + (country.currency || "EUR");

            const status = document.createElement("p");
            const statusButton = document.createElement("button");
            statusButton.type = "button";

            function updateStatus() {
                const active = statuses[country.code] !== false;
                status.textContent = "Durum: " + (active ? "Aktif" : "Pasif");
                statusButton.textContent = active ? "Pasif Yap" : "Aktif Yap";
            }

            statusButton.onclick = function () {
                const next = statuses[country.code] === false;
                const updated = Object.assign({}, statuses, {
                    [country.code]: next
                });
                try {
                    localStorage.setItem(statusKey, JSON.stringify(updated));
                    Object.assign(statuses, updated);
                    updateStatus();
                } catch (error) {
                    alert("Durum kaydedilemedi.");
                }
            };

            updateStatus();

            const generalLabel = document.createElement("p");
            generalLabel.textContent = "Genel teklif ücreti (EUR):";

            const generalInput = document.createElement("input");
            generalInput.type = "number";
            generalInput.min = "0";
            generalInput.step = "0.01";
            generalInput.value = prices[country.code] ?? "";

            const generalSave = document.createElement("button");
            generalSave.type = "button";
            generalSave.textContent = "Genel Ücreti Kaydet";

            generalSave.onclick = function () {
                const raw = generalInput.value.trim();
                const value = Number(raw);
                if (raw === "" || !Number.isFinite(value) || value < 0) {
                    alert("Geçerli bir ücret gir.");
                    return;
                }
                const updated = Object.assign({}, prices, {
                    [country.code]: value
                });
                try {
                    localStorage.setItem(priceKey, JSON.stringify(updated));
                    Object.assign(prices, updated);
                    alert("Genel ücret kaydedildi.");
                } catch (error) {
                    alert("Ücret kaydedilemedi.");
                }
            };

            box.appendChild(heading);
            box.appendChild(currency);
            box.appendChild(status);
            box.appendChild(statusButton);
            box.appendChild(generalLabel);
            box.appendChild(generalInput);
            box.appendChild(generalSave);

            const details = document.createElement("details");
            const summary = document.createElement("summary");
            summary.textContent = "18 Hizmet Kategorisinin Ücretlerini Yönet";
            details.appendChild(summary);

            trades.forEach(function (trade) {

                const row = document.createElement("div");
                row.style.marginTop = "10px";

                const label = document.createElement("p");
                label.textContent = trade.name;

                const input = document.createElement("input");
                input.type = "number";
                input.min = "0";
                input.step = "0.01";

                const key = country.code + "_" + trade.id;
                input.value = categoryPrices[key] ?? "";

                const save = document.createElement("button");
                save.type = "button";
                save.textContent = "Kaydet";

                save.onclick = function () {
                    const raw = input.value.trim();
                    const value = Number(raw);
                    if (raw === "" || !Number.isFinite(value) || value < 0) {
                        alert("Geçerli bir ücret gir.");
                        return;
                    }
                    const updated = Object.assign({}, categoryPrices, {
                        [key]: value
                    });
                    try {
                        localStorage.setItem(
                            categoryKey,
                            JSON.stringify(updated)
                        );
                        Object.assign(categoryPrices, updated);
                        alert("Kategori ücreti kaydedildi.");
                    } catch (error) {
                        alert("Kategori ücreti kaydedilemedi.");
                    }
                };

                row.appendChild(label);
                row.appendChild(input);
                row.appendChild(save);
                details.appendChild(row);
            });

            box.appendChild(details);
            target.appendChild(box);
        });
    };
})();


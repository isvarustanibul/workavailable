(function () {
    "use strict";

    window.renderCEOPassword = function (target) {
        if (!target) return;

        target.innerHTML = "";

        const title = document.createElement("h2");
        title.textContent = "🔐 CEO Şifre Yönetimi";
        target.appendChild(title);

        const info = document.createElement("p");
        info.textContent = "CEO giriş şifresini değiştirme ekranı";
        target.appendChild(info);

        function addField(label) {
            const wrapper = document.createElement("div");
            wrapper.style.margin = "12px 0";

            const text = document.createElement("label");
            text.textContent = label;
            text.style.display = "block";

            const input = document.createElement("input");
            input.type = "password";
            input.autocomplete = "off";
            input.style.padding = "10px";
            input.style.width = "90%";

            wrapper.appendChild(text);
            wrapper.appendChild(input);
            target.appendChild(wrapper);

            return input;
        }

        const current = addField("Mevcut Şifre");
        const next = addField("Yeni Şifre");
        const repeat = addField("Yeni Şifre Tekrar");

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Şifreyi Değiştir";
        button.style.padding = "12px";
        button.style.background = "#1d4ed8";
        button.style.color = "white";

        button.onclick = function () {
            if (!current.value || !next.value || !repeat.value) {
                alert("Bütün alanları doldur.");
                return;
            }

            if (next.value !== repeat.value) {
                alert("Yeni şifreler eşleşmiyor.");
                return;
            }

            const savedPassword =
                localStorage.getItem("workavailable_ceo_password") || "CEO2026";

            if (current.value !== savedPassword) {
                alert("Mevcut şifre yanlış!");
                return;
            }

            if (next.value.length < 8) {
                alert("Yeni şifre en az 8 karakter olmalı.");
                return;
            }

            try {
                localStorage.setItem(
                    "workavailable_ceo_password",
                    next.value
                );

                current.value = "";
                next.value = "";
                repeat.value = "";

                alert("CEO şifresi başarıyla değiştirildi!");
            } catch (error) {
                alert("Şifre kaydedilemedi.");
            }
        };

        target.appendChild(button);

        const adminSection = document.createElement("div");
        adminSection.className = "plan-box";
        adminSection.style.marginTop = "25px";

        const adminTitle = document.createElement("h3");
        adminTitle.textContent = "🛡️ Müdür ve Admin Şifre Yönetimi";

        const countryLabel = document.createElement("label");
        countryLabel.textContent = "Ülke Seçimi";

        const countrySelect = document.createElement("select");
        countrySelect.style.cssText = "width:100%;padding:10px;margin:10px 0;";

        const allOption = document.createElement("option");
        allOption.value = "";
        allOption.textContent = "Tüm Ülkeler";
        countrySelect.appendChild(allOption);

        (window.EUROPEAN_COUNTRIES || []).forEach(country => {
            const option = document.createElement("option");
            option.value = country.code;
            option.textContent = country.name;
            countrySelect.appendChild(option);
        });

        const roleLabel = document.createElement("label");
        roleLabel.textContent = "Yetkili Görevi";

        const roleSelect = document.createElement("select");
        roleSelect.style.cssText = "width:100%;padding:10px;margin:10px 0;";

        ["Admin", "Müdür"].forEach(role => {
            const option = document.createElement("option");
            option.value = role;
            option.textContent = role;
            roleSelect.appendChild(option);
        });

        const emailLabel = document.createElement("label");
        emailLabel.textContent = "Yetkili E-posta Adresi";

        const emailInput = document.createElement("input");
        emailInput.type = "email";
        emailInput.placeholder = "yetkili@example.com";
        emailInput.style.cssText = "width:100%;padding:10px;margin:10px 0;";

        const previewButton = document.createElement("button");
        previewButton.type = "button";
        previewButton.className = "btn-primary";
        previewButton.textContent = "Şifre Sıfırlama Talebini Önizle";

        const result = document.createElement("p");
        result.style.marginTop = "12px";

        previewButton.onclick = function () {
            const email = emailInput.value.trim();

            if (!email || !emailInput.checkValidity()) {
                result.textContent = "Geçerli bir e-posta adresi giriniz.";
                return;
            }

            result.textContent =
                countrySelect.selectedOptions[0].textContent +
                " | " + roleSelect.value +
                " | " + email +
                " | Şifre sıfırlama talebi önizlemesi oluşturuldu. Gerçek işlem yapılmadı.";
        };

        adminSection.appendChild(adminTitle);
        adminSection.appendChild(countryLabel);
        adminSection.appendChild(countrySelect);
        adminSection.appendChild(roleLabel);
        adminSection.appendChild(roleSelect);
        adminSection.appendChild(emailLabel);
        adminSection.appendChild(emailInput);
        adminSection.appendChild(previewButton);
        adminSection.appendChild(result);

        target.appendChild(adminSection);
    };
})();



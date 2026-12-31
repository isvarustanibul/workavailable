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
    };
})();


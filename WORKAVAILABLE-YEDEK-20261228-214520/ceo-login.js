(function () {
    "use strict";

    function openCEOLogin() {
        const root = document.getElementById("modalRoot");
        if (!root) return;

        root.innerHTML = "";

        const overlay = document.createElement("div");
        overlay.className = "modal-overlay";

        const box = document.createElement("div");
        box.className = "modal-content modal-sm";

        const title = document.createElement("h2");
        title.textContent = "🔐 Gizli CEO Girişi";

        const input = document.createElement("input");
        input.type = "password";
        input.placeholder = "CEO Giriş Şifresi";
        input.style.cssText =
            "width:100%;padding:12px;margin:15px 0;border:1px solid #ccc;border-radius:8px;";

        const login = document.createElement("button");
        login.className = "btn-primary";
        login.textContent = "CEO Paneline Gir";

        const cancel = document.createElement("button");
        cancel.className = "btn-outline";
        cancel.textContent = "İptal";
        cancel.style.marginLeft = "10px";
        cancel.onclick = () => root.innerHTML = "";

        login.onclick = function () {
            if (input.value === (localStorage.getItem("workavailable_ceo_password") || "CEO2026")) {
                root.innerHTML = "";
                if (typeof window.openCEOPrototype === "function") {
                    window.openCEOPrototype();
                } else {
                    alert("CEO panel bağlantısı bulunamadı.");
                }
            } else {
                alert("Şifre yanlış!");
            }
        };

        box.appendChild(title);
        box.appendChild(input);
        box.appendChild(login);
        box.appendChild(cancel);
        overlay.appendChild(box);
        root.appendChild(overlay);
    }

    document.addEventListener("keydown", function (event) {
        if (event.ctrlKey && event.shiftKey && event.code === "KeyA") {
            event.preventDefault();
            openCEOLogin();
        }
    });
})();


(function () {
    "use strict";
 
    function openSecureCEOLogin() {
        const root = document.getElementById("modalRoot");
        if (!root) return;
 
        root.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content modal-sm">
                    <h2>🔐 Gizli CEO Girişi</h2>
 
                    <form id="secureCEOForm">
                        <div class="form-group">
                            <label for="ceoEmail">CEO E-posta</label>
                            <input type="email"
                                   id="ceoEmail"
                                   value="destekisvarustanibul@outlook.com"
                                   required>
                        </div>
 
                        <div class="form-group">
                            <label for="ceoPassword">Şifre</label>
                            <input type="password"
                                   id="ceoPassword"
                                   autocomplete="current-password"
                                   required>
                        </div>
 
                        <button type="submit"
                                id="ceoSubmit"
                                class="btn-primary">
                            Güvenli Giriş
                        </button>
 
                        <button type="button"
                                id="ceoCancel"
                                class="btn-outline">
                            İptal
                        </button>
 
                        <p id="ceoLoginMessage"
                           role="status"
                           style="margin-top:12px;"></p>
                    </form>
                </div>
            </div>
        `;
 
        const forgotButton = document.createElement("button");
forgotButton.type = "button";
forgotButton.textContent = "Şifremi Unuttum";
forgotButton.className = "btn-outline";
forgotButton.style.marginTop = "10px";

root.querySelector("#secureCEOForm").appendChild(forgotButton);

forgotButton.addEventListener("click", async function () {
    const message = root.querySelector("#ceoLoginMessage");
    const email = root.querySelector("#ceoEmail").value.trim();
    const client = window.workavailableSupabase;

    if (!client) {
        message.textContent = "Supabase bağlantısı bulunamadı.";
        return;
    }

    if (!email) {
        message.textContent = "E-posta adresinizi girin.";
        return;
    }

    forgotButton.disabled = true;

    try {
        const { error } = await client.auth.resetPasswordForEmail(email, {
            redirectTo: "http://localhost:3000/reset-password.html"
        });

        if (error) throw error;

        message.textContent =
            "Şifre yenileme isteği gönderildi. E-postanızı kontrol edin.";
    } catch (error) {
        message.textContent = "Hata: " + error.message;
    } finally {
        forgotButton.disabled = false;
    }
});
root.querySelector("#ceoCancel").onclick = function () {
            root.innerHTML = "";
        };
 
        root.querySelector("#secureCEOForm").onsubmit =
            async function (event) {
                event.preventDefault();
 
                const email = root.querySelector("#ceoEmail").value.trim();
                const password = root.querySelector("#ceoPassword").value;
                const message = root.querySelector("#ceoLoginMessage");
                const submit = root.querySelector("#ceoSubmit");
 
                submit.disabled = true;
                message.textContent = "Giriş kontrol ediliyor...";
 
                try {
                    if (typeof window.verifyCEOLogin !== "function") {
                        throw new Error("Supabase doğrulama modülü bulunamadı.");
                    }
 
                    const result = await window.verifyCEOLogin(
                        email,
                        password
                    );
 
                    if (!result.success) {
                        message.textContent = result.message;
                        return;
                    }
 
                    root.innerHTML = "";
 
                    if (typeof window.openCEOPrototype === "function") {
                        window.openCEOPrototype();
                    }
                } catch (error) {
                    message.textContent =
                        "Giriş başarısız: " + error.message;
                } finally {
                    submit.disabled = false;
                }
            };
    }
 
    document.addEventListener("keydown", function (event) {
        if (event.ctrlKey &&
            event.shiftKey &&
            event.code === "KeyA") {
 
            event.preventDefault();
            event.stopImmediatePropagation();
            openSecureCEOLogin();
        }
    }, true);
})();


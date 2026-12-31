(function () {
    "use strict";

    window.renderCEOPasswords = function (target) {
        if (!target) return;

        const countries = window.EUROPEAN_COUNTRIES || [];

        target.innerHTML = `
            <h2>🔐 CEO Yetkili Şifre Yönetimi</h2>

            <div class="plan-box">
                <h3>👑 CEO Şifrem</h3>
                <p>Kendi şifrenizi değiştirme bölümü</p>
                <button class="btn-outline" disabled>
                    CEO Şifremi Değiştir
                </button>
            </div>

            <div class="plan-box">
                <h3>🛡️ Müdür ve Admin Şifreleri</h3>

                <label>Ülke Seçimi</label>
                <select id="passwordCountry"
                        style="width:100%;padding:10px;margin:10px 0;">
                    <option value="">Tüm Ülkeler</option>
                    ${countries.map(c =>
                        `<option value="${c.code}">${c.name}</option>`
                    ).join("")}
                </select>

                <label>Yetkili Görevi</label>
                <select id="passwordRole"
                        style="width:100%;padding:10px;margin:10px 0;">
                    <option value="Admin">Admin</option>
                    <option value="Müdür">Müdür</option>
                </select>

                <label>Yetkili E-posta Adresi</label>
                <input type="email"
                       id="passwordEmail"
                       placeholder="yetkili@example.com"
                       style="width:100%;padding:10px;margin:10px 0;">

                <button class="btn-primary" id="previewPasswordReset">
                    Şifre Sıfırlama Talebini Önizle
                </button>

                <p id="passwordResetResult"
                   style="margin-top:12px;"></p>
            </div>

            <div class="plan-box">
                <h3>Güvenlik İşlemleri</h3>

                <button class="btn-outline" disabled>
                    Hesabı Kilitle
                </button>

                <button class="btn-outline" disabled>
                    Oturumları Sonlandır
                </button>

                <button class="btn-outline" disabled>
                    İlk Girişte Şifre Değiştir
                </button>
            </div>

            <p style="color:#b45309;">
                Bu bölüm taslaktır. Gerçek şifre sıfırlama işlemleri
                güvenli kimlik doğrulama altyapısı kurulduğunda etkinleşecektir.
            </p>
        `;

        target.querySelector("#previewPasswordReset").onclick = function () {
            const country = target.querySelector("#passwordCountry").selectedOptions[0].text;
            const role = target.querySelector("#passwordRole").value;
            const email = target.querySelector("#passwordEmail").value.trim();

            target.querySelector("#passwordResetResult").textContent =
                email
                    ? `${country} | ${role} | ${email} | Şifre sıfırlama talebi hazırlandı (taslak)`
                    : "Yetkili e-posta adresini giriniz.";
        };
    };
})();

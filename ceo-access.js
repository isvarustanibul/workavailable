(function () {
    "use strict";

    window.renderCEOAccess = function (target) {
        if (!target) return;

        const countries = window.EUROPEAN_COUNTRIES || [];

        target.innerHTML = `
            <h2>🔐 CEO Personel Erişim Kontrolü</h2>

            <p>Admin ve müdürlerin yönetim erişimlerini kontrol etme</p>

            <div class="plan-box">
                <label>Ülke</label>
                <select id="accessCountry" style="width:100%;padding:10px;margin:10px 0;">
                    <option value="">Tüm Ülkeler</option>
                    ${countries.map(c =>
                        `<option value="${c.code}">${c.name}</option>`
                    ).join("")}
                </select>

                <label>Görev</label>
                <select id="accessRole" style="width:100%;padding:10px;margin:10px 0;">
                    <option>Admin</option>
                    <option>Müdür</option>
                </select>

                <label>Yetkili E-posta</label>
                <input type="email" id="accessEmail"
                       placeholder="yetkili@example.com"
                       style="width:100%;padding:10px;margin:10px 0;">

                <button type="button" id="accessPreview" class="btn-primary">
                    Erişim İşlemini Önizle
                </button>

                <p id="accessResult" style="margin-top:12px;"></p>
            </div>

            <div class="plan-box">
                <h3>CEO Erişim İşlemleri</h3>

                <button class="btn-outline" disabled>Geçici Askıya Al</button>
                <button class="btn-outline" disabled>Kalıcı Erişim İptali</button>
                <button class="btn-outline" disabled>Yeniden Yetkilendir</button>
                <button class="btn-outline" disabled>Oturumları Sonlandır</button>
            </div>

            <p style="color:#b45309;">
                Gerçek erişim iptali için güvenli sunucu bağlantısı gereklidir.
                Bu ekran şu anda taslak aşamasındadır.
            </p>
        `;

        target.querySelector("#accessPreview").onclick = function () {
            const email = target.querySelector("#accessEmail");
            const result = target.querySelector("#accessResult");

            if (!email.value.trim() || !email.checkValidity()) {
                result.textContent = "Geçerli bir e-posta adresi giriniz.";
                return;
            }

            result.textContent =
                "Erişim işlemi önizlemesi hazırlandı. Gerçek hesap değiştirilmedi.";
        };
    };
})();

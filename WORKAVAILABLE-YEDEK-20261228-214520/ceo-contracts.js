(function () {
    "use strict";

    window.renderCEOContracts = function (target) {
        if (!target) return;

        const countries = window.EUROPEAN_COUNTRIES || [];

        target.innerHTML = `
            <h2>📄 Elektronik Sözleşme Yönetimi</h2>

            <p>Ülkelere göre sözleşme ve elektronik imza takibi</p>

            <div class="plan-box">
                <label>Ülke Seçimi</label>

                <select id="contractCountry"
                        style="width:100%;padding:10px;margin:10px 0;">

                    ${countries.map(c =>
                        `<option value="${c.code}">${c.name}</option>`
                    ).join("")}

                </select>

                <label>Sözleşme Dili</label>

                <select id="contractLanguage"
                        style="width:100%;padding:10px;margin:10px 0;">
                    <option>Almanca</option>
                    <option>İngilizce</option>
                    <option>Fransızca</option>
                    <option>İtalyanca</option>
                    <option>İspanyolca</option>
                    <option>Türkçe</option>
                </select>
            </div>

            <h3>Kredi Koşulları</h3>

            <div class="plan-box">
                <p>Faiz: %0</p>
                <p>Erteleme: 1 ay</p>
                <p>Taksit: 5</p>
                <p>Son onay: CEO</p>
            </div>

            <h3>Sözleşme Durumu</h3>

            <div class="plan-box">
                <p>Hukuki inceleme: Bekleniyor</p>
                <p>Elektronik imza: Bağlantı bekleniyor</p>
                <p>Arşiv: Bağlantı bekleniyor</p>
            </div>

            <button class="btn-outline" disabled>
                Sözleşme Oluştur
            </button>

            <button class="btn-outline" disabled>
                Elektronik İmzaya Gönder
            </button>

            <p style="color:#b45309;margin-top:15px;">
                Bu bölüm henüz taslak aşamasındadır.
            </p>
        `;
    };
})();

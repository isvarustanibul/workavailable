(function () {
    "use strict";

    window.renderCEOCredit = function (target) {
        if (!target) return;

        target.innerHTML = `
            <h2>💶 CEO Kredi Yönetim Merkezi</h2>

            <p style="margin:12px 0;color:#666;">
                Faizsiz kredi başvuruları ve kredi limitleri
            </p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;">
                <div class="plan-box">
                    <strong>Bekleyen Başvurular</strong>
                    <p>Veritabanı bağlantısı bekleniyor</p>
                </div>

                <div class="plan-box">
                    <strong>Onaylanan Krediler</strong>
                    <p>Veritabanı bağlantısı bekleniyor</p>
                </div>

                <div class="plan-box">
                    <strong>Geciken Ödemeler</strong>
                    <p>Veritabanı bağlantısı bekleniyor</p>
                </div>
            </div>

            <h3 style="margin-top:20px;">Kredi Koşulları</h3>

            <div class="plan-box">
                <p>Faiz oranı: %0</p>
                <p>Erteleme: 1 ay</p>
                <p>Taksit: 5 eşit taksit</p>
                <p>Son onay: CEO</p>
            </div>

            <h3 style="margin-top:20px;">Kredi Limiti Önizlemesi</h3>

            <label for="creditAmount">Kredi miktarı (€)</label>

            <input
                type="number"
                id="creditAmount"
                min="1"
                max="1000000"
                value="1000"
                style="width:100%;padding:10px;margin:10px 0;"
            >

            <button type="button"
                    id="calculateCredit"
                    class="btn-primary">
                Ödeme Planını Hesapla
            </button>

            <div id="creditResult"
                 class="plan-box"
                 style="margin-top:12px;">
            </div>

            <h3 style="margin-top:20px;">Başvuru Yönetimi</h3>

            <div class="plan-box">
                <p>Gerçek kredi başvuruları burada görüntülenecek.</p>

                <button class="btn-outline" disabled>
                    Başvuruyu Onayla
                </button>

                <button class="btn-outline" disabled>
                    Başvuruyu Reddet
                </button>

                <button class="btn-outline" disabled>
                    Sözleşmeyi Görüntüle
                </button>
            </div>
        `;

        const input = target.querySelector("#creditAmount");
        const result = target.querySelector("#creditResult");

        function calculate() {
            const amount = Number(input.value);

            if (!Number.isFinite(amount) ||
                amount <= 0 ||
                amount > 1000000) {

                result.textContent =
                    "Geçerli bir kredi miktarı giriniz.";
                return;
            }

            const installment = amount / 5;

            result.textContent =
                "1 ay erteleme sonrası 5 eşit taksit. " +
                "Her taksit: €" + installment.toFixed(2) +
                " | Toplam geri ödeme: €" + amount.toFixed(2);
        }

        target.querySelector("#calculateCredit")
            .addEventListener("click", calculate);

        calculate();
    };
})();
(function () {
    "use strict";

    function createMemberPanel() {
        const box = document.createElement("div");

        box.innerHTML = `
            <h2>👥 Gerçek Üye Yönetimi</h2>

            <p style="margin:12px 0;color:#666;">
                Müşteri, usta, firma ve şirket sahibi kayıtları
            </p>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:15px;">
                <input id="memberSearch"
                       placeholder="Üye adı veya firma ara"
                       style="padding:10px;flex:1;min-width:180px;">

                <select id="memberCountry" style="padding:10px;">
    <option value="">Tüm Ülkeler</option>
    ${(window.EUROPEAN_COUNTRIES || []).map(country =>
        `<option value="${country.code}">${country.name}</option>`
    ).join("")}
</select>
            </div>

            <div style="padding:20px;background:#f5f7fa;border-radius:10px;">
                <strong>Gerçek Üye Kayıtları</strong>

                <p style="margin-top:10px;">
                    Henüz gerçek kullanıcı veritabanı bağlantısı bulunmuyor.
                </p>

                <p>
                    Bağlantı kurulduğunda yeni kayıtlar burada görüntülenecek.
                </p>
            </div>

            <div style="margin-top:15px;">
                <button class="btn-outline" disabled>Üyeyi Onayla</button>
                <button class="btn-outline" disabled>Üyeyi Reddet</button>
                <button class="btn-outline" disabled>Hesabı Dondur</button>
            </div>
        `;

        return box;
    }

    window.renderCEOMembers = function (target) {
        if (!target) return;

        target.innerHTML = "";
        target.appendChild(createMemberPanel());
    };
})();

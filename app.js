
window.openTradeListings = function(tradeIndex) {
  const trades = window.TRADE_CATEGORIES || [];
  const trade = trades[tradeIndex] || trades[0];
  currentTradeName = trade.name;
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || window.EUROPEAN_COUNTRIES[0];
  const cities = (window.GEO_DATA[country.code] && window.GEO_DATA[country.code].cities) || [country.name + " Central", "North District", "South District"];

  currentListings = [];
  for (let i = 0; i < 100; i++) {
    currentListings.push({
      id: i,
      clientName: window.getClientName(country.code, tradeIndex, i),
      municipality: cities[i % cities.length],
      country: country.code,
      currency: country.currency,
      price: 120 + ((i * 37 + tradeIndex * 50) % 880),
      status: i % 4 === 0 ? "Urgent" : "Open for Quotes",
      quoted: false
    });
  }
  backToListings(0);
};

window.backToListings = function(page) {
  const country = (window.EUROPEAN_COUNTRIES || []).find(c => c.code === selectedCountry) || window.EUROPEAN_COUNTRIES[0];
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content"><button class="modal-close" onclick="closeModal()">&times;</button><h2>${currentTradeName} — ${country.name}</h2><p style="color:#5f6672;margin-bottom:12px;">Lead Fee: €${ceoConfig.constructionFee} · Select a job to submit your quote</p><div class="listings-grid" id="listingsGrid"></div><div class="pagination" id="pagination"></div></div></div>`;
  renderListingsPage(page);
};

window.renderListingsPage = function(page) {
  const grid = document.getElementById("listingsGrid");
  const pag = document.getElementById("pagination");
  if (!grid) return;
  const perPage = 12;
  const totalPages = Math.ceil(currentListings.length / perPage);
  const slice = currentListings.slice(page * perPage, (page + 1) * perPage);
  grid.innerHTML = slice.map(item => `<div class="listing-card" style="flex-direction:column;align-items:stretch;gap:8px;"><div style="display:flex;justify-content:space-between;"><div><strong>${item.clientName}</strong><br><small style="color:#5f6672">${item.municipality}</small></div><div style="text-align:right;"><span class="listing-price">${window.formatPrice(item.price, item.country)}</span><small style="color:#2cb34f;font-weight:600">${item.status}</small></div></div><button class="${item.quoted ? 'btn-outline' : 'btn-primary'}" style="width:100%;padding:7px;font-size:0.85rem;" onclick="openQuoteForm(${item.id}, ${page})">${item.quoted ? '✓ Quote Submitted' : 'Submit Quote'}</button></div>`).join("");
  pag.innerHTML = `<button class="btn-outline" ${page === 0 ? "disabled" : ""} onclick="renderListingsPage(${page - 1})">Previous</button><span>Page ${page + 1} of ${totalPages}</span><button class="btn-outline" ${page >= totalPages - 1 ? "disabled" : ""} onclick="renderListingsPage(${page + 1})">Next</button>`;
};

window.openQuoteForm = function(listingId, returnPage) {
  const item = currentListings.find(l => l.id === listingId);
  if (!item) return;
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Send Quote to ${item.clientName}</h2><p style="color:#5f6672;font-size:0.88rem;margin-bottom:12px;">${currentTradeName} · ${item.municipality}</p><form id="quoteForm"><div class="form-group"><label>Your Offer (${item.currency})</label><input type="number" name="offer" required placeholder="450" /></div><div class="form-group"><label>Completion Days</label><input type="number" name="days" required placeholder="3" /></div><div class="form-group"><label>Message</label><input type="text" name="msg" required placeholder="Ready to start..." /></div><div style="display:flex;gap:8px;"><button type="button" class="btn-outline" style="flex:1" onclick="backToListings(${returnPage})">Back</button><button type="submit" class="btn-primary" style="flex:2">Send Quote</button></div></form></div></div>`;
  document.getElementById("quoteForm").addEventListener("submit", e => {
    e.preventDefault();
    item.quoted = true;
    const offer = e.target.offer.value;
    logAudit(`Quote sent to ${item.clientName} (${item.currency}${offer})`);
    document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm" style="text-align:center;"><button class="modal-close" onclick="closeModal()">&times;</button><h2>✅ Quote Sent!</h2><p style="margin:12px 0;">Offer of <strong>${item.currency}${offer}</strong> sent to <strong>${item.clientName}</strong>.</p><button class="btn-primary" style="width:100%" onclick="backToListings(${returnPage})">Back to Jobs</button></div></div>`;
  });
};

window.openKYCModal = function() {
  const countries = window.EUROPEAN_COUNTRIES || [];
  const trades = window.TRADE_CATEGORIES || [];
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Pro KYC Registration</h2><p style="color:#2cb34f;font-weight:600;margin-bottom:14px;">Get €${ceoConfig.welcomeBonus} Free Welcome Bonus</p><form id="kycForm"><div class="form-group"><label>Full Name</label><input type="text" name="fullName" required /></div><div class="form-group"><label>Company Name</label><input type="text" required /></div><div class="form-group"><label>Country</label><select>${countries.map(c => `<option value="${c.code}">${c.name}</option>`).join("")}</select></div><div class="form-group"><label>Trade</label><select>${trades.map(t => `<option value="${t.id}">${t.name}</option>`).join("")}</select></div><button type="submit" class="btn-primary" style="width:100%">Claim €${ceoConfig.welcomeBonus} Bonus</button></form></div></div>`;
  document.getElementById("kycForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = e.target.fullName.value;
    logAudit(`New KYC Pro registered: ${name}`);
    document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm" style="text-align:center;"><button class="modal-close" onclick="closeModal()">&times;</button><h2>Welcome, ${name}!</h2><p style="margin:12px 0;">€${ceoConfig.welcomeBonus} Welcome Bonus added to your account.</p><button class="btn-primary" onclick="closeModal()" style="width:100%">Done</button></div></div>`;
  });
};

window.openCreditLineModal = function() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-content modal-sm"><button class="modal-close" onclick="closeModal()">&times;</button><h2>B2B Credit Line (€${ceoConfig.creditLimit})</h2><p style="margin-bottom:12px;">30-Day Grace Period (€0 due today)</p><div class="plan-box"><strong>Plan A:</strong> 1 Lump Sum after 30 days</div><div class="plan-box"><strong>Plan B:</strong> 4 Monthly Installments after 30 days</div><div id="planResult" class="schedule-box" style="display:none;"></div><div style="display:flex;gap:10px;margin-top:12px;"><button class="btn-primary" style="flex:1" onclick="previewPlan('A')">Plan A</button><button class="btn-outline" style="flex:1" onclick="previewPlan('B')">Plan B</button></div></div></div>`;
};

window.previewPlan = function(type) {
  const box = document.getElementById("planResult");
  box.style.display = "block";
  const d = new Date(); d.setDate(d.getDate() + 30);
  box.innerHTML = type === "A" ? `Single payment of €${ceoConfig.creditLimit} due on <strong>${d.toLocaleDateString()}</strong>.` : `4 monthly installments of €${(ceoConfig.creditLimit / 4).toFixed(2)} starting <strong>${d.toLocaleDateString()}</strong>.`;
};
window.openVaultLogin = function() {
  document.getElementById("modalRoot").innerHTML = `
    <div class="modal-overlay" onclick="if(event.target===this) closeModal()">
      <div class="modal-content modal-sm">
        <button class="modal-close" onclick="closeModal()">&times;</button>
        <h2>🔒 Executive Vault Access</h2>
        <p style="color:#5f6672;font-size:0.9rem;margin-bottom:14px;">Select Role & Enter Access PIN (Default PIN: <strong>2026</strong>)</p>
        <form id="vaultLoginForm">
          <div class="form-group"><label>Role</label><select id="vaultRole"><option value="CEO">CEO (Full Control)</option><option value="Manager">Regional Manager</option><option value="Admin">System Admin</option></select></div>
          <div class="form-group"><label>Security PIN</label><input type="password" id="vaultPin" placeholder="2026" required /></div>
          <button type="submit" class="btn-primary" style="width:100%">Unlock Executive Panel</button>
        </form>
      </div>
    </div>`;
  document.getElementById("vaultLoginForm").addEventListener("submit", e => {
    e.preventDefault();
    const pin = document.getElementById("vaultPin").value;
    const role = document.getElementById("vaultRole").value;
    if (pin === "2026") {
      logAudit(`${role} unlocked Executive Vault`);
      openExecutiveVault(role);
    } else {
      alert("Invalid PIN! Default PIN is 2026");
    }
  });
};

window.openExecutiveVault = function(role = "CEO") {
  document.getElementById("modalRoot").innerHTML = `
    <div class="modal-overlay" onclick="if(event.target===this) closeModal()">
      <div class="modal-content">
        <button class="modal-close" onclick="closeModal()">&times;</button>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h2>Executive Vault — ${role} Panel</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;border-bottom:1px solid #e2e5ec;padding-bottom:12px;">
          <button class="btn-primary" onclick="switchVaultTab('ceo')">CEO Pricing & Bonuses</button>
          <button class="btn-outline" onclick="switchVaultTab('managers')">Managers & Admins</button>
          <button class="btn-outline" onclick="switchVaultTab('media')">VIP Videos & Media</button>
          <button class="btn-outline" onclick="switchVaultTab('audit')">Audit Logs (${auditLogs.length})</button>
        </div>
        <div id="vaultBody"></div>
      </div>
    </div>`;
  switchVaultTab("ceo");
};

window.switchVaultTab = function(tab) {
  const body = document.getElementById("vaultBody");
  if (!body) return;

  if (tab === "ceo") {
    body.innerHTML = `
      <form id="ceoPricingForm">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="form-group"><label>Construction Lead Fee (€)</label><input type="number" id="cFee" value="${ceoConfig.constructionFee}" required /></div>
          <div class="form-group"><label>Automotive Lead Fee (€)</label><input type="number" id="aFee" value="${ceoConfig.autoFee}" required /></div>
          <div class="form-group"><label>Real Estate Lead Fee (€)</label><input type="number" id="rFee" value="${ceoConfig.realEstateFee}" required /></div>
          <div class="form-group"><label>Home Services Fee (€)</label><input type="number" id="hFee" value="${ceoConfig.homeFee}" required /></div>
          <div class="form-group"><label>Pro Welcome Bonus (€)</label><input type="number" id="wBonus" value="${ceoConfig.welcomeBonus}" required /></div>
          <div class="form-group"><label>B2B Credit Line Limit (€)</label><input type="number" id="cLimit" value="${ceoConfig.creditLimit}" required /></div>
        </div>
        <button type="submit" class="btn-primary" style="width:100%;margin-top:8px;">Save & Apply Live Pricing</button>
      </form>`;
    document.getElementById("ceoPricingForm").addEventListener("submit", e => {
      e.preventDefault();
      ceoConfig = {
        constructionFee: Number(document.getElementById("cFee").value),
        autoFee: Number(document.getElementById("aFee").value),
        realEstateFee: Number(document.getElementById("rFee").value),
        homeFee: Number(document.getElementById("hFee").value),
        welcomeBonus: Number(document.getElementById("wBonus").value),
        creditLimit: Number(document.getElementById("cLimit").value)
      };
      localStorage.setItem("ceoConfig", JSON.stringify(ceoConfig));
      logAudit(`CEO updated pricing: Construction €${ceoConfig.constructionFee}, Bonus €${ceoConfig.welcomeBonus}`);
      alert("All pricing and bonus settings updated live across the site!");
    });
  }

  if (tab === "managers") {
    body.innerHTML = `
      <form id="addManagerForm" style="display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:8px;margin-bottom:16px;">
        <input type="text" id="mName" placeholder="Full Name" required style="padding:8px;border:1px solid #e2e5ec;border-radius:8px;" />
        <input type="email" id="mEmail" placeholder="Email" required style="padding:8px;border:1px solid #e2e5ec;border-radius:8px;" />
        <select id="mRole" style="padding:8px;border:1px solid #e2e5ec;border-radius:8px;"><option>Regional Manager</option><option>Country Admin</option><option>KYC Officer</option></select>
        <button type="submit" class="btn-primary">Add</button>
      </form>
      <div>${managersList.map(m => `<div class="plan-box" style="display:flex;justify-content:space-between;align-items:center;"><div><strong>${m.name}</strong> (${m.role})<br><small style="color:#5f6672">${m.email} · ${m.region}</small></div><button class="btn-outline" style="padding:4px 10px;" onclick="removeManager(${m.id})">Remove</button></div>`).join("")}</div>`;
    document.getElementById("addManagerForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("mName").value;
      const email = document.getElementById("mEmail").value;
      const role = document.getElementById("mRole").value;
      managersList.push({ id: Date.now(), name, email, region: selectedCountry, role });
      localStorage.setItem("managersList", JSON.stringify(managersList));
      logAudit(`Added ${role}: ${name}`);
      switchVaultTab("managers");
    });
  }

  if (tab === "media") {
    body.innerHTML = `
      <form id="addMediaForm" style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-bottom:16px;">
        <input type="text" id="vTitle" placeholder="Video / Banner Title" required style="padding:8px;border:1px solid #e2e5ec;border-radius:8px;" />
        <input type="text" id="vUrl" placeholder="Video URL (https://...)" required style="padding:8px;border:1px solid #e2e5ec;border-radius:8px;" />
        <button type="submit" class="btn-primary">Add Media</button>
      </form>
      <div>${vipMediaList.map(v => `<div class="plan-box" style="display:flex;justify-content:space-between;align-items:center;"><div><strong>${v.title}</strong><br><small style="color:#5f6672">${v.url}</small></div><button class="btn-outline" style="padding:4px 10px;" onclick="removeMedia(${v.id})">Delete</button></div>`).join("")}</div>`;
    document.getElementById("addMediaForm").addEventListener("submit", e => {
      e.preventDefault();
      const title = document.getElementById("vTitle").value;
      const url = document.getElementById("vUrl").value;
      vipMediaList.push({ id: Date.now(), title, country: selectedCountry, url });
      localStorage.setItem("vipMediaList", JSON.stringify(vipMediaList));
      logAudit(`Uploaded VIP Media: ${title}`);
      switchVaultTab("media");
    });
  }

  if (tab === "audit") {
    body.innerHTML = `<div style="max-height:280px;overflow-y:auto;">${auditLogs.map(l => `<div class="plan-box" style="padding:8px 12px;margin-bottom:6px;"><small style="color:#2cb34f;font-weight:700;">${l.time}</small> — <span style="font-size:0.9rem;">${l.action}</span></div>`).join("")}</div>`;
  }
};

window.removeManager = function(id) {
  managersList = managersList.filter(m => m.id !== id);
  localStorage.setItem("managersList", JSON.stringify(managersList));
  logAudit(`Removed manager ID ${id}`);
  switchVaultTab("managers");
};

window.removeMedia = function(id) {
  vipMediaList = vipMediaList.filter(v => v.id !== id);
  localStorage.setItem("vipMediaList", JSON.stringify(vipMediaList));
  logAudit(`Deleted VIP media ID ${id}`);
  switchVaultTab("media");
};

window.closeModal = function() { document.getElementById("modalRoot").innerHTML = ""; };

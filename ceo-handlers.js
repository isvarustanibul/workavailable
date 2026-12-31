(function () {
  "use strict";

  const extraSections = {
    "Country Management": [
      "38 Countries & Local Currency Conversion (Active)",
      "Country Directors & Regional Admin Assignments",
      "Country-Specific Lead Fee Configuration",
      "Regional Municipality & Job Listing Filters"
    ],
    "Staff & Permissions": [
      "Active Staff & Executive Team Directory",
      "New Regional Manager & Admin Applications",
      "Role-Based Access Control & Security Permissions",
      "CEO Authorization Center"
    ],
    "Job Listings": [
      "Active & Upcoming Job Listings by Country",
      "Create & Publish New Service Requests",
      "Approve / Reject Verified Client Job Posts",
      "Archive / Remove Sample Listings (CEO Exclusive)"
    ],
    "Finance & Payments": [
      "Upfront Arrangement & E-Document Fees (2% – 5%)",
      "UK Corporate Bank Settlement Channels (Faster Payments / SEPA / SWIFT)",
      "B2B Credit Repayment & Installment Ledger",
      "Tax & Compliance Reports (UK Companies House / HMRC)"
    ],
    "Multilingual Messaging": [
      "Pro & Client Quote Message Traffic",
      "Automated Multilingual Translation (EN / DE / FR / ES / NL)",
      "Broadcast Announcements & System Notifications"
    ],
    "Live Support": [
      "Open Support Tickets (Tradespeople & Clients)",
      "KYC Verification Desk",
      "Dispute Resolution & Mediation Center"
    ],
    "Ads & Campaigns": [
      "Global Onboarding Campaign (Platform Credit Support)",
      "Country-Specific Promotional Banners & VIP Media",
      "Contractor Referral & Growth Programs"
    ],
    "Security Center": [
      "SHA-256 Electronic Signatures & Immutable Audit Logs",
      "Anti-Fraud & IP Protection Shield",
      "UK GDPR & EU Data Protection Compliance"
    ],
    "AI Assistant": [
      "Automated Bid & Job Listing Quality Review",
      "Regional Demand & Pricing Analytics Engine",
      "Multilingual Customer Support Assistant"
    ],
    "Site Editor": [
      "Brand Identity: GotAJob FindYourPro (gotajobfindyourpro.com)",
      "Homepage Layout & Trade Category Ordering",
      "Launch Phase (Free Bids) / Commercial Paid Mode Switch"
    ]
  };

  const trToEnMap = {
    "Genel Kontrol Merkezi": "Executive Control Center",
    "Gerçek Üye Yönetimi": "Verified Member Management",
    "Kredi Başvuruları": "Credit Applications",
    "Kredi Limitleri": "Credit Limits",
    "Elektronik Sözleşmeler": "Electronic Contracts",
    "Ülke Yönetimi": "Country Management",
    "Personel ve Yetkiler": "Staff & Permissions",
    "Yetkili Şifre Yönetimi": "Admin Password Management",
    "İş İlanları": "Job Listings",
    "Finans ve Ödemeler": "Finance & Payments",
    "Çok Dilli Mesajlaşma": "Multilingual Messaging",
    "Canlı Destek": "Live Support",
    "Reklam ve Kampanyalar": "Ads & Campaigns",
    "Güvenlik Merkezi": "Security Center",
    "Yapay Zeka Asistanı": "AI Assistant",
    "Site Düzenleme": "Site Editor"
  };

  // Translate any remaining Turkish button labels in the CEO modal to English automatically
  setInterval(() => {
    document.querySelectorAll("button").forEach(btn => {
      const txt = btn.textContent.trim();
      if (trToEnMap[txt]) {
        btn.textContent = trToEnMap[txt];
      }
    });
  }, 300);

  let legalChecked = false;
  let contractGenerated = false;

  function getTierDefaults(amount) {
    if (amount <= 1000) return { installments: 4, grace: 1, feeRate: 2.0 };
    if (amount <= 2000) return { installments: 8, grace: 1, feeRate: 2.5 };
    if (amount <= 3000) return { installments: 12, grace: 0, feeRate: 3.0 };
    if (amount <= 4000) return { installments: 18, grace: 0, feeRate: 3.5 };
    if (amount <= 5000) return { installments: 24, grace: 0, feeRate: 4.0 };
    return { installments: 30, grace: 0, feeRate: 5.0 };
  }

  function renderCustomContractBuilder(content) {
    if (!content || content.querySelector("#ceoCustomContractPanel")) return;

    const countries = (window.EUROPEAN_COUNTRIES || [])
      .map(c => `<option value="${c.name} (${c.code})">${c.name} (${c.currency})</option>`)
      .join("") || `<option value="Germany (DE)">Germany (€)</option><option value="United Kingdom (GB)">United Kingdom (£)</option>`;

    content.innerHTML = `
      <div id="ceoCustomContractPanel">
        <h3 style="margin:0 0 6px;font-size:1.15rem;">📄 Electronic Contracts & Platform-Only Credit Structuring</h3>
        <p style="margin:0 0 12px;color:#5f6672;font-size:0.86rem;">Governing Law: <strong>Laws of England & Wales</strong> · Interest: <strong>0% APR (until Q1 2027)</strong> · Upfront Arrangement & E-Doc Fee: <strong>2% – 5%</strong></p>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;background:#f7f8fa;padding:14px;border-radius:10px;border:1px solid #e2e5ec;margin-bottom:12px;">
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">New Member / Pro / Company Name</label>
            <input type="text" id="ccClientName" placeholder="e.g. Schmidt Bau GmbH" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;" />
          </div>
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Operating Country</label>
            <select id="ccCountry" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;">${countries}</select>
          </div>
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Credit Facility Amount & Currency</label>
            <div style="display:flex;gap:6px;">
              <input type="number" id="ccAmount" value="1000" min="50" max="100000" style="flex:2;padding:8px;border:1px solid #ccc;border-radius:6px;" />
              <select id="ccCurrency" style="flex:1;padding:8px;border:1px solid #ccc;border-radius:6px;"><option value="€">EUR (€)</option><option value="$">USD ($)</option></select>
            </div>
          </div>
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Upfront Arrangement & E-Document Fee (%)</label>
            <input type="text" id="ccFeeDisplay" value="2.0% — €20.00 (Payable Upfront)" readonly style="width:100%;padding:8px;border:1px solid #2cb34f;border-radius:6px;background:#eaf8ee;color:#1c1e21;font-weight:700;" />
          </div>
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Repayment Type & Term (1 – 60 Months)</label>
            <div style="display:flex;gap:6px;">
              <select id="ccPayType" style="flex:1.4;padding:8px;border:1px solid #ccc;border-radius:6px;">
                <option value="installment">Monthly Installments</option>
                <option value="lumpsum">Single Lump-Sum</option>
              </select>
              <input type="number" id="ccInstallments" value="4" min="1" max="60" style="flex:0.8;padding:8px;border:1px solid #ccc;border-radius:6px;" />
            </div>
          </div>
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Deferral / Grace Period</label>
            <select id="ccGrace" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;">
              <option value="1">1-Month (30-Day) Deferred</option>
              <option value="0">Immediate (No Deferral)</option>
            </select>
          </div>
          <div style="grid-column:span 2;">
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Upfront Fee Settlement Channel (UK Corporate Bank Account)</label>
            <select id="ccBankChannel" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;">
              <option value="UK Corporate Bank — Faster Payments / SEPA Instant / SWIFT (Upfront Settlement)">UK Corporate Bank — Faster Payments / SEPA Instant / SWIFT (Upfront Settlement)</option>
              <option value="UK Corporate Bank — CHAPS / Bacs Direct Debit (Upfront Settlement)">UK Corporate Bank — CHAPS / Bacs Direct Debit (Upfront Settlement)</option>
              <option value="UK Corporate Bank — Corporate Card / Open Banking (Instant Upfront)">UK Corporate Bank — Corporate Card / Open Banking (Instant Upfront)</option>
              <option value="Pending UK Company Incorporation & Corporate Bank Account Activation">Pending UK Company Incorporation & Corporate Bank Account Activation</option>
            </select>
          </div>
        </div>

        <div style="background:#fffbeb;border:1px solid #f59e0b;border-radius:8px;padding:10px 12px;margin-bottom:12px;font-size:0.82rem;color:#92400e;">
          <strong>Mandatory Contract Clause:</strong> Credit is strictly restricted to bidding on jobs at <strong>gotajobfindyourpro.com</strong>. Zero cash disbursement and zero bank/EFT transfers. <strong>0% interest until Q1 2027</strong>.
        </div>

        <div style="background:#ffffff;border:1px solid #e2e5ec;border-radius:8px;padding:10px 12px;margin-bottom:12px;font-size:0.85rem;">
          <strong>Approval Workflow:</strong>
          <span style="margin-left:8px;">1. Legal Review: <strong id="stLegal" style="color:#d97706;">Pending</strong></span> ·
          <span>2. Final Approval: <strong>CEO</strong></span> ·
          <span>3. E-Signature: <strong id="stSign" style="color:#5f6672;">Awaiting Approval</strong></span> ·
          <span>4. Archive: <strong id="stArchive" style="color:#5f6672;">Ready</strong></span>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="btnGenContract" class="btn-outline" style="cursor:pointer;">1. Generate Contract</button>
          <button type="button" id="btnApproveLegal" class="btn-outline" style="cursor:pointer;display:none;">2. Approve Legal Review</button>

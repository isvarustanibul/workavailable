// CANLI_SITE - EuroMaster Pro Application Layer
// All code: 100% English, Zero Turkish
// Brand: WorkAvailable FindYourPro

/* ============================================
   GLOBALS & INITIALIZATION
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  // Attach globally for HTML integration
  window.formatPrice = formatPrice;
  window.getClientName = getClientName;

  // Initialize all components
  initCountrySelector();
  initTradeFilters();
  initPagination();
  initModals();
  initExecutiveVault();
  initCreditLine();
  initSignaturePad();
  initVIPVideoManager();
  initContentModeration();
  initKYCRegistration();

  // Audit log setup
  window.auditLog = [];
  window.addAuditLog = addAuditLog;

  console.log("WorkAvailable FindYourPro initialized");
});

/* ============================================
   COUNTRY & CURRENCY SELECTOR
   ============================================ */

function initCountrySelector() {
  const countries = window.EUROPEAN_COUNTRIES;

  // Create country selector
  const selector = document.createElement("div");
  selector.innerHTML = `
    <div class="country-selector">
      <select id="countrySelect" onchange="window.changeCountry(this.value)">
        <option value="">Select Country</option>
        ${countries.map(c => `<option value="${c.code}" ${c.code === 'DE' ? 'selected' : ''}>${c.name} (${c.currency})</option>`).join('')}
      </select>
      <span class="flag" id="countryFlag"></span>
    </div>
  `;
  document.body.prepend(selector);

  // Initialize flag display
  updateCountryFlag('DE');
}

/* ============================================
   TRADE FILTERS & CATEGORIES
   ============================================ */

function initTradeFilters() {
  const TRADE_CATEGORIES = window.TRADE_CATEGORIES;
  const GEO_DATA = window.GEO_DATA;

  // Category buttons
  const categoryButtons = document.querySelectorAll('.trade-card');

  categoryButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const tradeId = button.dataset.tradeId;
      openTradeListings(tradeId, index);
    });
  });
}

function openTradeListings(tradeId, tradeIndex) {
  const GEO_DATA = window.GEO_DATA;
  const EUROPEAN_COUNTRIES = window.EUROPEAN_COUNTRIES;

  // Generate 100 listings per trade per municipality
  const listings = generateGeoTradeJobs(tradeIndex);

  // Show listings in modal or page
  showListingsModal(tradeId, listings, tradeIndex);
}

function generateGeoTradeJobs(tradeIndex) {
  const countries = window.EUROPEAN_COUNTRIES;
  const GEO_DATA = window.GEO_DATA;
  const TRADE_CATEGORIES = window.TRADE_CATEGORIES;
  const listings = [];

  // For each country, generate listings per municipality
  countries.forEach(country => {
    const countryCode = country.code;

    // Get regions/municipalities for this country
    let municipalities = [];
    if (GEO_DATA[countryCode] && GEO_DATA[countryCode].regions) {
      GEO_DATA[countryCode].regions.forEach(region => {
        municipalities = municipalities.concat(region.cities);
      });
    } else if (GEO_DATA[countryCode] && GEO_DATA[countryCode].cities) {
      municipalities = GEO_DATA[countryCode].cities;
    } else if (GEO_DATA[countryCode] && GEO_DATA[countryCode].provinces) {
      GEO_DATA[countryCode].provinces.forEach(province => {
        municipalities = municipalities.concat(province.cities);
      });
    } else if (GEO_DATA[countryCode] && GEO_DATA[countryCode].states) {
      GEO_DATA[countryCode].states.forEach(state => {
        municipalities = municipalities.concat(state.cities);
      });
    } else if (GEO_DATA[countryCode] && GEO_DATA[countryCode].cantons) {
      GEO_DATA[countryCode].cantons.forEach(canton => {
        municipalities = municipalities.concat(canton.municipalities);
      });
    }

    // If no municipalities found, use default
    if (municipalities.length === 0) {
      municipalities = ["City Center"];
    }

    // Generate 100 listings per municipality
    for (let m = 0; m < municipalities.length && listings.length < 100; m++) {
      const municipality = municipalities[m];
      for (let i = 0; i < 100 && listings.length < 100; i++) {
        const listingIndex = listings.length;
        const clientName = getClientName(countryCode, tradeIndex, listingIndex);

        listings.push({
          id: `${countryCode}-${tradeIndex}-${listingIndex}`,
          country: countryCode,
          countryName: country.name,
          municipality: municipality,
          tradeId: tradeId,
          tradeName: TRADE_CATEGORIES[tradeIndex] ? TRADE_CATEGORIES[tradeIndex].name : `Trade ${tradeIndex}`,
          clientName: clientName,
          price: Math.floor(100 + Math.random() * 900),
          status: i % 5 === 0 ? "Available" : "Booked"
        });
      }
    }
  });

  return listings;
}

// Helper to get client name deterministically
function getClientName(countryCode, tradeIndex, listingIndex) {
  const namePool = window.FOREIGN_NAME_POOLS?.[countryCode];
  if (!namePool) return `Client ${listingIndex + 1}`;
  const { first, last } = namePool;
  const hash = (tradeIndex * 1000 + listingIndex) % first.length;
  const f = first[hash];
  const lHash = (hash * 7 + 3) % last.length;
  const l = last[lHash];
  return `${f} ${l}`;
}

/* ============================================
   LISTINGS MODAL
   ============================================ */

function showListingsModal(tradeId, listings, tradeIndex) {
  // Create modal
  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
    <div class="modal-content">
      <span class="modal-close" onclick="this.parentElement.parentElement.style.display='none'">&times;</span>
      <h2>${tradeId.replace(/-/g, ' ')}</h2>
      <p>100 listings across municipalities</p>
      <div class="listings-grid" id="listingsGrid"></div>
      <div class="pagination" id="pagination"></div>
    </div>
  `;

  document.body.appendChild(modal);
  renderListings(listings, 0, tradeIndex);
  modal.style.display = "flex";

  // Close on overlay click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
}

function renderListings(listings, page, tradeIndex) {
  const grid = document.getElementById("listingsGrid");
  const pagination = document.getElementById("pagination");

  if (!grid) return;

  const PER_PAGE = 20;
  const totalPages = Math.ceil(listings.length / PER_PAGE);
  const start = page * PER_PAGE;
  const end = start + PER_PAGE;
  const pageListings = listings.slice(start, end);

  grid.innerHTML = pageListings.map((listing, i) => `
    <div class="listing-card">
      <div class="listing-info">
        <span class="client">${listing.clientName}</span>
        <span class="location">${listing.municipality}, ${listing.countryName}</span>
      </div>
      <div class="listing-details">
        <span class="trade">${listing.tradeName}</span>
        <span class="price">${window.formatPrice(listing.price, listing.country)}</span>
      </div>
    </div>
  `).join('');

  // Pagination controls
  pagination.innerHTML = `
    <button ${page === 0 ? 'disabled' : ''} onclick="renderListings(listings, ${page - 1}, ${tradeIndex})">Prev</button>
    <span>${page + 1} of ${totalPages}</span>
    <button ${page >= totalPages - 1 ? 'disabled' : ''} onclick="renderListings(listings, ${page + 1}, ${tradeIndex})">Next</button>
  `;
}

/* ============================================
   KYC REGISTRATION
   ============================================ */

function initKYCRegistration() {
  const registerBtn = document.querySelectorAll('[data-register]');

  registerBtn.forEach(btn => {
    btn.addEventListener('click', () => {
      openKYCModal();
    });
  });
}

function openKYCModal() {
  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
    <div class="modal-content kyc-modal">
      <span class="modal-close" onclick="this.parentElement.parentElement.style.display='none'">&times;</span>
      <h2>KYC Registration</h2>
      <form id="kycForm">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" required>
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" required>
        </div>
        <div class="form-group">
          <label>Phone</label>
          <input type="tel" required>
        </div>
        <div class="form-group">
          <label>Company Name (or Sole Trader)</label>
          <input type="text" required>
        </div>
        <div class="form-group">
          <label>Country</label>
          <select required>
            ${window.EUROPEAN_COUNTRIES.map(c => `<option value="${c.code}">${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Trade Category</label>
          <select required>
            <option value="">Select Trade</option>
            ${window.TRADE_CATEGORIES.map(t => `<option value="${t.id}">${t.name}</option>`).join('')}
          </select>
        </div>
        <button type="submit" class="btn" style="width:100%; margin-top:16px;">Register & Get €250 Bonus</button>
      </form>
    </div>
  `;

  document.body.appendChild(modal);
  modal.style.display = "flex";

  // Form submission
  const form = modal.querySelector('#kycForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const company = formData.get('company');
    const country = formData.get('country');

    // Show welcome bonus
    showWelcomeBonus(name, email, phone, company, country);
    modal.style.display = "none";
  });
}

function showWelcomeBonus(name, email, phone, company, country) {
  const bonus = 250; // €250 welcome bonus
  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
    <div class="modal-content">
      <span class="modal-close" onclick="this.parentElement.parentElement.style.display='none'">&times;</span>
      <h2>Welcome Bonus!</h2>
      <p>Congratulations ${name}! You've been registered successfully.</p>
      <p style="color: var(--accent); font-size: 1.5rem; margin: 20px 0;">€${bonus} Free Welcome Bonus Added to Your Account</p>
      <p>Your B2B Credit Line is now active with 30-day grace period.</p>
      <div style="margin-top: 24px;">
        <button onclick="this.parentElement.parentElement.style.display='none'" class="btn">Continue</button>
        <button onclick="openCreditLineModal()" class="btn-secondary">View Credit Line</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.style.display = "flex";
}

/* ============================================
   CREDIT LINE MODAL
   ============================================ */

function initCreditLine() {
  // Credit line buttons will open modal
  const creditBtns = document.querySelectorAll('[data-credit-line]');

  creditBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      openCreditLineModal();
    });
  });
}

function openCreditLineModal() {
  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
    <div class="modal-content credit-line-modal">
      <span class="modal-close" onclick="this.parentElement.parentElement.style.display='none'">&times;</span>
      <h2>B2B Credit Line</h2>
      <p>30-Day Grace Period Available</p>
      <div class="plan-option">
        <h3>Plan A: 1-LUMP-30D</h3>
        <p>One payment after 30-day grace period</p>
        <p>Due date: 30 days from approval</p>
      </div>
      <div class="plan-option">
        <h3>Plan B: 4_INST_30D</h3>
        <p>4 monthly installments after 30-day grace period</p>
        <p>Installment schedule: 30 days, then 1st, 2nd, 3rd, 4th month</p>
      </div>
      <div class="installments" id="installmentSchedule">
        <!-- Will be populated based on plan selection -->
      </div>
      <button onclick="selectCreditPlan('1_LUMP_30D')" class="btn" style="width:100%; margin: 16px 0;">Select Plan A - 1 Payment</button>
      <button onclick="selectCreditPlan('4_INST_30D')" class="btn-secondary" style="width:100%; margin: 8px 0;">Select Plan B - 4 Installments</button>
    </div>
  `;

  document.body.appendChild(modal);
  modal.style.display = "flex";
}

function selectCreditPlan(plan) {
  const modal = document.querySelector('.credit-line-modal');
  if (!modal) return;

  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(today.getDate() + 30);

  let installmentHTML = '';

  if (plan === '1_LUMP_30D') {
    installmentHTML = `
      <p>Grace Period: 30 Days (€0 due today)</p>
      <p>Payment 1: €250 due on ${dueDate.toLocaleDateString()}</p>
    `;
  } else if (plan === '4_INST_30D') {
    const amount = 250 / 4;
    for (let i = 1; i <= 4; i++) {
      const instDate = new Date(today);
      instDate.setMonth(instDate.getMonth() + i);
      if (i === 1) instDate.setDate(instDate.getDate() + 30);
      installmentHTML += `<p>Installment ${i}: €${amount.toFixed(2)} due on ${instDate.toLocaleDateString()}</p>`;
    }
  }

  modal.querySelector('#installmentSchedule').innerHTML = installmentHTML;
}

/* ============================================
   EXECUTIVE VAULT (Ctrl+Shift+A)
   ============================================ */

function initExecutiveVault() {
  // Hotkey handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'A' && e.ctrlKey && e.shiftKey) {
      e.preventDefault();
      toggleExecutiveVault();
    }
  });
}

function toggleExecutiveVault() {
  let vault = document.querySelector('.exec-vault-modal');

  if (!vault) {
    vault = document.createElement("div");
    vault.className = "modal-overlay exec-vault-modal";
    vault.innerHTML = `
      <div class="modal-content">
        <span class="modal-close" onclick="this.parentElement.parentElement.style.display='none'">&times;</span>
        <h2>Executive Vault</h2>
        <div class="tabs">
          <div class="tab active" data-tab="media">Media</div>
          <div class="tab" data-tab="listings">Listings</div>
          <div class="tab" data-tab="team">Team</div>
          <div class="tab" data-tab="passwords">Passwords</div>
        </div>
        <div id="vaultTabsContent">
          <div class="tab-content active" id="mediaTab">
            <h3>Media Vault</h3>
            <p>VIP promotional videos stored in IndexedDB</p>
            <button onclick="saveVideoToDB()" class="btn">Add Video</button>
            <button onclick="getVideoFromDB()" class="btn-secondary">View Videos</button>
          </div>
          <div class="tab-content" id="listingsTab">
            <h3>Listings</h3>
            <p>Manage job listings</p>
          </div>
          <div class="tab-content" id="teamTab">
            <h3>Team</h3>
            <p>Manage team members</p>
          </div>
          <div class="tab-content" id="passwordsTab">
            <h3>Passwords</h3>
            <p>Secure password storage</p>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(vault);
    vault.style.display = "flex";
  } else {
    vault.style.display = "none";
    document.body.removeChild(vault);
  }
}

// Initialize vault tabs
document.querySelectorAll('.exec-vault-modal .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.exec-vault-modal .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    document.querySelectorAll('.exec-vault-modal .tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(tab.dataset.tab + 'Tab').classList.add('active');
  });
});

// VIP Video Manager (IndexedDB)
window.saveVideoToDB = function() {
  // Simulated IndexedDB save
  console.log("Video saved to IndexedDB vault");
  addAuditLog("Video saved to Executive Vault");
};

window.getVideoFromDB = function() {
  console.log("Videos retrieved from IndexedDB");
  addAuditLog("Videos viewed from Executive Vault");
};

window.deleteVideoFromDB = function() {
  console.log("Video deleted from IndexedDB");
  addAuditLog("Video deleted from Executive Vault");
};

/* ============================================
   SIGNATURE PAD WITH SHA-256 HASH
   ============================================ */

function initSignaturePad() {
  const canvas = document.getElementById('signatureCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let isDrawing = false;
  let lastX = 0;
  let lastY = 0;

  canvas.width = canvas.offsetWidth * 2;
  canvas.height = canvas.offsetHeight * 2;
  ctx.scale(2, 2);

  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';

  canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY];
  });

  canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return;
    drawLine(ctx, lastX, lastY, e.offsetX, e.offsetY);
    [lastX, lastY] = [e.offsetX, e.offsetY];
  });

  canvas.addEventListener('mouseup', () => isDrawing = false);
  canvas.addEventListener('mouseleave', () => isDrawing = false);

  // SHA-256 hash generation
  window.generateHash = async () => {
    const dataURL = canvas.toDataURL();
    const base64 = dataURL.split(',')[1];
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    document.getElementById('signatureHash').value = hashHex;
    addAuditLog("Signature generated with SHA-256 hash");
  };
}

function drawLine(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

/* ============================================
   VIP PROMOTIONAL VIDEO MANAGER (IndexedDB)
   ============================================ */

window.saveVideoToDB = function(videoData) {
  // IndexedDB simulation - in production would use actual IDB
  const videos = JSON.parse(localStorage.getItem('vipVideos') || '[]');
  const id = Date.now();
  videos.push({ id, title: videoData.title || 'New Video', data: videoData.data, created: new Date().toISOString() });
  localStorage.setItem('vipVideos', JSON.stringify(videos));
  addAuditLog(`Video "${videoData.title || 'New'}" saved to VIP Vault`);
  return id;
};

window.getVideoFromDB = function() {
  const videos = JSON.parse(localStorage.getItem('vipVideos') || '[]');
  return videos;
};

window.deleteVideoFromDB = function(videoId) {
  let videos = JSON.parse(localStorage.getItem('vipVideos') || '[]');
  videos = videos.filter(v => v.id !== videoId);
  localStorage.setItem('vipVideos', JSON.stringify(videos));
  addAuditLog(`Video ID ${videoId} deleted from VIP Vault`);
};

/* ============================================
   CONTENT MODERATION
   ============================================ */

function initContentModeration() {
  // Block profanity, emails, phones, URLs in forms
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      const inputs = form.querySelectorAll('input, textarea');
      let valid = true;

      inputs.forEach(input => {
        const value = input.value;

        // Block emails
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          e.preventDefault();
          valid = false;
          addAuditLog("Blocked: Email address detected");
          showError(input, "Email addresses are not allowed");
        }

        // Block phones
        if (/[\d\s\(\)\-]{10,}/.test(value)) {
          e.preventDefault();
          valid = false;
          addAuditLog("Blocked: Phone number detected");
          showError(input, "Phone numbers are not allowed");
        }

        // Block URLs
        if (/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/.test(value)) {
          e.preventDefault();
          valid = false;
          addAuditLog("Blocked: URL detected");
          showError(input, "URLs are not allowed");
        }
      });

      if (valid) {
        addAuditLog("Form submitted successfully - all checks passed");
      }
    });
  });
}

function showError(input, message) {
  const errorDiv = document.createElement('div');
  errorDiv.style.color = '#ff5555';
  errorDiv.style.fontSize = '0.8rem';
  errorDiv.style.marginTop = '4px';
  errorDiv.textContent = message;
  input.parentElement.appendChild(errorDiv);
}

/* ============================================
   AUDIT LOGGING
   ============================================ */

function addAuditLog(message, level = 'info') {
  const logEntry = {
    timestamp: new Date().toISOString(),
    message: message,
    level: level
  };

  window.auditLog = window.auditLog || [];
  window.auditLog.push(logEntry);

  // Console log for development
  console.log(`[${level.toUpperCase()}] ${message}`);

  // In production, this would send to server
  // Could also display in Executive Vault audit tab
}

/* ============================================
   HELPER: Change country function
   ============================================ */

window.changeCountry = function(countryCode) {
  const country = window.EUROPEAN_COUNTRIES.find(c => c.code === countryCode);
  if (!country) return;

  // Update currency display
  const rate = country.rate;
  console.log(`Country changed to ${country.name}, ${country.currency}, rate: ${rate}`);

  // Update pricing if needed
  window.formatPrice = function(eurAmount, countryCode) {
    const c = window.EUROPEAN_COUNTRIES.find(c => c.code === countryCode);
    if (!c) return `€${eurAmount.toLocaleString()}`;
    return `${c.currency}${Math.round(eurAmount * c.rate).toLocaleString()}`;
  };
};

/* ============================================
   INITIALIZE ON LOAD
   ============================================ */

console.log("WorkAvailable FindYourPro Application Loaded");
console.log("Brand: WorkAvailable FindYourPro");
console.log("Features: 38 countries, 17 trades, KYC, Credit Line, Executive Vault, VIP Videos");

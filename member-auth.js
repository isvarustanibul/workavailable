(function () {
  function openMemberForm(mode = "register") {
    const existing = document.getElementById("memberAuthModal");
    if (existing) existing.remove();

    let currentMode = mode;
    const modal = document.createElement("div");
    modal.id = "memberAuthModal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(17,24,39,0.6);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;";

    modal.innerHTML = `
      <div style="background:#ffffff;color:#1c1e21;padding:28px;border-radius:14px;width:100%;max-width:440px;box-shadow:0 20px 40px rgba(0,0,0,0.2);position:relative;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
        <button type="button" id="memberClose" style="position:absolute;top:16px;right:18px;background:none;border:none;font-size:1.5rem;color:#5f6672;cursor:pointer;">&times;</button>
        <h2 id="memberTitle" style="margin:0 0 6px;font-size:1.4rem;font-weight:700;">Pro & Company Registration</h2>
        <p id="memberSubtitle" style="margin:0 0 18px;font-size:0.88rem;color:#2cb34f;font-weight:600;">Free registration & unlimited free quotes during launch phase</p>

        <form id="memberForm" style="display:flex;flex-direction:column;gap:11px;">
          <div id="memberExtra" style="display:flex;flex-direction:column;gap:11px;">
            <select id="memberRole" style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:0.95rem;">
              <option value="professional">Tradesperson / Independent Pro</option>
              <option value="company">Service Company / Contractor</option>
              <option value="customer">Client / Homeowner</option>
            </select>
            <input id="memberName" type="text" placeholder="Full Name or Company Name" style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:0.95rem;" />
            <input id="memberPhone" type="tel" placeholder="Phone Number (with Country Code)" style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:0.95rem;" />
            <select id="memberCountry" style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:0.95rem;">
              <option value="">Select Country</option>
            </select>
            <input id="memberCity" type="text" placeholder="City / Municipality" style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:0.95rem;" />
            <select id="memberCategory" style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:0.95rem;">
              <option value="">Select Service / Trade Category</option>
            </select>
          </div>

          <input id="memberEmail" type="email" placeholder="Business or Personal Email" required style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:0.95rem;" />
          <input id="memberPassword" type="password" placeholder="Password (min. 8 characters)" minlength="8" required style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:0.95rem;" />

          <button type="submit" id="memberSubmit" style="width:100%;padding:12px;background:#2cb34f;color:#ffffff;border:none;border-radius:8px;font-size:1rem;font-weight:600;cursor:pointer;margin-top:4px;">Create Free Account</button>
        </form>

        <div style="margin-top:14px;text-align:center;border-top:1px solid #e5e7eb;padding-top:12px;">
          <button type="button" id="memberSwitch" style="background:none;border:none;color:#2cb34f;font-weight:600;font-size:0.92rem;cursor:pointer;">Already have an account? Log In</button>
        </div>
        <p id="memberMessage" style="margin:10px 0 0;font-size:0.88rem;text-align:center;font-weight:500;"></p>
      </div>
    `;

    document.body.appendChild(modal);

    const countrySelect = modal.querySelector("#memberCountry");
    const categorySelect = modal.querySelector("#memberCategory");

    (window.EUROPEAN_COUNTRIES || []).forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.code;
      opt.textContent = `${c.name} (${c.currency})`;
      countrySelect.appendChild(opt);
    });

    (window.TRADE_CATEGORIES || []).forEach(t => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.name;
      categorySelect.appendChild(opt);
    });

    const form = modal.querySelector("#memberForm");
    const message = modal.querySelector("#memberMessage");
    const submit = modal.querySelector("#memberSubmit");
    const extraFields = modal.querySelector("#memberExtra");
    const nameInput = modal.querySelector("#memberName");
    const cityInput = modal.querySelector("#memberCity");

    function refresh() {
      const isReg = currentMode === "register";
      modal.querySelector("#memberTitle").textContent = isReg ? "Pro & Company Registration" : "Member Sign In";
      modal.querySelector("#memberSubtitle").style.display = isReg ? "block" : "none";
      extraFields.style.display = isReg ? "flex" : "none";
      submit.textContent = isReg ? "Create Free Account" : "Sign In";
      modal.querySelector("#memberSwitch").textContent = isReg
        ? "Already have an account? Log In"
        : "New to GotAJob FindYourPro? Register Free";

      nameInput.required = isReg;
      countrySelect.required = isReg;
      cityInput.required = isReg;
      categorySelect.required = isReg;
      message.textContent = "";
    }

    modal.querySelector("#memberClose").onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

    modal.querySelector("#memberSwitch").onclick = () => {
      currentMode = currentMode === "register" ? "login" : "register";
      refresh();
    };

    form.onsubmit = async (event) => {
      event.preventDefault();
      message.style.color = "#5f6672";
      message.textContent = "Processing...";

      const client = window.workavailableSupabase;
      if (!client) {
        message.style.color = "#dc2626";
        message.textContent = "Database connection unavailable. Please try again later.";
        return;
      }

      const email = modal.querySelector("#memberEmail").value.trim();
      const password = modal.querySelector("#memberPassword").value;
      const role = modal.querySelector("#memberRole").value;
      const fullName = nameInput.value.trim();
      const phone = modal.querySelector("#memberPhone").value.trim();
      const country = countrySelect.value;
      const city = cityInput.value.trim();
      const category = categorySelect.value;

      submit.disabled = true;

      try {
        let result;
        if (currentMode === "register") {
          result = await client.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName,
                member_type: role,
                phone: phone,
                country: country,
                city: city,
                trade_category: category,
                free_quotes_enabled: true,
                platform: "gotajobfindyourpro.com"
              }
            }
          });
        } else {
          result = await client.auth.signInWithPassword({
            email,
            password
          });
        }

        if (result.error) throw result.error;

        message.style.color = "#2cb34f";
        message.textContent = currentMode === "register"
          ? "Registration successful! Please check your email to verify your account."
          : "Sign in successful! Redirecting...";

        if (currentMode === "login") {
          setTimeout(() => modal.remove(), 1200);
        }
      } catch (error) {
        message.style.color = "#dc2626";
        message.textContent = error.message || "Authentication failed.";
      } finally {
        submit.disabled = false;
      }
    };

    refresh();
  }

  window.openMemberRegister = () => openMemberForm("register");
  window.openMemberLogin = () => openMemberForm("login");
})();

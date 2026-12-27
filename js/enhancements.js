/* =========================================
   AMMAR MARKET - Deals Strip, Dark Mode, Voice Search, Barcode Scanner, Recent Searches & Request Product
   ========================================= */

(function () {
  const WHATSAPP_NUMBER = "9647736215090";
  const THEME_KEY = "ammar_market_theme_v1";
  const RECENT_KEY = "ammar_market_recent_searches_v1";
  const HTML5_QRCODE_CDN = "https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js";

  let html5QrScanner = null;
  let activeSearchInput = null;

  function isEn() {
    return window.AppLang && window.AppLang.current === "en";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================
  // 1. Dark Mode (الوضع الليلي)
  // =========================================
  function initDarkMode() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);

    const headerActions = document.querySelector(".header-actions");
    if (!headerActions || document.getElementById("theme-toggle-btn")) return;

    const btn = document.createElement("button");
    btn.id = "theme-toggle-btn";
    btn.type = "button";
    btn.className = "header-tool-btn theme-btn";
    btn.title = isEn() ? "Toggle Dark Mode" : "تبديل الوضع الليلي";
    btn.textContent = saved === "dark" ? "☀️" : "🌙";

    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      btn.textContent = next === "dark" ? "☀️" : "🌙";
    });

    headerActions.appendChild(btn);
  }

  // =========================================
  // 2. Today's Deals Strip (عروض اليوم / التخفيضات)
  // =========================================
  async function initDealsStrip() {
    // تظهر في الصفحة الرئيسية فقط
    const isProductsPage = window.location.pathname.includes("products.html");
    if (isProductsPage) return;

    try {
      const res = await fetch(`./data/metadata.json?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return;
      const meta = await res.json();
      const offers = Array.isArray(meta.offers) ? meta.offers : [];
      if (!offers.length) return;

      const mainEl = document.querySelector("main") || document.body;
      const section = document.createElement("section");
      section.id = "deals-section";
      section.className = "deals-section container";

      const title = isEn() ? "🔥 Today's Deals & Discounts" : "🔥 عروض اليوم والتخفيضات";
      const currency = isEn() ? "IQD" : "د.ع";

      section.innerHTML = `
        <div class="deals-header">
          <h2>${title}</h2>
          <span class="deals-badge">${offers.length} ${isEn() ? "Offers" : "عرض"}</span>
        </div>
        <div class="deals-strip">
          ${offers.map((o) => {
            const oldP = Number(o.oldPrice) || 0;
            const newP = Number(o.newPrice) || 0;
            const savePct = oldP > newP ? Math.round(((oldP - newP) / oldP) * 100) : 0;
            return `
              <div class="deal-card">
                ${savePct > 0 ? `<span class="deal-discount-tag">-${savePct}%</span>` : ""}
                <div class="deal-name">${escapeHtml(o.name)}</div>
                <div class="deal-prices">
                  ${oldP > 0 ? `<span class="deal-old-price">${oldP.toLocaleString("en-US")} ${currency}</span>` : ""}
                  <strong class="deal-new-price">${newP.toLocaleString("en-US")} ${currency}</strong>
                </div>
                ${window.AppNotes ? window.AppNotes.getButtonHtml({ id: o.id || o.name, name: o.name, price: newP }) : ""}
              </div>
            `;
          }).join("")}
        </div>
      `;

      const firstSection = mainEl.querySelector("section");
      if (firstSection && firstSection.nextSibling) {
        mainEl.insertBefore(section, firstSection.nextSibling);
      } else {
        mainEl.prepend(section);
      }
    } catch {
      // تجاهل بصمت في حال عدم وجود عروض
    }
  }

  // =========================================
  // 3. Recent Searches (آخر 5 عمليات بحث)
  // =========================================
  function getRecentSearches() {
    try {
      return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
    } catch {
      return [];
    }
  }

  function addRecentSearch(term) {
    const clean = String(term || "").trim();
    if (clean.length < 2) return;
    let list = getRecentSearches().filter((x) => x !== clean);
    list.unshift(clean);
    list = list.slice(0, 5);
    localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    renderRecentChips();
  }

  function renderRecentChips() {
    const wrap = document.getElementById("recent-searches-wrap");
    if (!wrap) return;
    const list = getRecentSearches();
    if (!list.length) {
      wrap.classList.add("hidden");
      return;
    }
    wrap.classList.remove("hidden");
    const label = isEn() ? "Recent:" : "آخر البحث:";
    wrap.innerHTML = `
      <span class="recent-label">${label}</span>
      ${list.map((term) => `<button type="button" class="recent-chip" data-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`).join("")}
    `;
  }

  // =========================================
  // 4. Voice Search (🎤) & Barcode Scanner (📷)
  // =========================================
  function triggerSearch(input, value) {
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    addRecentSearch(value);
  }

  function startVoiceSearch(input, micBtn) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      alert(isEn() ? "Voice search is not supported on this browser." : "البحث الصوتي غير مدعوم في هذا المتصفح.");
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = isEn() ? "en-US" : "ar-IQ";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    micBtn.classList.add("listening");
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      triggerSearch(input, transcript);
    };
    recognition.onerror = () => {
      micBtn.classList.remove("listening");
    };
    recognition.onend = () => {
      micBtn.classList.remove("listening");
    };
    recognition.start();
  }

  function loadQrLibrary() {
    return new Promise((resolve, reject) => {
      if (window.Html5Qrcode) return resolve(window.Html5Qrcode);
      const s = document.createElement("script");
      s.src = HTML5_QRCODE_CDN;
      s.onload = () => resolve(window.Html5Qrcode);
      s.onerror = () => reject(new Error("Failed to load scanner"));
      document.head.appendChild(s);
    });
  }

  async function stopBarcodeScanner() {
    const modal = document.getElementById("barcode-modal");
    if (modal) modal.classList.add("hidden");
    if (html5QrScanner) {
      try {
        await html5QrScanner.stop();
        html5QrScanner.clear();
      } catch {}
      html5QrScanner = null;
    }
  }

  async function openBarcodeScanner(input) {
    activeSearchInput = input;
    let modal = document.getElementById("barcode-modal");
    if (!modal) {
      document.body.insertAdjacentHTML("beforeend", `
        <div id="barcode-modal" class="modal-overlay hidden" role="dialog" aria-modal="true">
          <div class="modal-box">
            <div class="modal-header">
              <h3>📷 ${isEn() ? "Barcode Price Scanner" : "فاحص السعر بالباركود"}</h3>
              <button type="button" class="modal-close-btn" id="close-barcode-btn">✕</button>
            </div>
            <div class="modal-body">
              <div id="barcode-reader" style="width:100%;"></div>
              <p id="barcode-status" class="barcode-status">${isEn() ? "Point your camera at the product barcode..." : "وجّه الكاميرا نحو باركود المنتج..."}</p>
            </div>
          </div>
        </div>
      `);
      modal = document.getElementById("barcode-modal");
      document.getElementById("close-barcode-btn").addEventListener("click", stopBarcodeScanner);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) stopBarcodeScanner();
      });
    }

    modal.classList.remove("hidden");
    const statusEl = document.getElementById("barcode-status");

    try {
      await loadQrLibrary();
      html5QrScanner = new window.Html5Qrcode("barcode-reader");
      await html5QrScanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 140 } },
        (decodedText) => {
          stopBarcodeScanner();
          if (activeSearchInput) {
            triggerSearch(activeSearchInput, decodedText);
          }
        },
        () => {}
      );
    } catch (err) {
      statusEl.textContent = isEn()
        ? "Could not access camera. Please allow camera permission."
        : "تعذر فتح الكاميرا. يرجى السماح بصلاحية الكاميرا للمتصفح.";
    }
  }

    function enhanceSearchBar() {
    const searchInput = document.querySelector('input[type="search"], #search-input, #hero-search-input');
    if (!searchInput || document.getElementById("search-tools-bar")) return;

    const parent = searchInput.parentElement;

    const tools = document.createElement("div");
    tools.id = "search-tools-bar";
    tools.className = "search-tools-bar";
    tools.innerHTML = `
      <button type="button" id="voice-search-btn" class="search-icon-btn" title="بحث صوتي">🎤</button>
      <button type="button" id="barcode-scan-btn" class="search-icon-btn" title="مسح الباركود">📷</button>
    `;

    // إذا كان هناك زر "بحث" داخل نفس الشريط، نضع الأيقونات بجانبه بشكل مرتب بدون تداخل
    const submitBtn = parent.querySelector('button[type="submit"], .search-btn, button');
    if (submitBtn && submitBtn !== tools) {
      tools.classList.add("inline-tools");
      parent.insertBefore(tools, submitBtn);
    } else {
      parent.classList.add("enhanced-search-parent");
      parent.appendChild(tools);
    }

    const recentWrap = document.createElement("div");
    recentWrap.id = "recent-searches-wrap";
    recentWrap.className = "recent-searches-wrap hidden";
    parent.insertAdjacentElement("afterend", recentWrap);

    document.getElementById("voice-search-btn").addEventListener("click", (e) => {
      startVoiceSearch(searchInput, e.currentTarget);
    });

    document.getElementById("barcode-scan-btn").addEventListener("click", () => {
      openBarcodeScanner(searchInput);
    });

    recentWrap.addEventListener("click", (e) => {
      const chip = e.target.closest(".recent-chip");
      if (chip) triggerSearch(searchInput, chip.getAttribute("data-term"));
    });

    let saveTimer = null;
    searchInput.addEventListener("input", () => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        if (searchInput.value.trim().length >= 2) {
          addRecentSearch(searchInput.value);
        }
        checkEmptyResultsAndShowRequest(searchInput.value.trim());
      }, 700);
    });

    renderRecentChips();
  }


  // =========================================
  // 5. Request Missing Product via WhatsApp (اطلب توفير منتج)
  // =========================================
  function checkEmptyResultsAndShowRequest(query) {
    let box = document.getElementById("request-product-box");
    const cardsCount = document.querySelectorAll(".product-card").length;

    if (!query || cardsCount > 0) {
      if (box) box.classList.add("hidden");
      return;
    }

    if (!box) {
      const targetGrid = document.querySelector(".products-grid, #products-grid, #featured-grid, main");
      if (!targetGrid) return;
      box = document.createElement("div");
      box.id = "request-product-box";
      box.className = "request-product-box";
      targetGrid.insertAdjacentElement("afterend", box);
    }

    const msg = `مرحباً أسواق عمار، بحثت في الموقع عن المنتج التالي ولم أجده:\n🔎 ${query}\nهل يمكنكم توفيره؟`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

    box.classList.remove("hidden");
    box.innerHTML = `
      <p>${isEn() ? `Didn't find "${escapeHtml(query)}"?` : `لم تجد «${escapeHtml(query)}» في القائمة؟`}</p>
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-request-wa">
        💬 ${isEn() ? "Request this product via WhatsApp" : "اطلب توفير هذا المنتج عبر واتساب"}
      </a>
    `;
  }

  function initAll() {
    initDarkMode();
    initDealsStrip();
    enhanceSearchBar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();

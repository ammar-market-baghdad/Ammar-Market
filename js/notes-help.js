/* =========================================
   AMMAR MARKET - Smart Cart Notes, Direct WhatsApp Order + Official Invoice Verifier & PDF Export
   ========================================= */

(function () {
  const STORAGE_KEY = "ammar_market_notes_v1";
  const BUDGET_KEY = "ammar_market_budget_v1";
  const WHATSAPP_NUMBER = "9647736215090";
  const SITE_BASE_URL = "https://ammar-market-baghdad.github.io/Ammar-Market/";
  const JSPDF_CDN = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";

  const UI_TEXT = {
    ar: {
      notesBtn: "ملاحظاتي",
      helpBtn: "المساعدة",
      addToNotes: "+ إضافة للملاحظات",
      addedToNotes: "✓ في الملاحظات",
      notesTitle: "سلة ملاحظاتي",
      notesEmpty: "لا توجد منتجات في ملاحظاتك حالياً. اضغط على «+ إضافة للملاحظات» في أي منتج لحفظه هنا.",
      deleteItem: "حذف",
      clearAll: "مسح الكل",
      copyList: "نسخ القائمة",
      exportPdf: "تصدير PDF",
      sendWhatsapp: "إرسال الطلب واتساب مباشرة",
      exportingPdf: "جاري التصدير...",
      copiedTitle: "تم نسخ القائمة بنجاح",
      copiedBadge: "✓ تم النسخ تلقائياً إلى الحافظة",
      copyAgain: "نسخ مرة أخرى",
      totalLabel: "المجموع الكلي:",
      budgetLabel: "حاسبة الميزانية (اختياري):",
      budgetPlaceholder: "أدخل ميزانيتك (مثلاً 25000)",
      budgetRemaining: "المتبقي من الميزانية:",
      budgetExceeded: "تجاوزت الميزانية بمقدار:",
      currency: "د.ع",
      close: "إغلاق",
      confirmClearTitle: "تأكيد مسح الملاحظات",
      confirmClearDesc: "هل أنت متأكد أنك تريد حذف جميع المنتجات من قائمة ملاحظاتك؟",
      confirmYes: "نعم، مسح الكل",
      confirmCancel: "إلغاء",
      pdfTitle: "فاتورة طلب – أسواق عمار",
      pdfSubtitle: "بغداد – البياع • واتساب: 07736215090",
      pdfDate: "التاريخ:",
      pdfOrderNo: "رقم الطلب:",
      pdfColNum: "#",
      pdfColName: "اسم المنتج",
      pdfColQty: "الكمية",
      pdfColPrice: "المجموع",
      pdfCountLabel: "عدد الأصناف:",
      verifyTitle: "✓ فاتورة رسمية معتمدة (أسعار النظام)",
      verifyLoading: "جاري التحقق من الأسعار الرسمية...",
      helpTitle: "دليل استخدام موقع أسواق عمار",
      helpSteps: [
        { title: "1. البحث السريع والصوتي والباركود", desc: "اكتب اسم المنتج أو اضغط على 🎤 للبحث بصوتك، أو 📷 لمسح باركود المنتج بكاميرا الهاتف." },
        { title: "2. سلة الملاحظات والطلب عبر واتساب", desc: "أضف المنتجات وحدد الكمية (+ / -) ثم اضغط «إرسال الطلب واتساب مباشرة» لفتح محادثة أسواق عمار فوراً." },
        { title: "3. حاسبة الميزانية", desc: "أدخل ميزانيتك داخل قائمة «ملاحظاتي» لتتابع المبلغ المتبقي لك أثناء التسوق." },
        { title: "4. الوضع الليلي وإضافة التطبيق للهاتف", desc: "استخدم زر 🌙 للوضع الليلي، وأضف الموقع للشاشة الرئيسية لتصفحه كتطبيق سريع." }
      ]
    },
    en: {
      notesBtn: "My Notes",
      helpBtn: "Help",
      addToNotes: "+ Add to Notes",
      addedToNotes: "✓ Saved in Notes",
      notesTitle: "My Shopping Notes",
      notesEmpty: "Your notes list is empty. Tap «+ Add to Notes» on any product to save it.",
      deleteItem: "Delete",
      clearAll: "Clear All",
      copyList: "Copy List",
      exportPdf: "Export PDF",
      sendWhatsapp: "Send Order via WhatsApp",
      exportingPdf: "Exporting...",
      copiedTitle: "List Copied Successfully",
      copiedBadge: "✓ Automatically copied to clipboard",
      copyAgain: "Copy Again",
      totalLabel: "Total Amount:",
      budgetLabel: "Budget Calculator (Optional):",
      budgetPlaceholder: "Enter budget (e.g. 25000)",
      budgetRemaining: "Remaining Budget:",
      budgetExceeded: "Over Budget by:",
      currency: "IQD",
      close: "Close",
      confirmClearTitle: "Confirm Clear All",
      confirmClearDesc: "Are you sure you want to delete all items from your notes list?",
      confirmYes: "Yes, Clear All",
      confirmCancel: "Cancel",
      pdfTitle: "Order Invoice – AMMAR MARKET",
      pdfSubtitle: "Baghdad – Al-Bayaa • WhatsApp: 07736215090",
      pdfDate: "Date:",
      pdfOrderNo: "Order #:",
      pdfColNum: "#",
      pdfColName: "Product Name",
      pdfColQty: "Qty",
      pdfColPrice: "Subtotal",
      pdfCountLabel: "Total Items:",
      verifyTitle: "✓ Official Verified Invoice",
      verifyLoading: "Verifying official prices...",
      helpTitle: "How to Use AMMAR MARKET",
      helpSteps: [
        { title: "1. Fast, Voice & Barcode Search", desc: "Type a product name, tap 🎤 for voice search, or 📷 to scan a product barcode." },
        { title: "2. Notes Cart & Direct WhatsApp Order", desc: "Add items, adjust quantities (+ / -), then tap «Send Order via WhatsApp» to open AMMAR MARKET chat directly." },
        { title: "3. Budget Calculator", desc: "Enter your budget inside «My Notes» to track your remaining amount while shopping." },
        { title: "4. Dark Mode & Home Screen", desc: "Toggle 🌙 for Dark Mode and add the site to your home screen for quick access." }
      ]
    }
  };

  let lastCopiedText = "";
  let uiInjected = false;
  let cachedLogoImg = null;

  function lang() {
    return (window.AppLang && window.AppLang.current === "en") ? "en" : "ar";
  }

  function t(key) {
    return UI_TEXT[lang()][key];
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDateTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString(lang() === "ar" ? "ar-IQ" : "en-GB", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return iso;
    }
  }

  function getNotes() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      return list.map((item) => ({
        ...item,
        qty: Math.max(1, Number(item.qty) || 1)
      }));
    } catch {
      return [];
    }
  }

  function saveNotes(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    updateBadge();
    syncCardButtons();
  }

  function hasNote(id) {
    return getNotes().some((item) => String(item.id) === String(id));
  }

  function toggleNote(item) {
    const notes = getNotes();
    const idx = notes.findIndex((n) => String(n.id) === String(item.id));
    if (idx > -1) {
      notes.splice(idx, 1);
    } else {
      notes.unshift({
        id: String(item.id),
        name: item.name,
        price: Number(item.price) || 0,
        qty: 1,
        date: new Date().toISOString()
      });
    }
    saveNotes(notes);
    const modal = document.getElementById("notes-modal");
    if (modal && !modal.classList.contains("hidden")) {
      renderNotesModal();
    }
  }

  function changeQty(id, delta) {
    const notes = getNotes();
    const item = notes.find((n) => String(n.id) === String(id));
    if (!item) return;
    item.qty = Math.max(1, (Number(item.qty) || 1) + delta);
    saveNotes(notes);
    renderNotesModal();
  }

  function removeNote(id) {
    saveNotes(getNotes().filter((n) => String(n.id) !== String(id)));
    renderNotesModal();
  }

  function updateBadge() {
    const badge = document.getElementById("notes-count-badge");
    if (!badge) return;
    const notes = getNotes();
    const totalCount = notes.reduce((sum, n) => sum + (Number(n.qty) || 1), 0);
    badge.textContent = totalCount;
    badge.classList.toggle("hidden", totalCount === 0);
  }

  function syncCardButtons() {
    document.querySelectorAll(".note-card-btn").forEach((btn) => {
      const id = btn.getAttribute("data-id");
      const saved = hasNote(id);
      btn.classList.toggle("saved", saved);
      btn.textContent = saved ? t("addedToNotes") : t("addToNotes");
    });
  }

  function ensureButtonsOnAllCards() {
    document.querySelectorAll(".product-card").forEach((card) => {
      if (card.querySelector(".note-card-btn")) return;

      const idEl = card.querySelector(".product-id");
      const nameEl = card.querySelector(".product-name");
      const priceEl = card.querySelector(".product-price");

      const name = nameEl ? nameEl.textContent.trim() : "";
      if (!name) return;

      const id = idEl ? idEl.textContent.replace("#", "").trim() : name;
      const rawPrice = priceEl ? priceEl.textContent.replace(/[^\d.]/g, "") : "0";
      const price = Number(rawPrice) || 0;
      const saved = hasNote(id);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `note-card-btn${saved ? " saved" : ""}`;
      btn.setAttribute("data-id", id);
      btn.setAttribute("data-name", name);
      btn.setAttribute("data-price", String(price));
      btn.textContent = saved ? t("addedToNotes") : t("addToNotes");
      card.appendChild(btn);
    });
  }

  function startCardObserver() {
    ensureButtonsOnAllCards();
    const observer = new MutationObserver(() => ensureButtonsOnAllCards());
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function calculateTotal(notes) {
    return notes.reduce((sum, n) => sum + (Number(n.price) || 0) * (Number(n.qty) || 1), 0);
  }

  function updateBudgetUI(total) {
    const input = document.getElementById("notes-budget-input");
    const statusEl = document.getElementById("notes-budget-status");
    const barFill = document.getElementById("notes-budget-fill");
    const barWrap = document.getElementById("notes-budget-bar-wrap");
    if (!input || !statusEl || !barFill || !barWrap) return;

    const budget = Number(input.value) || 0;
    if (budget <= 0) {
      statusEl.textContent = "";
      barWrap.classList.add("hidden");
      return;
    }

    barWrap.classList.remove("hidden");
    const pct = Math.min(100, Math.round((total / budget) * 100));
    barFill.style.width = `${pct}%`;

    const diff = budget - total;
    if (diff >= 0) {
      barFill.classList.remove("over");
      statusEl.className = "budget-status ok";
      statusEl.textContent = `${t("budgetRemaining")} ${diff.toLocaleString("en-US")} ${t("currency")} (${pct}%)`;
    } else {
      barFill.classList.add("over");
      statusEl.className = "budget-status over";
      statusEl.textContent = `${t("budgetExceeded")} ${Math.abs(diff).toLocaleString("en-US")} ${t("currency")}`;
    }
  }

  // ===== بناء رابط الفاتورة الرسمية الموثّقة =====
  function buildVerifyUrl(notes) {
    const encoded = notes
      .map((n) => `${encodeURIComponent(String(n.id).trim())}x${Number(n.qty) || 1}`)
      .join(",");
    return `${SITE_BASE_URL}?order=${encoded}`;
  }

  function buildOrderText(notes, includeVerifyLink) {
    const isAr = lang() === "ar";
    const nowStr = formatDateTime(new Date().toISOString());
    const orderCode = `AM-${String(Date.now()).slice(-5)}`;
    const total = calculateTotal(notes);

    const header = isAr
      ? `🛒 طلب جديد #${orderCode} – أسواق عمار\n📅 ${nowStr}\n━━━━━━━━━━━━━━━━━━`
      : `🛒 New Order #${orderCode} – AMMAR MARKET\n📅 ${nowStr}\n━━━━━━━━━━━━━━━━━━`;

    const lines = notes.map((n, i) => {
      const q = Number(n.qty) || 1;
      const sub = (Number(n.price) || 0) * q;
      const priceText = sub > 0 ? `${sub.toLocaleString("en-US")} ${t("currency")}` : "-";
      return `${i + 1}. ${n.name}\n   الكمية: ${q} | ${priceText}`;
    });

    const footer = isAr
      ? `━━━━━━━━━━━━━━━━━━\n💵 المجموع: ${total.toLocaleString("en-US")} ${t("currency")}`
      : `━━━━━━━━━━━━━━━━━━\n💵 Total: ${total.toLocaleString("en-US")} ${t("currency")}`;

    const verifyPart = includeVerifyLink
      ? `\n\n🔐 رابط الفاتورة الرسمية (للتحقق من الأسعار):\n${buildVerifyUrl(notes)}`
      : "";

    return `${header}\n${lines.join("\n")}\n${footer}${verifyPart}`;
  }

  // ===== فتح واتساب المحل مباشرة بدون قائمة جهات الاتصال =====
  function sendDirectWhatsAppOrder() {
    const notes = getNotes();
    if (!notes.length) return;
    const msg = buildOrderText(notes, true);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.location.href = waUrl;
  }

  // ===== التحقق من رابط الفاتورة الرسمية عند فتحه من واتساب =====
  async function checkIncomingOrderLink() {
    const params = new URLSearchParams(window.location.search);
    const orderParam = params.get("order");
    if (!orderParam) return;

    const pairs = orderParam.split(",").map((part) => {
      const [id, qty] = part.split("x");
      return { id: decodeURIComponent(id || "").trim(), qty: Math.max(1, Number(qty) || 1) };
    }).filter((x) => x.id);

    if (!pairs.length) return;

    let modal = document.getElementById("verify-order-modal");
    if (!modal) {
      document.body.insertAdjacentHTML("beforeend", `
        <div id="verify-order-modal" class="modal-overlay" role="dialog" aria-modal="true">
          <div class="modal-box">
            <div class="modal-header">
              <h3 id="verify-modal-title">${t("verifyTitle")}</h3>
              <button type="button" class="modal-close-btn" id="close-verify-modal">✕</button>
            </div>
            <div id="verify-modal-body" class="modal-body">
              <p class="modal-empty">${t("verifyLoading")}</p>
            </div>
            <div id="verify-total-bar" class="notes-total-bar hidden"></div>
          </div>
        </div>
      `);
      modal = document.getElementById("verify-order-modal");
      document.getElementById("close-verify-modal").addEventListener("click", () => {
        modal.classList.add("hidden");
        window.history.replaceState({}, "", window.location.pathname);
      });
    }

    const bodyEl = document.getElementById("verify-modal-body");
    const totalEl = document.getElementById("verify-total-bar");

    try {
      const res = await fetch(`./data/products.json?t=${Date.now()}`, { cache: "no-store" });
      const data = await res.json();
      const map = new Map();
      if (data && Array.isArray(data.items)) {
        data.items.forEach((it) => {
          map.set(String(it[0]).trim(), { name: String(it[1] || ""), price: Number(it[2]) || 0 });
        });
      }

      let grandTotal = 0;
      bodyEl.innerHTML = pairs.map((p, idx) => {
        const official = map.get(p.id);
        if (!official) {
          return `
            <div class="note-row">
              <div class="note-row-info">
                <div class="note-row-name">${idx + 1}. صنف غير موجود (#${escapeHtml(p.id)})</div>
                <div class="note-row-meta">الكمية: ${p.qty}</div>
              </div>
            </div>
          `;
        }
        const sub = official.price * p.qty;
        grandTotal += sub;
        return `
          <div class="note-row">
            <div class="note-row-info">
              <div class="note-row-name">${idx + 1}. ${escapeHtml(official.name)}</div>
              <div class="note-row-meta">
                <span>السعر الرسمي: ${official.price.toLocaleString("en-US")} ${t("currency")} × ${p.qty}</span>
                <strong class="note-row-price">${sub.toLocaleString("en-US")} ${t("currency")}</strong>
              </div>
            </div>
          </div>
        `;
      }).join("");

      totalEl.classList.remove("hidden");
      totalEl.innerHTML = `<span>المجموع الرسمي الحقيقي:</span><strong>${grandTotal.toLocaleString("en-US")} ${t("currency")}</strong>`;
    } catch {
      bodyEl.innerHTML = `<p class="modal-empty">تعذر تحميل الأسعار الرسمية، تأكد من الاتصال بالإنترنت.</p>`;
    }
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
  }

  function openCopiedPreviewModal(text) {
    lastCopiedText = text;
    document.getElementById("copied-modal-title").textContent = t("copiedTitle");
    document.getElementById("copied-status-badge").textContent = t("copiedBadge");
    document.getElementById("copied-preview-text").textContent = text;
    document.getElementById("copied-again-btn").textContent = t("copyAgain");
    document.getElementById("copied-close-btn").textContent = t("close");
    document.getElementById("copied-modal").classList.remove("hidden");
  }

  function openConfirmClearModal() {
    document.getElementById("confirm-clear-title").textContent = t("confirmClearTitle");
    document.getElementById("confirm-clear-desc").textContent = t("confirmClearDesc");
    document.getElementById("confirm-clear-yes").textContent = t("confirmYes");
    document.getElementById("confirm-clear-cancel").textContent = t("confirmCancel");
    document.getElementById("confirm-clear-modal").classList.remove("hidden");
  }

  function loadJsPdf() {
    return new Promise((resolve, reject) => {
      if (window.jspdf && window.jspdf.jsPDF) return resolve(window.jspdf.jsPDF);
      const existing = document.querySelector(`script[src="${JSPDF_CDN}"]`);
      if (existing) {
        existing.addEventListener("load", () => resolve(window.jspdf.jsPDF));
        existing.addEventListener("error", () => reject(new Error("Offline")));
        return;
      }
      const script = document.createElement("script");
      script.src = JSPDF_CDN;
      script.onload = () => resolve(window.jspdf.jsPDF);
      script.onerror = () => reject(new Error("Offline"));
      document.head.appendChild(script);
    });
  }

  function loadLogoImage(src) {
    if (cachedLogoImg) return Promise.resolve(cachedLogoImg);
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        cachedLogoImg = img;
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let current = "";
    for (let i = 0; i < words.length; i++) {
      const test = current ? `${current} ${words[i]}` : words[i];
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = words[i];
        if (lines.length === maxLines - 1) break;
      }
    }
    if (current) lines.push(current);
    return lines.slice(0, maxLines);
  }

  async function exportNotesToPdf() {
    const notes = getNotes();
    if (!notes.length) return;

    const pdfBtn = document.getElementById("notes-pdf-btn");
    const originalText = pdfBtn.textContent;
    pdfBtn.disabled = true;
    pdfBtn.textContent = t("exportingPdf");

    try {
      const jsPDF = await loadJsPdf();
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const logoImg = await loadLogoImage("./assets/logo.png");

      const isAr = lang() === "ar";
      const W = 1240;
      const H = 1754;
      const M = 65;
      const contentW = W - M * 2;
      const nowStr = formatDateTime(new Date().toISOString());
      const orderCode = `AM-${String(Date.now()).slice(-5)}`;
      const total = calculateTotal(notes);

      const doc = new jsPDF({ orientation: "p", unit: "mm", format: "a4" });
      const rowsPerFirstPage = 16;
      const rowsPerNextPage = 21;

      const pages = [];
      let idx = 0;
      while (idx < notes.length) {
        const limit = pages.length === 0 ? rowsPerFirstPage : rowsPerNextPage;
        pages.push({ startIndex: idx, items: notes.slice(idx, idx + limit) });
        idx += limit;
      }

      pages.forEach((pageData, pageNum) => {
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, W, H);
        ctx.direction = isAr ? "rtl" : "ltr";

        ctx.fillStyle = "#0284c7";
        ctx.fillRect(0, 0, W, 20);

        let y = 58;

        if (pageNum === 0) {
          ctx.fillStyle = "#f8fafc";
          drawRoundedRect(ctx, M, y, contentW, 155, 16);
          ctx.fill();
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 2;
          ctx.stroke();

          if (logoImg) {
            const logoX = isAr ? W - M - 125 : M + 20;
            ctx.save();
            drawRoundedRect(ctx, logoX, y + 24, 105, 105, 18);
            ctx.clip();
            ctx.drawImage(logoImg, logoX, y + 24, 105, 105);
            ctx.restore();
          }

          const titleX = isAr ? W - M - 148 : M + 148;
          ctx.textAlign = isAr ? "right" : "left";
          ctx.fillStyle = "#0284c7";
          ctx.font = "800 36px Cairo, Arial, sans-serif";
          ctx.fillText(t("pdfTitle"), titleX, y + 66);

          ctx.fillStyle = "#475569";
          ctx.font = "600 21px Cairo, Arial, sans-serif";
          ctx.fillText(t("pdfSubtitle"), titleX, y + 110);

          const metaX = isAr ? M + 22 : W - M - 22;
          ctx.textAlign = isAr ? "left" : "right";
          ctx.fillStyle = "#0f172a";
          ctx.font = "800 20px Cairo, Arial, sans-serif";
          ctx.fillText(`${t("pdfOrderNo")} #${orderCode}`, metaX, y + 54);
          ctx.fillStyle = "#334155";
          ctx.font = "700 18px Cairo, Arial, sans-serif";
          ctx.fillText(`${t("pdfDate")} ${nowStr}`, metaX, y + 92);
          ctx.fillStyle = "#0284c7";
          ctx.fillText(`${t("pdfCountLabel")} ${notes.length}`, metaX, y + 128);

          y += 185;
        }

        const headerH = 58;
        ctx.fillStyle = "#0284c7";
        drawRoundedRect(ctx, M, y, contentW, headerH, 10);
        ctx.fill();

        const colNumX = isAr ? W - M - 36 : M + 36;
        const colNameX = isAr ? W - M - 90 : M + 90;
        const colQtyX = isAr ? M + 280 : W - M - 280;
        const colPriceX = isAr ? M + 24 : W - M - 24;

        ctx.fillStyle = "#ffffff";
        ctx.font = "700 22px Cairo, Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(t("pdfColNum"), colNumX, y + 38);
        ctx.textAlign = isAr ? "right" : "left";
        ctx.fillText(t("pdfColName"), colNameX, y + 38);
        ctx.textAlign = "center";
        ctx.fillText(t("pdfColQty"), colQtyX, y + 38);
        ctx.textAlign = isAr ? "left" : "right";
        ctx.fillText(t("pdfColPrice"), colPriceX, y + 38);

        y += headerH + 6;

        const rowH = 68;
        pageData.items.forEach((item, i) => {
          const globalNum = pageData.startIndex + i + 1;
          ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#f8fafc";
          ctx.fillRect(M, y, contentW, rowH);

          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 1;
          ctx.strokeRect(M, y, contentW, rowH);

          ctx.fillStyle = "#64748b";
          ctx.font = "700 21px Cairo, Arial, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(String(globalNum), colNumX, y + 42);

          ctx.fillStyle = "#0f172a";
          ctx.font = "700 21px Cairo, Arial, sans-serif";
          ctx.textAlign = isAr ? "right" : "left";
          const nameLines = wrapLines(ctx, item.name, 540, 2);
          if (nameLines.length === 1) {
            ctx.fillText(nameLines[0], colNameX, y + 42);
          } else {
            ctx.fillText(nameLines[0], colNameX, y + 29);
            ctx.fillText(nameLines[1], colNameX, y + 55);
          }

          ctx.fillStyle = "#334155";
          ctx.font = "700 21px Cairo, Arial, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(`×${item.qty}`, colQtyX, y + 42);

          const sub = (Number(item.price) || 0) * (Number(item.qty) || 1);
          const priceText = sub > 0 ? `${sub.toLocaleString("en-US")} ${t("currency")}` : "-";
          ctx.fillStyle = "#0284c7";
          ctx.font = "800 22px Cairo, Arial, sans-serif";
          ctx.textAlign = isAr ? "left" : "right";
          ctx.fillText(priceText, colPriceX, y + 42);

          y += rowH;
        });

        if (pageNum === pages.length - 1) {
          y += 28;
          ctx.fillStyle = "#e0f2fe";
          drawRoundedRect(ctx, M, y, contentW, 84, 14);
          ctx.fill();
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = "#0369a1";
          ctx.font = "800 28px Cairo, Arial, sans-serif";
          ctx.textAlign = isAr ? "right" : "left";
          ctx.fillText(t("totalLabel"), isAr ? W - M - 28 : M + 28, y + 53);

          ctx.fillStyle = "#0284c7";
          ctx.font = "800 32px Cairo, Arial, sans-serif";
          ctx.textAlign = isAr ? "left" : "right";
          ctx.fillText(`${total.toLocaleString("en-US")} ${t("currency")}`, isAr ? M + 28 : W - M - 28, y + 53);
        }

        ctx.fillStyle = "#e2e8f0";
        ctx.fillRect(M, H - 88, contentW, 2);
        ctx.fillStyle = "#64748b";
        ctx.font = "600 18px Cairo, Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(
          `AMMAR MARKET • أسواق عمار – بغداد – البياع • فاتورة رسمية (${pageNum + 1} / ${pages.length})`,
          W / 2,
          H - 46
        );

        const imgData = canvas.toDataURL("image/jpeg", 0.96);
        if (pageNum > 0) doc.addPage();
        doc.addImage(imgData, "JPEG", 0, 0, 210, 297);
      });

      const dateTag = new Date().toISOString().slice(0, 10);
      const fileName = `AMMAR-MARKET-Order-${orderCode}-${dateTag}.pdf`;
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile && navigator.share && navigator.canShare) {
        const pdfBlob = doc.output("blob");
        const pdfFile = new File([pdfBlob], fileName, { type: "application/pdf" });
        if (navigator.canShare({ files: [pdfFile] })) {
          try {
            await navigator.share({ files: [pdfFile], title: t("pdfTitle") });
            return;
          } catch (shareErr) {
            if (shareErr && shareErr.name === "AbortError") return;
          }
        }
      }

      doc.save(fileName);
    } catch (err) {
      console.error(err);
      alert(lang() === "ar" ? "تعذر تصدير PDF. تأكد من الاتصال بالإنترنت." : "Failed to export PDF.");
    } finally {
      pdfBtn.disabled = false;
      pdfBtn.textContent = originalText;
    }
  }

  function renderNotesModal() {
    const listEl = document.getElementById("notes-list-container");
    const budgetBox = document.getElementById("notes-budget-box");
    const totalEl = document.getElementById("notes-total-bar");
    const actionsEl = document.getElementById("notes-modal-actions");
    const titleEl = document.getElementById("notes-modal-title");
    if (!listEl) return;

    titleEl.textContent = t("notesTitle");
    const notes = getNotes();

    if (notes.length === 0) {
      listEl.innerHTML = `<p class="modal-empty">${t("notesEmpty")}</p>`;
      budgetBox.classList.add("hidden");
      totalEl.classList.add("hidden");
      actionsEl.classList.add("hidden");
      return;
    }

    const total = calculateTotal(notes);
    listEl.innerHTML = notes.map((item) => {
      const sub = (Number(item.price) || 0) * (Number(item.qty) || 1);
      const priceText = sub > 0 ? `${sub.toLocaleString("en-US")} ${t("currency")}` : "-";

      return `
        <div class="note-row">
          <div class="note-row-info">
            <div class="note-row-name">${escapeHtml(item.name)}</div>
            <div class="note-row-meta">
              <span class="note-row-price">${priceText}</span>
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="-1">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="1">+</button>
              </div>
            </div>
          </div>
          <button type="button" class="note-del-btn" data-del-id="${escapeHtml(item.id)}">${t("deleteItem")}</button>
        </div>
      `;
    }).join("");

    budgetBox.classList.remove("hidden");
    document.getElementById("notes-budget-label").textContent = t("budgetLabel");
    document.getElementById("notes-budget-input").placeholder = t("budgetPlaceholder");
    updateBudgetUI(total);

    totalEl.classList.remove("hidden");
    totalEl.innerHTML = `<span>${t("totalLabel")}</span><strong>${total.toLocaleString("en-US")} ${t("currency")}</strong>`;

    actionsEl.classList.remove("hidden");
    document.getElementById("notes-wa-btn").textContent = `💬 ${t("sendWhatsapp")}`;
    document.getElementById("notes-copy-btn").textContent = t("copyList");
    document.getElementById("notes-pdf-btn").textContent = t("exportPdf");
    document.getElementById("notes-clear-btn").textContent = t("clearAll");
  }

  function renderHelpModal() {
    const titleEl = document.getElementById("help-modal-title");
    const bodyEl = document.getElementById("help-modal-body");
    if (!bodyEl) return;

    titleEl.textContent = t("helpTitle");
    bodyEl.innerHTML = t("helpSteps").map((step) => `
      <div class="help-step">
        <h4>${step.title}</h4>
        <p>${step.desc}</p>
      </div>
    `).join("");
  }

  function injectUI() {
    if (uiInjected) return;
    uiInjected = true;

    const headerActions = document.querySelector(".header-actions");
    if (headerActions && !document.getElementById("open-notes-btn")) {
      const notesBtn = document.createElement("button");
      notesBtn.id = "open-notes-btn";
      notesBtn.type = "button";
      notesBtn.className = "header-tool-btn";
      notesBtn.innerHTML = `🛒 <span id="notes-btn-label">${t("notesBtn")}</span> <span id="notes-count-badge" class="notes-badge hidden">0</span>`;

      const helpBtn = document.createElement("button");
      helpBtn.id = "open-help-btn";
      helpBtn.type = "button";
      helpBtn.className = "header-tool-btn";
      helpBtn.innerHTML = `❓ <span id="help-btn-label">${t("helpBtn")}</span>`;

      headerActions.prepend(helpBtn);
      headerActions.prepend(notesBtn);

      notesBtn.addEventListener("click", () => {
        renderNotesModal();
        document.getElementById("notes-modal").classList.remove("hidden");
        loadJsPdf().catch(() => {});
        loadLogoImage("./assets/logo.png").catch(() => {});
      });

      helpBtn.addEventListener("click", () => {
        renderHelpModal();
        document.getElementById("help-modal").classList.remove("hidden");
      });
    }

    if (!document.getElementById("notes-modal")) {
      const savedBudget = localStorage.getItem(BUDGET_KEY) || "";
      const modalsHtml = `
        <div id="notes-modal" class="modal-overlay hidden" role="dialog" aria-modal="true">
          <div class="modal-box">
            <div class="modal-header">
              <h3 id="notes-modal-title"></h3>
              <button type="button" class="modal-close-btn" data-close-modal="notes-modal">✕</button>
            </div>
            <div id="notes-list-container" class="modal-body"></div>

            <div id="notes-budget-box" class="budget-box hidden">
              <label id="notes-budget-label" for="notes-budget-input"></label>
              <input type="number" id="notes-budget-input" min="0" step="1000" value="${escapeHtml(savedBudget)}">
              <div id="notes-budget-bar-wrap" class="budget-bar-wrap hidden">
                <div id="notes-budget-fill" class="budget-bar-fill"></div>
              </div>
              <div id="notes-budget-status" class="budget-status"></div>
            </div>

            <div id="notes-total-bar" class="notes-total-bar hidden"></div>
            <div id="notes-modal-actions" class="modal-footer modal-footer-cart hidden">
              <button type="button" id="notes-wa-btn" class="btn btn-wa-order"></button>
              <button type="button" id="notes-copy-btn" class="btn btn-primary"></button>
              <button type="button" id="notes-pdf-btn" class="btn btn-pdf"></button>
              <button type="button" id="notes-clear-btn" class="btn btn-danger-soft"></button>
            </div>
          </div>
        </div>

        <div id="copied-modal" class="modal-overlay hidden" role="dialog" aria-modal="true">
          <div class="modal-box">
            <div class="modal-header">
              <h3 id="copied-modal-title"></h3>
              <button type="button" class="modal-close-btn" data-close-modal="copied-modal">✕</button>
            </div>
            <div class="modal-body">
              <div id="copied-status-badge" class="copied-status-badge"></div>
              <pre id="copied-preview-text" class="copied-preview-box"></pre>
            </div>
            <div class="modal-footer">
              <button type="button" id="copied-again-btn" class="btn btn-primary"></button>
              <button type="button" id="copied-close-btn" class="btn btn-light" data-close-modal="copied-modal"></button>
            </div>
          </div>
        </div>

        <div id="confirm-clear-modal" class="modal-overlay hidden" role="dialog" aria-modal="true">
          <div class="modal-box confirm-modal-box">
            <div class="confirm-body">
              <div class="confirm-icon">🗑️</div>
              <h3 id="confirm-clear-title" class="confirm-title"></h3>
              <p id="confirm-clear-desc" class="confirm-desc"></p>
            </div>
            <div class="modal-footer">
              <button type="button" id="confirm-clear-yes" class="btn btn-danger"></button>
              <button type="button" id="confirm-clear-cancel" class="btn btn-light" data-close-modal="confirm-clear-modal"></button>
            </div>
          </div>
        </div>

        <div id="help-modal" class="modal-overlay hidden" role="dialog" aria-modal="true">
          <div class="modal-box">
            <div class="modal-header">
              <h3 id="help-modal-title"></h3>
              <button type="button" class="modal-close-btn" data-close-modal="help-modal">✕</button>
            </div>
            <div id="help-modal-body" class="modal-body"></div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML("beforeend", modalsHtml);
    }

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.getAttribute("data-close-modal")).classList.add("hidden");
      });
    });

    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.classList.add("hidden");
      });
    });

    document.getElementById("notes-list-container").addEventListener("click", (e) => {
      const delBtn = e.target.closest("[data-del-id]");
      if (delBtn) return removeNote(delBtn.getAttribute("data-del-id"));

      const qtyBtn = e.target.closest("[data-qty-id]");
      if (qtyBtn) {
        changeQty(qtyBtn.getAttribute("data-qty-id"), Number(qtyBtn.getAttribute("data-delta")));
      }
    });

    document.getElementById("notes-budget-input").addEventListener("input", (e) => {
      localStorage.setItem(BUDGET_KEY, e.target.value);
      updateBudgetUI(calculateTotal(getNotes()));
    });

    document.getElementById("notes-wa-btn").addEventListener("click", sendDirectWhatsAppOrder);

    document.getElementById("notes-copy-btn").addEventListener("click", async () => {
      const notes = getNotes();
      if (!notes.length) return;
      const text = buildOrderText(notes, false);
      await copyToClipboard(text);
      openCopiedPreviewModal(text);
    });

    document.getElementById("copied-again-btn").addEventListener("click", async () => {
      if (!lastCopiedText) return;
      await copyToClipboard(lastCopiedText);
      document.getElementById("copied-status-badge").textContent = t("copiedBadge");
    });

    document.getElementById("notes-pdf-btn").addEventListener("click", exportNotesToPdf);
    document.getElementById("notes-clear-btn").addEventListener("click", openConfirmClearModal);

    document.getElementById("confirm-clear-yes").addEventListener("click", () => {
      saveNotes([]);
      document.getElementById("confirm-clear-modal").classList.add("hidden");
      renderNotesModal();
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".note-card-btn");
      if (!btn) return;
      toggleNote({
        id: btn.getAttribute("data-id"),
        name: btn.getAttribute("data-name"),
        price: btn.getAttribute("data-price")
      });
    });

    updateBadge();
    startCardObserver();
    checkIncomingOrderLink();
  }

  window.AppNotes = {
    getButtonHtml(item) {
      const saved = hasNote(item.id);
      return `<button type="button" class="note-card-btn ${saved ? "saved" : ""}" data-id="${escapeHtml(item.id)}" data-name="${escapeHtml(item.name)}" data-price="${Number(item.price) || 0}">${saved ? t("addedToNotes") : t("addToNotes")}</button>`;
    }
  };

  window.addEventListener("languageChanged", () => {
    const notesLabel = document.getElementById("notes-btn-label");
    const helpLabel = document.getElementById("help-btn-label");
    if (notesLabel) notesLabel.textContent = t("notesBtn");
    if (helpLabel) helpLabel.textContent = t("helpBtn");
    syncCardButtons();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectUI);
  } else {
    injectUI();
  }
})();

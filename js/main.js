/* =========================================
   AMMAR MARKET - Home Page Script
   ========================================= */

(function () {
  let cachedCategories = [];
  let cachedSampleProducts = [];
  let cachedMetadata = null;

  const categoriesGrid = document.getElementById("home-categories-grid");
  const productsGrid = document.getElementById("home-products-grid");
  const metaCountEl = document.getElementById("meta-products-count");
  const metaUpdatedEl = document.getElementById("meta-last-updated");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMetadata() {
    if (!cachedMetadata) return;
    if (metaCountEl) {
      metaCountEl.textContent = `${window.AppLang.t("totalProductsPrefix")} ${Number(cachedMetadata.totalProducts).toLocaleString("en-US")}`;
    }
    if (metaUpdatedEl) {
      metaUpdatedEl.textContent = `${window.AppLang.t("lastUpdatedPrefix")} ${window.AppLang.formatDate(cachedMetadata.lastUpdated)}`;
    }
  }

  function renderCategories() {
    if (!categoriesGrid || !cachedCategories.length) return;

    const topCategories = cachedCategories.slice(0, 15);
    const fragment = document.createDocumentFragment();

    topCategories.forEach((cat) => {
      const a = document.createElement("a");
      a.className = "category-card";
      a.href = `./products.html?cat=${cat.index}`;
      a.innerHTML = `
        <span class="category-name">${escapeHtml(cat.name)}</span>
        <span class="category-count">${cat.count.toLocaleString("en-US")} ${window.AppLang.t("productCountUnit")}</span>
      `;
      fragment.appendChild(a);
    });

    categoriesGrid.innerHTML = "";
    categoriesGrid.appendChild(fragment);
  }

  function renderSampleProducts() {
    if (!productsGrid || !cachedSampleProducts.length) return;

    const fragment = document.createDocumentFragment();

    cachedSampleProducts.forEach((item) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-top">
          <span class="product-category">${escapeHtml(item.category)}</span>
          <span class="product-id">#${escapeHtml(item.id)}</span>
        </div>
        <h3 class="product-name">${escapeHtml(item.name)}</h3>
        <div class="product-footer">
          ${window.AppLang.formatPrice(item.price)}
          ${item.unit ? `<span class="product-unit">${escapeHtml(item.unit)}</span>` : ""}
        </div>
        ${window.AppNotes ? window.AppNotes.getButtonHtml(item) : ""}
      `;
      fragment.appendChild(card);
    });

    productsGrid.innerHTML = "";
    productsGrid.appendChild(fragment);
  }

  async function initHome() {
    try {
      const [metaRes, prodRes] = await Promise.all([
        fetch("./data/metadata.json", { cache: "no-cache" }),
        fetch("./data/products.json")
      ]);

      if (metaRes.ok) {
        cachedMetadata = await metaRes.json();
        renderMetadata();
      }

      if (!prodRes.ok) throw new Error("Failed to load products");
      const data = await prodRes.json();

      const counts = new Array(data.categories.length).fill(0);
      for (let i = 0; i < data.items.length; i++) {
        const catIdx = data.items[i][3];
        if (counts[catIdx] !== undefined) counts[catIdx]++;
      }

      cachedCategories = data.categories
        .map((name, index) => ({ name, index, count: counts[index] }))
        .filter((c) => c.count > 0)
        .sort((a, b) => b.count - a.count);

      const sample = [];
      const step = Math.max(1, Math.floor(data.items.length / 24));
      for (let i = 0; i < data.items.length && sample.length < 12; i += step) {
        const raw = data.items[i];
        if (raw[2] > 0) {
          sample.push({
            id: raw[0],
            name: raw[1],
            price: raw[2],
            category: data.categories[raw[3]] || "غير مصنف",
            unit: raw[4] || ""
          });
        }
      }
      cachedSampleProducts = sample;

      renderCategories();
      renderSampleProducts();
    } catch (err) {
      console.error(err);
      if (categoriesGrid) categoriesGrid.innerHTML = `<div class="loading-state">${window.AppLang.t("loadError")}</div>`;
      if (productsGrid) productsGrid.innerHTML = `<div class="loading-state">${window.AppLang.t("loadError")}</div>`;
    }
  }

  window.addEventListener("languageChanged", () => {
    renderMetadata();
    renderCategories();
    renderSampleProducts();
  });

  document.addEventListener("DOMContentLoaded", initHome);
})();

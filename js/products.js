/* =========================================
   AMMAR MARKET - All Products Page Script
   ========================================= */

(function () {
  const ITEMS_PER_PAGE = 36;

  let allProducts = [];
  let categories = [];
  let filteredProducts = [];
  let currentPage = 1;
  let cachedMetadata = null;

  // DOM Elements
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const categorySelect = document.getElementById("category-select");
  const sortSelect = document.getElementById("sort-select");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const resultsCountEl = document.getElementById("results-count");
  const pageIndicatorEl = document.getElementById("page-indicator");
  const productsGrid = document.getElementById("products-grid");
  const emptyState = document.getElementById("empty-state");
  const paginationEl = document.getElementById("pagination");
  const prevBtn = document.getElementById("prev-page-btn");
  const nextBtn = document.getElementById("next-page-btn");
  const paginationInfo = document.getElementById("pagination-info");
  const pageLastUpdated = document.getElementById("page-last-updated");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMetadata() {
    if (!cachedMetadata || !pageLastUpdated) return;
    pageLastUpdated.textContent = `${window.AppLang.t("lastUpdatedPrefix")} ${window.AppLang.formatDate(cachedMetadata.lastUpdated)}`;
  }

  function populateCategoryDropdown(counts) {
    if (!categorySelect) return;
    const currentVal = categorySelect.value || "all";

    // إبقاء خيار "جميع الأقسام" الأول
    categorySelect.innerHTML = `<option value="all">${window.AppLang.t("allCategories")} (${allProducts.length.toLocaleString("en-US")})</option>`;

    const sortedCats = categories
      .map((name, index) => ({ name, index, count: counts[index] || 0 }))
      .filter((c) => c.count > 0)
      .sort((a, b) => b.count - a.count);

    sortedCats.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = String(cat.index);
      opt.textContent = `${cat.name} (${cat.count.toLocaleString("en-US")})`;
      categorySelect.appendChild(opt);
    });

    categorySelect.value = currentVal;
  }

  function applyAllFilters(resetPage = true) {
    const query = searchInput ? searchInput.value : "";
    const catVal = categorySelect ? categorySelect.value : "all";
    const sortVal = sortSelect ? sortSelect.value : "default";

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("hidden", !query.trim());
    }

    const hasActiveFilter = Boolean(query.trim() || catVal !== "all" || sortVal !== "default");
    if (resetFiltersBtn) {
      resetFiltersBtn.classList.toggle("hidden", !hasActiveFilter);
    }

    let list = window.AppFilters.filterByCategory(allProducts, catVal);
    list = window.AppSearch.filterByQuery(list, query);
    list = window.AppFilters.sortProducts(list, sortVal);

    filteredProducts = list;
    if (resetPage) currentPage = 1;

    renderPage();
  }

  function renderPage() {
    const total = filteredProducts.length;
    const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;

    if (resultsCountEl) {
      resultsCountEl.textContent = `${window.AppLang.t("resultsFound")} ${total.toLocaleString("en-US")} ${window.AppLang.t("productCountUnit")}`;
    }

    if (total === 0) {
      productsGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
      paginationEl.classList.add("hidden");
      if (pageIndicatorEl) pageIndicatorEl.textContent = "";
      return;
    }

    emptyState.classList.add("hidden");

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = Math.min(start + ITEMS_PER_PAGE, total);
    const pageItems = filteredProducts.slice(start, end);

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < pageItems.length; i++) {
      const item = pageItems[i];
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
      `;
      fragment.appendChild(card);
    }

    productsGrid.innerHTML = "";
    productsGrid.appendChild(fragment);

    // تحديث Pagination
    if (totalPages > 1) {
      paginationEl.classList.remove("hidden");
      paginationInfo.textContent = `${currentPage} / ${totalPages}`;
      prevBtn.disabled = currentPage <= 1;
      nextBtn.disabled = currentPage >= totalPages;
    } else {
      paginationEl.classList.add("hidden");
    }

    if (pageIndicatorEl) {
      pageIndicatorEl.textContent = `${window.AppLang.t("pagePrefix")} ${currentPage} ${window.AppLang.t("ofWord")} ${totalPages}`;
    }
  }

  function resetAll() {
    if (searchInput) searchInput.value = "";
    if (categorySelect) categorySelect.value = "all";
    if (sortSelect) sortSelect.value = "default";
    applyAllFilters(true);
  }

  function bindEvents() {
    if (searchInput) {
      const debouncedSearch = window.AppSearch.debounce(() => applyAllFilters(true), 180);
      searchInput.addEventListener("input", debouncedSearch);
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchInput.focus();
        applyAllFilters(true);
      });
    }

    if (categorySelect) {
      categorySelect.addEventListener("change", () => applyAllFilters(true));
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => applyAllFilters(true));
    }

    if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAll);

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
          currentPage--;
          renderPage();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
        if (currentPage < totalPages) {
          currentPage++;
          renderPage();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    window.addEventListener("languageChanged", () => {
      renderMetadata();
      renderPage();
    });
  }

  async function initProductsPage() {
    bindEvents();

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

      categories = data.categories || [];
      const counts = new Array(categories.length).fill(0);

      // فك ضغط البيانات مرة واحدة بالذاكرة مع تجهيز مفتاح البحث السريع
      allProducts = data.items.map((raw) => {
        const catIdx = raw[3];
        if (counts[catIdx] !== undefined) counts[catIdx]++;
        const catName = categories[catIdx] || "غير مصنف";
        return {
          id: String(raw[0]),
          name: raw[1],
          price: Number(raw[2]) || 0,
          catIndex: catIdx,
          category: catName,
          unit: raw[4] || "",
          searchKey: window.AppSearch.normalize(`${raw[0]} ${raw[1]}`)
        };
      });

      populateCategoryDropdown(counts);

      // قراءة معاملات الرابط إن وجدت (?q=... أو ?cat=...)
      const params = new URLSearchParams(window.location.search);
      const qParam = params.get("q");
      const catParam = params.get("cat");

      if (qParam && searchInput) searchInput.value = qParam;
      if (catParam && categorySelect && categorySelect.querySelector(`option[value="${catParam}"]`)) {
        categorySelect.value = catParam;
      }

      applyAllFilters(true);
    } catch (err) {
      console.error(err);
      if (productsGrid) {
        productsGrid.innerHTML = `<div class="loading-state">${window.AppLang.t("loadError")}</div>`;
      }
      if (resultsCountEl) resultsCountEl.textContent = "";
    }
  }

  document.addEventListener("DOMContentLoaded", initProductsPage);
})();

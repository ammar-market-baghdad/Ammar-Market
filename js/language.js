/* =========================================
   AMMAR MARKET - Language & Utilities
   ========================================= */

const TRANSLATIONS = {
  ar: {
    offlineNotice: "أنت غير متصل بالإنترنت حالياً — الأسعار المعروضة قد لا تكون محدثة.",
    storeNameAr: "أسواق عمار",
    navHome: "الرئيسية",
    navProducts: "جميع المنتجات",
    navCategories: "الأقسام",
    heroBadge: "بغداد – البياع • لسنا الوحيدين ولكننا الأفضل",
    heroTitle: "أهلاً بك في أسواق عمار",
    heroDesc: "تصفح آلاف المنتجات واكتشف أسعارنا بسهولة من أي مكان.",
    searchPlaceholder: "ابحث عن منتج أو اسم مادة أو رقم صنف...",
    searchBtn: "بحث",
    browseProducts: "تصفح جميع المنتجات",
    categoriesTitle: "تصفح حسب الأقسام",
    viewAll: "عرض الكل",
    loading: "جاري التحميل...",
    featuredTitle: "مختارات من منتجاتنا",
    viewAllProducts: "عرض جميع المنتجات",
    loadingProducts: "جاري تحميل المنتجات...",
    browseAllBtn: "تصفح جميع المنتجات",
    footerAddress: "أسواق عمار – بغداد – البياع.",
    slogan: "لسنا الوحيدين ولكننا الأفضل",
    copyright: "جميع الحقوق محفوظة © أسواق عمار",
    allProductsTitle: "جميع المنتجات",
    categoryLabel: "التصنيف",
    allCategories: "جميع الأقسام",
    sortLabel: "الترتيب",
    sortDefault: "الترتيب الافتراضي",
    sortPriceAsc: "السعر: من الأقل إلى الأعلى",
    sortPriceDesc: "السعر: من الأعلى إلى الأقل",
    sortNameAsc: "الاسم: أ - ي",
    resetFilters: "إعادة ضبط",
    noResultsTitle: "لا توجد نتائج مطابقة",
    noResultsDesc: "جرب البحث بكلمة أخرى أو تصفح جميع الأقسام.",
    showAllProducts: "عرض جميع المنتجات",
    prevPage: "السابق",
    nextPage: "التالي",
    currency: "د.ع",
    productCountUnit: "منتج",
    totalProductsPrefix: "إجمالي المنتجات:",
    lastUpdatedPrefix: "آخر تحديث للأسعار:",
    resultsFound: "النتائج:",
    pagePrefix: "صفحة",
    ofWord: "من",
    loadError: "تعذر تحميل البيانات. يرجى المحاولة مرة أخرى.",
    priceOnInquiry: "السعر عند الاستفسار"
  },
  en: {
    offlineNotice: "You are currently offline — displayed prices may not be up to date.",
    storeNameAr: "Ammar Market",
    navHome: "Home",
    navProducts: "All Products",
    navCategories: "Categories",
    heroBadge: "Baghdad – Al-Bayaa • Not the Only Ones, But the Best",
    heroTitle: "Welcome to Ammar Market",
    heroDesc: "Browse thousands of products and check our prices easily from anywhere.",
    searchPlaceholder: "Search by product name or item ID...",
    searchBtn: "Search",
    browseProducts: "Browse All Products",
    categoriesTitle: "Browse by Category",
    viewAll: "View All",
    loading: "Loading...",
    featuredTitle: "Featured Products",
    viewAllProducts: "View All Products",
    loadingProducts: "Loading products...",
    browseAllBtn: "Browse All Products",
    footerAddress: "AMMAR MARKET – Baghdad – Al-Bayaa, Iraq.",
    slogan: "Not the Only Ones, But the Best",
    copyright: "All Rights Reserved © AMMAR MARKET",
    allProductsTitle: "All Products",
    categoryLabel: "Category",
    allCategories: "All Categories",
    sortLabel: "Sort",
    sortDefault: "Default Order",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortNameAsc: "Name: A - Z",
    resetFilters: "Reset",
    noResultsTitle: "No Matching Products",
    noResultsDesc: "Try searching with a different keyword or browse all categories.",
    showAllProducts: "Show All Products",
    prevPage: "Previous",
    nextPage: "Next",
    currency: "IQD",
    productCountUnit: "items",
    totalProductsPrefix: "Total Products:",
    lastUpdatedPrefix: "Last Price Update:",
    resultsFound: "Results:",
    pagePrefix: "Page",
    ofWord: "of",
    loadError: "Failed to load data. Please try again.",
    priceOnInquiry: "Ask for price"
  }
};

window.AppLang = {
  current: localStorage.getItem("ammar_lang") || "ar",

  t(key) {
    return (TRANSLATIONS[this.current] && TRANSLATIONS[this.current][key]) || key;
  },

  apply() {
    const isAr = this.current === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = this.t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", this.t(key));
    });

    const toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = isAr ? "EN" : "AR";
    }

    window.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang: this.current } }));
  },

  toggle() {
    this.current = this.current === "ar" ? "en" : "ar";
    localStorage.setItem("ammar_lang", this.current);
    this.apply();
  },

  formatPrice(price) {
    const num = Number(price);
    if (!num || num <= 0) {
      return `<span class="product-price">${this.t("priceOnInquiry")}</span>`;
    }
    const formatted = num.toLocaleString("en-US");
    return `<span class="product-price">${formatted}<span class="product-currency">${this.t("currency")}</span></span>`;
  },

  formatDate(isoString) {
    if (!isoString) return "";
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(this.current === "ar" ? "ar-IQ" : "en-GB", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    } catch {
      return isoString.slice(0, 10);
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.AppLang.apply();

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => window.AppLang.toggle());
  }

  const offlineBanner = document.getElementById("offline-banner");
  const updateOnlineStatus = () => {
    if (!offlineBanner) return;
    if (navigator.onLine) {
      offlineBanner.classList.add("hidden");
    } else {
      offlineBanner.classList.remove("hidden");
    }
  };

  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);
  updateOnlineStatus();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});

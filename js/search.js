/* =========================================
   AMMAR MARKET - Fast Arabic Search Engine
   ========================================= */

window.AppSearch = {
  /**
   * توحيد النص العربي والإنجليزي لزيادة دقة البحث
   */
  normalize(text) {
    if (!text) return "";
    return String(text)
      .toLowerCase()
      .trim()
      .replace(/[\u064B-\u065F\u0670]/g, "") // إزالة التشكيل
      .replace(/[أإآ]/g, "ا")                // توحيد الألف
      .replace(/ة/g, "ه")                    // توحيد التاء المربوطة
      .replace(/ى/g, "ي")                    // توحيد الألف المقصورة
      .replace(/\s+/g, " ");                 // إزالة المسافات الزائدة
  },

  /**
   * البحث داخل قائمة المنتجات المحمّلة بالذاكرة
   */
  filterByQuery(products, rawQuery) {
    const normalizedQuery = this.normalize(rawQuery);
    if (!normalizedQuery) return products;

    const terms = normalizedQuery.split(" ");

    return products.filter((item) => {
      // البحث برقم الصنف أو باسم المنتج (يدعم البحث بعدة كلمات بأي ترتيب)
      if (item.id === normalizedQuery) return true;
      for (let i = 0; i < terms.length; i++) {
        if (!item.searchKey.includes(terms[i])) {
          return false;
        }
      }
      return true;
    });
  },

  /**
   * تأخير تنفيذ البحث قليلاً أثناء الكتابة (Debouncing) للحفاظ على سرعة الهاتف
   */
  debounce(fn, delay = 200) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }
};

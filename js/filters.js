/* =========================================
   AMMAR MARKET - Filters & Sorting
   ========================================= */

window.AppFilters = {
  filterByCategory(products, categoryIndex) {
    if (categoryIndex === "all" || categoryIndex === "" || categoryIndex === null) {
      return products;
    }
    const idx = Number(categoryIndex);
    return products.filter((item) => item.catIndex === idx);
  },

  sortProducts(products, sortBy) {
    if (!sortBy || sortBy === "default") {
      return products;
    }

    const sorted = products.slice();

    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name, "ar"));
    }

    return sorted;
  }
};

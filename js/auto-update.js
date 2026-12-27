/* =========================================
   AMMAR MARKET - Auto Live Update Checker (Every 60 Seconds)
   ========================================= */

(function () {
  const CHECK_INTERVAL_MS = 60 * 1000; // كل دقيقة واحدة
  const META_URL = "./data/metadata.json";
  let currentVersion = null;
  let isReloading = false;

  async function fetchCurrentVersion() {
    const res = await fetch(`${META_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return data && data.lastUpdated ? String(data.lastUpdated) : null;
  }

  function showUpdateToastAndReload() {
    if (isReloading) return;
    isReloading = true;

    const isEn = window.AppLang && window.AppLang.current === "en";
    const toast = document.createElement("div");
    toast.textContent = isEn
      ? "🔄 Prices updated! Refreshing..."
      : "🔄 تم تحديث الأسعار، جاري التحديث تلقائياً...";

    Object.assign(toast.style, {
      position: "fixed",
      bottom: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      background: "#0284c7",
      color: "#ffffff",
      padding: "10px 20px",
      borderRadius: "999px",
      fontFamily: "Cairo, system-ui, sans-serif",
      fontSize: "0.9rem",
      fontWeight: "700",
      boxShadow: "0 6px 20px rgba(2, 132, 199, 0.35)",
      zIndex: "99999",
      whiteSpace: "nowrap"
    });

    document.body.appendChild(toast);

    setTimeout(() => {
      window.location.reload();
    }, 1200);
  }

  async function checkForUpdate() {
    // لا تفحص إذا كان التطبيق في الخلفية أو بدون إنترنت
    if (document.visibilityState !== "visible" || !navigator.onLine || isReloading) {
      return;
    }

    try {
      const latestVersion = await fetchCurrentVersion();
      if (!latestVersion) return;

      if (currentVersion === null) {
        currentVersion = latestVersion;
      } else if (latestVersion !== currentVersion) {
        currentVersion = latestVersion;
        showUpdateToastAndReload();
      }
    } catch {
      // تجاهل الأخطاء بصمت في حال انقطاع الإنترنت
    }
  }

  // الفحص الأولي عند فتح الصفحة
  checkForUpdate();

  // الفحص التلقائي كل دقيقة
  setInterval(checkForUpdate, CHECK_INTERVAL_MS);

  // فحص فوري أيضاً عند عودة الزبون للتطبيق بعد تركه في الخلفية
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      checkForUpdate();
    }
  });
})();

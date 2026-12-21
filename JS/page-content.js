(function () {
  const STORAGE_KEY = "phuoc3d_page_content";

  function getContent() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (error) {
      console.error("Không thể đọc nội dung trang.", error);
      return {};
    }
  }

  function applyContent() {
    const content = getContent();
    document.querySelectorAll("[data-cms-key]").forEach((element) => {
      const key = element.dataset.cmsKey;
      if (Object.prototype.hasOwnProperty.call(content, key)) {
        element.textContent = content[key];
      }
    });
  }

  window.PHUOC3D_PAGE_CONTENT = {
    storageKey: STORAGE_KEY,
    get: getContent,
    apply: applyContent,
    save(nextContent) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextContent));
      applyContent();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyContent);
  } else {
    applyContent();
  }
})();

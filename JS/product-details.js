(() => {
  const productsSection = document.querySelector("#products");
  if (!productsSection) return;

  const scriptUrl = document.currentScript ? document.currentScript.src : window.location.href;
  const detailPageUrl = new URL("../HTML/product-detail.html", scriptUrl);

  function addDetailLinks() {
    productsSection.querySelectorAll(".card").forEach((card) => {
      const body = card.querySelector(".card-body");
      const title = card.querySelector(".card-title, h2, h3, h4, h5");
      const image = card.querySelector(".product-image-area img");
      if (!body || !title || !image) return;

      const productUrl = new URL(detailPageUrl);
      productUrl.searchParams.set("name", title.textContent.trim());
      productUrl.searchParams.set("image", image.currentSrc || image.src);

      const description = card.querySelector(".card-text");
      if (description) productUrl.searchParams.set("description", description.textContent.trim());

      const price = card.querySelector(".fs-3, .fs-4, .fs-5, .small.fw-semibold");
      if (price) productUrl.searchParams.set("price", price.textContent.trim());

      const catalogTitle = productsSection.querySelector(":scope > header h1, .text-center h2");
      if (catalogTitle) productUrl.searchParams.set("category", catalogTitle.textContent.trim());

      const stock = card.querySelector(".managed-stock");
      if (stock) productUrl.searchParams.set("stock", stock.textContent.trim());

      let link = body.querySelector("[data-product-detail-link]");
      if (!link) {
        link = document.createElement("a");
        link.dataset.productDetailLink = "";
        body.appendChild(link);
      }

      if (link.className !== "btn btn-outline-danger w-100 fw-semibold mt-2") {
        link.className = "btn btn-outline-danger w-100 fw-semibold mt-2";
      }
      if (link.href !== productUrl.href) link.href = productUrl.href;
      if (link.textContent !== "Xem chi tiết") link.textContent = "Xem chi tiết";
    });
  }

  addDetailLinks();
  new MutationObserver(addDetailLinks).observe(productsSection, {
    attributes: true,
    attributeFilter: ["src"],
    childList: true,
    subtree: true
  });
})();

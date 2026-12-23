(function () {
  const form = document.querySelector("[data-store-search-form]");
  const input = form && form.querySelector('input[type="search"]');
  const resultsRoot = document.querySelector("#products, #managedFeatureProducts");

  if (!form || !input || !resultsRoot) return;

  const cardSelector = "#products .card, #managedFeatureProducts .card";
  let cards = Array.from(document.querySelectorAll(cardSelector));
  if (!cards.length) return;

  const originalOrder = new WeakMap();
  let nextOrder = 0;
  cards.forEach((card) => originalOrder.set(card, nextOrder++));

  const toolbar = document.createElement("section");
  toolbar.className = "store-toolbar";
  toolbar.setAttribute("aria-label", "Lọc và sắp xếp sản phẩm");

  const toolbarHeading = document.createElement("div");
  toolbarHeading.className = "store-toolbar-heading";

  const resultCount = document.createElement("p");
  resultCount.className = "store-result-count";
  resultCount.setAttribute("aria-live", "polite");

  const controls = document.createElement("div");
  controls.className = "store-toolbar-controls";

  const categoryLabel = document.createElement("label");
  categoryLabel.className = "store-filter-control";
  categoryLabel.innerHTML = '<span>Danh mục</span>';
  const categorySelect = document.createElement("select");
  categorySelect.className = "form-select";
  categorySelect.setAttribute("aria-label", "Lọc theo danh mục");
  categoryLabel.appendChild(categorySelect);

  const sortLabel = document.createElement("label");
  sortLabel.className = "store-filter-control";
  sortLabel.innerHTML = '<span>Sắp xếp</span>';
  const sortSelect = document.createElement("select");
  sortSelect.className = "form-select";
  sortSelect.setAttribute("aria-label", "Sắp xếp sản phẩm");
  [
    ["featured", "Mặc định"],
    ["name", "Tên: A đến Z"],
    ["price-asc", "Giá: thấp đến cao"],
    ["price-desc", "Giá: cao đến thấp"]
  ].forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    sortSelect.appendChild(option);
  });
  sortLabel.appendChild(sortSelect);

  const resetButton = document.createElement("button");
  resetButton.className = "btn btn-outline-secondary store-filter-reset";
  resetButton.type = "button";
  resetButton.textContent = "Xóa lọc";
  controls.append(categoryLabel, sortLabel, resetButton);

  const status = document.createElement("p");
  status.className = "store-search-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");

  toolbarHeading.appendChild(resultCount);
  toolbar.append(toolbarHeading, controls, status);

  const firstGrid = cards[0].closest(".row");
  if (firstGrid && firstGrid.parentNode) {
    firstGrid.parentNode.insertBefore(toolbar, firstGrid);
  } else {
    resultsRoot.insertBefore(toolbar, resultsRoot.firstChild);
  }

  function isAvailable(card) {
    const item = card.closest("[class*='col-']") || card;
    return !item.hidden && item.style.display !== "none";
  }

  function getText(card, selector) {
    const element = card.querySelector(selector);
    return element ? element.textContent : "";
  }

  function getCategory(card) {
    const catalogHeading = document.querySelector("#products > header h1");
    if (catalogHeading) {
      const heading = catalogHeading.textContent.trim();
      if (/fdm|filament/i.test(heading)) return "Máy in FDM";
      if (/resin|sla/i.test(heading)) return "Máy in Resin";
    }

    const section = card.closest("section");
    const sectionHeading = section && section.querySelector("h2");
    if (sectionHeading && !/sản phẩm mới|sản phẩm từ cửa hàng/i.test(sectionHeading.textContent)) {
      return sectionHeading.textContent.trim();
    }

    const text = [
      getText(card, ".card-title, h2, h3, h4, h5"),
      getText(card, ".card-text")
    ].join(" ");
    if (/resin|sla/i.test(text)) return "Máy in Resin";
    if (/phụ kiện|đầu phun|bàn in|dụng cụ/i.test(text)) return "Phụ kiện";
    if (/nhựa|pla|petg|filament/i.test(text)) return "Nhựa in";
    if (/fdm|máy in/i.test(text)) return "Máy in FDM";
    return "Sản phẩm mới";
  }

  function updateCategories() {
    const selected = categorySelect.value;
    const categories = Array.from(new Set(cards.filter(isAvailable).map(getCategory)));
    while (categorySelect.firstChild) categorySelect.removeChild(categorySelect.firstChild);

    const allOption = document.createElement("option");
    allOption.value = "";
    allOption.textContent = "Tất cả danh mục";
    categorySelect.appendChild(allOption);

    categories.sort((left, right) => left.localeCompare(right, "vi"));
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categorySelect.appendChild(option);
    });

    categoryLabel.hidden = categories.length < 2;
    categorySelect.value = categories.includes(selected) ? selected : "";
  }

  function getPrice(card) {
    const price = card.querySelector(".fs-3, .fs-4, .fs-5, .small.fw-semibold");
    const match = price && price.textContent.match(/\d[\d.]*/);
    return match ? Number(match[0].replace(/\./g, "")) : Number.POSITIVE_INFINITY;
  }

  function comparePrices(left, right, direction) {
    const leftPrice = getPrice(left.card);
    const rightPrice = getPrice(right.card);
    if (!Number.isFinite(leftPrice)) return Number.isFinite(rightPrice) ? 1 : 0;
    if (!Number.isFinite(rightPrice)) return -1;
    return (leftPrice - rightPrice) * direction;
  }

  function getName(card) {
    const title = card.querySelector(".card-title, h2, h3, h4, h5");
    return title ? title.textContent.trim() : "";
  }

  function sortProducts() {
    const grids = new Map();
    cards.forEach((card) => {
      const item = card.closest("[class*='col-']") || card;
      const grid = item.parentElement;
      if (!grid) return;
      if (!grids.has(grid)) grids.set(grid, []);
      grids.get(grid).push({ card, item });
    });

    grids.forEach((items, grid) => {
      const sortBy = sortSelect.value;
      items.sort((left, right) => {
        if (sortBy === "name") return getName(left.card).localeCompare(getName(right.card), "vi");
        if (sortBy === "price-asc") return comparePrices(left, right, 1);
        if (sortBy === "price-desc") return comparePrices(left, right, -1);
        return originalOrder.get(left.card) - originalOrder.get(right.card);
      });
      items.forEach(({ item }) => grid.appendChild(item));
    });
  }

  function filterProducts(scrollToResults) {
    const query = input.value.trim().toLocaleLowerCase("vi");
    const category = categorySelect.value;
    let visibleCount = 0;
    let availableCount = 0;

    cards.forEach((card) => {
      const item = card.closest("[class*='col-']") || card;
      const available = isAvailable(card);
      if (available) availableCount += 1;

      const text = [
        getName(card),
        getText(card, ".card-text"),
        getText(card, ".fs-3, .fs-4, .fs-5, .small.fw-semibold"),
        getCategory(card)
      ].join(" ").toLocaleLowerCase("vi");
      const matches = available &&
        (!query || text.includes(query)) &&
        (!category || getCategory(card) === category);

      item.classList.toggle("d-none", !matches);
      if (matches) visibleCount += 1;
    });

    resultCount.textContent = `Hiển thị ${visibleCount} / ${availableCount} sản phẩm`;
    status.textContent = visibleCount === 0
      ? "Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa hoặc bộ lọc khác."
      : "";
    status.hidden = visibleCount > 0;

    if (scrollToResults) toolbar.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  updateCategories();
  sortProducts();
  filterProducts(false);

  input.addEventListener("input", () => filterProducts(false));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    filterProducts(true);
  });
  categorySelect.addEventListener("change", () => filterProducts(false));
  sortSelect.addEventListener("change", () => {
    sortProducts();
    filterProducts(false);
  });
  resetButton.addEventListener("click", () => {
    input.value = "";
    categorySelect.value = "";
    sortSelect.value = "featured";
    sortProducts();
    filterProducts(false);
    input.focus();
  });
})();

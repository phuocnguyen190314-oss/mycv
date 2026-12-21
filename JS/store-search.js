(function () {
  const form = document.querySelector("[data-store-search-form]");
  if (!form) return;

  const input = form.querySelector('input[type="search"]');
  const cards = Array.from(document.querySelectorAll("#products .card, #managedFeatureProducts .card"));
  const featureGrid = document.getElementById("managedFeatureProducts");
  const resultsSection = document.getElementById("products") ||
    (featureGrid && featureGrid.closest("section")) ||
    document.querySelector("main");
  let status = document.getElementById("homeProductSearchEmpty");

  if (!status) {
    status = document.createElement("p");
    status.id = "storeSearchStatus";
    status.className = "text-secondary text-center mt-4 d-none";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    if (resultsSection) resultsSection.appendChild(status);
  }

  function filterProducts(scrollToResults) {
    const query = input.value.trim().toLocaleLowerCase("vi");
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.querySelector(".card-title, h2, h3, h4, h5");
      const description = card.querySelector(".card-text");
      const searchableText = [
        title ? title.textContent : "",
        description ? description.textContent : ""
      ].join(" ").toLocaleLowerCase("vi");
      const matches = !query || searchableText.includes(query);
      const item = card.closest("[class*='col-']") || card;
      item.classList.toggle("d-none", !matches);
      if (matches) visibleCount += 1;
    });

    status.textContent = query && visibleCount === 0
      ? "Không tìm thấy sản phẩm phù hợp trên trang này."
      : "";
    status.classList.toggle("d-none", !query || visibleCount > 0);

    if (scrollToResults && resultsSection) {
      resultsSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  input.addEventListener("input", () => filterProducts(false));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    filterProducts(true);
  });
})();

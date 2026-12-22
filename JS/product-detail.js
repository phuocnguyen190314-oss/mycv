(() => {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("name");
  const imageUrl = params.get("image");

  if (!name || !imageUrl) {
    document.getElementById("detailName").textContent = "Không tìm thấy sản phẩm";
    document.getElementById("detailDescription").textContent = "Vui lòng quay lại danh sách và chọn một sản phẩm.";
    document.getElementById("detailImage").hidden = true;
    document.getElementById("addToCartButton").disabled = true;
    document.getElementById("buyNowButton").hidden = true;
    return;
  }

  const category = params.get("category") || "Sản phẩm";
  const title = name.trim();
  const image = document.getElementById("detailImage");
  const quantityInput = document.getElementById("quantityInput");
  const notice = document.getElementById("detailNotice");

  document.title = `${title} | Phuoc 3D Printer Shop`;
  document.getElementById("detailName").textContent = title;
  document.getElementById("detailBreadcrumbName").textContent = title;
  document.getElementById("detailBreadcrumbCategory").textContent = category;
  document.getElementById("detailCategory").textContent = category;
  document.getElementById("detailPrice").textContent = params.get("price") || "Liên hệ để biết giá";
  document.getElementById("detailDescription").textContent =
    params.get("description") || "Sản phẩm chất lượng, phù hợp cho nhu cầu sáng tạo và in 3D.";

  const stock = params.get("stock");
  if (stock) {
    document.getElementById("detailStock").textContent = stock;
    document.getElementById("detailStockRow").hidden = false;
  }

  image.src = imageUrl;
  image.alt = title;

  const thumbnail = document.createElement("button");
  thumbnail.className = "product-detail-thumbnail is-active";
  thumbnail.type = "button";
  thumbnail.setAttribute("aria-label", `Xem ảnh ${title}`);
  const thumbnailImage = document.createElement("img");
  thumbnailImage.src = imageUrl;
  thumbnailImage.alt = "";
  thumbnail.appendChild(thumbnailImage);
  thumbnail.addEventListener("click", () => {
    image.src = imageUrl;
    document.querySelectorAll(".product-detail-thumbnail").forEach((item) => {
      item.classList.toggle("is-active", item === thumbnail);
    });
  });
  document.getElementById("detailThumbnails").appendChild(thumbnail);

  document.getElementById("quantityDecrease").addEventListener("click", () => {
    quantityInput.value = String(Math.max(1, Number(quantityInput.value) - 1));
  });
  document.getElementById("quantityIncrease").addEventListener("click", () => {
    quantityInput.value = String(Math.max(1, Number(quantityInput.value) + 1));
  });
  quantityInput.addEventListener("change", () => {
    quantityInput.value = String(Math.max(1, Number(quantityInput.value) || 1));
  });

  document.getElementById("favoriteButton").addEventListener("click", (event) => {
    const button = event.currentTarget;
    const isFavorite = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(isFavorite));
    button.querySelector("span").textContent = isFavorite ? "Đã yêu thích" : "Yêu thích";
  });

  document.getElementById("addToCartButton").addEventListener("click", () => {
    let cart;
    try {
      cart = JSON.parse(localStorage.getItem("phuoc3d_cart") || "[]");
    } catch {
      notice.textContent = "Không thể đọc giỏ hàng đã lưu. Hãy xóa dữ liệu giỏ hàng trong trình duyệt rồi thử lại.";
      return;
    }

    if (!Array.isArray(cart)) {
      notice.textContent = "Dữ liệu giỏ hàng không hợp lệ. Hãy xóa dữ liệu giỏ hàng trong trình duyệt rồi thử lại.";
      return;
    }

    const quantity = Math.max(1, Number(quantityInput.value) || 1);
    const existing = cart.find((item) => item.name === title);
    if (existing) {
      existing.quantity = (Number(existing.quantity) || 0) + quantity;
    } else {
      cart.push({ name: title, image: imageUrl, price: params.get("price") || "", quantity });
    }

    try {
      localStorage.setItem("phuoc3d_cart", JSON.stringify(cart));
      notice.textContent = `Đã thêm ${quantity} sản phẩm vào giỏ hàng.`;
    } catch {
      notice.textContent = "Không thể lưu giỏ hàng vào trình duyệt. Vui lòng kiểm tra dung lượng lưu trữ.";
    }
  });
})();

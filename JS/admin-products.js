(function () {
  const STORAGE_KEY = "phuoc3d_products";

  const STATIC_PRODUCTS = [
    { id: "fdm-sparkx-i7", name: "SparkX-I7 FDM", category: "Máy in FDM", price: 5500000, stock: 18, image: "../image%203d%20printer/SparkX-I7.jpg", source: "static" },
    { id: "fdm-bambu-x1c", name: "Bambu Lab X1 Carbon", category: "Máy in FDM", price: 12900000, stock: 8, image: "../image%203d%20printer/Bambu-x1c.webp", source: "static" },
    { id: "fdm-bambu-a1", name: "Bambu Lab A1 Combo", category: "Máy in FDM", price: 10900000, stock: 10, image: "../image%203d%20printer/Bambulab-A1-AMS-Lite-WebP-1-removebg-preview.png", source: "static" },
    { id: "fdm-creality-k2", name: "Creality K2 Combo", category: "Máy in FDM", price: 23900000, stock: 7, image: "../image%203d%20printer/creality-k2-combo-series-fdm-3d-printer.jpg", source: "static" },
    { id: "fdm-bambu-h2d", name: "Bambu Lab H2D Combo", category: "Máy in FDM", price: 39900000, stock: 5, image: "../image%203d%20printer/hinh-san-pham-h2d-combo-laser-2.webp", source: "static" },
    { id: "fdm-bambu-a1-mini", name: "Bambu Lab A1 Mini", category: "Máy in FDM", price: 6900000, stock: 14, image: "../image%203d%20printer/images.jfif", source: "static" },
    { id: "fdm-creality-k1c", name: "Creality K1C", category: "Máy in FDM", price: 11900000, stock: 9, image: "../image%203d%20printer/images%20(4).jfif", source: "static" },
    { id: "fdm-anycubic-kobra", name: "Anycubic Kobra 3 Combo", category: "Máy in FDM", price: 9900000, stock: 11, image: "../image%203d%20printer/anycubic-kobra-3-combo.webp", source: "static" },
    { id: "fdm-neptune-4", name: "Elegoo Neptune 4 Pro", category: "Máy in FDM", price: 7900000, stock: 13, image: "../image%203d%20printer/Neptune-4-Pro-1_1.webp", source: "static" },
    { id: "fdm-flashforge", name: "Flashforge Adventurer 5M Pro", category: "Máy in FDM", price: 12500000, stock: 6, image: "../image%203d%20printer/images%20(2).jfif", source: "static" },
    { id: "fdm-qidi-q1", name: "QIDI Q1 Pro", category: "Máy in FDM", price: 15900000, stock: 8, image: "../image%203d%20printer/images%20(8).jfif", source: "static" },
    { id: "fdm-bambu-p1s", name: "Bambu Lab P1S Combo", category: "Máy in FDM", price: 18900000, stock: 6, image: "../image%203d%20printer/may_in_3d_nhieu_mau_bambu_lab_p1s_455d0c25c5fa41c698589052f39f8144.jpg", source: "static" },
    { id: "fdm-prusa-mk4s", name: "Prusa MK4S", category: "Máy in FDM", price: 25900000, stock: 4, image: "../image%203d%20printer/images%20(3).jfif", source: "static" },
    { id: "fdm-sovol-sv08", name: "Sovol SV08", category: "Máy in FDM", price: 18500000, stock: 5, image: "../image%203d%20printer/Sovol_SV08_Glass_Open_Enclosure.webp", source: "static" },
    { id: "sla-elegoo-mars", name: "ELEGOO Mars Resin", category: "Máy in Resin", price: 8800000, stock: 12, image: "../image%203d%20printer/3d%20printer%20resin.jpg", source: "static" },
    { id: "sla-lcd", name: "Máy in Resin LCD", category: "Máy in Resin", price: 4800000, stock: 10, image: "../image%203d%20printer/images%20(6).jfif", source: "static" },
    { id: "sla-lcd-uv", name: "Máy in Resin UV LCD", category: "Máy in Resin", price: 17900000, stock: 8, image: "../image%203d%20printer/images%20(7).jfif", source: "static" },
    { id: "sla-formlabs-4", name: "Formlabs Form 4", category: "Máy in Resin", price: 120000000, stock: 3, image: "../image%203d%20printer/formlabs-form-4.webp", source: "static" },
    { id: "sla-s100", name: "S100 Mini SLA", category: "Máy in Resin", price: 5500000, stock: 9, image: "../image%203d%20printer/s100-sla-3d-printer-mini-sla-lcd-3d-printer-mini-sla-3d.jpg", source: "static" },
    { id: "sla-gk3", name: "Uniformation GK3 Pro 16K", category: "Máy in Resin", price: 20500000, stock: 6, image: "../image%203d%20printer/uniformation-gk3-pro-16k-resin-3d-printer-385nm-uv-sla-printer-with-industrial-grade-quality-west3d-3d-printing-supplies-uniformation-7603412.webp", source: "static" },
    { id: "sla-1000", name: "SLA1000 công nghiệp", category: "Máy in Resin", price: 1300000000, stock: 2, image: "../image%203d%20printer/images%20(9).jfif", source: "static" },
    { id: "sla-rspro600", name: "UnionTech RSPro 600", category: "Máy in Resin", price: 4200000000, stock: 1, image: "../image%203d%20printer/rspro600-sla-3dprinter-02_1664457392.png.webp", source: "static" },
    { id: "acc-petg-den", name: "PETG cơ bản - Đen", category: "Nhựa in", price: 385000, stock: 20, image: "../printer%20accessories/Nhua-petg-basic-den-300x300.webp", source: "static" },
    { id: "acc-pla-xanh-tao", name: "PLA Matte - Xanh táo", category: "Nhựa in", price: 299000, stock: 20, image: "../printer%20accessories/PLA-matte-mau-xanh-tao.webp", source: "static" },
    { id: "acc-pla-vang", name: "PLA - Vàng hướng dương", category: "Nhựa in", price: 299000, stock: 20, image: "../printer%20accessories/Vang-Huong-Duong-Sunflower-Yellow.webp", source: "static" },
    { id: "acc-pla-xanh-la", name: "PLA - Xanh lá", category: "Nhựa in", price: 366000, stock: 20, image: "../printer%20accessories/Xanh-La-green-300x300.webp", source: "static" },
    { id: "acc-bambu-do", name: "Bambu PLA Basic - Đỏ", category: "Nhựa in", price: 299000, stock: 20, image: "../printer%20accessories/bambu_pla_basic_do-600x600.webp", source: "static" },
    { id: "acc-bambu-hong", name: "Bambu PLA Basic - Hồng sen", category: "Nhựa in", price: 299000, stock: 20, image: "../printer%20accessories/bambu_pla_basic_hong-sen.webp", source: "static" },
    { id: "acc-bambu-tim", name: "Bambu PLA Basic - Tím", category: "Nhựa in", price: 299000, stock: 20, image: "../printer%20accessories/bambu_pla_basic_tim.webp", source: "static" },
    { id: "acc-pla-xanh-nhat", name: "PLA - Xanh dương nhạt", category: "Nhựa in", price: 366000, stock: 20, image: "../printer%20accessories/xanh-lo.webp", source: "static" },
    { id: "acc-cuon-xanh-duong", name: "Nhựa in cuộn - Xanh dương", category: "Nhựa in", price: 366000, stock: 20, image: "../printer%20accessories/images%20(1).jfif", source: "static" },
    { id: "acc-cuon-do", name: "Nhựa in cuộn - Đỏ", category: "Nhựa in", price: 366000, stock: 20, image: "../printer%20accessories/images%20(2).jfif", source: "static" },
    { id: "acc-cuon-vang", name: "Nhựa in cuộn - Vàng", category: "Nhựa in", price: 366000, stock: 20, image: "../printer%20accessories/images%20(3).jfif", source: "static" },
    { id: "acc-cuon-hong", name: "Nhựa in cuộn - Hồng", category: "Nhựa in", price: 210000, stock: 20, image: "../printer%20accessories/images%20(4).jfif", source: "static" },
    { id: "acc-cuon-cam", name: "Nhựa in cuộn - Cam", category: "Nhựa in", price: 210000, stock: 20, image: "../printer%20accessories/images%20(5).jfif", source: "static" },
    { id: "acc-cuon-xanh-tim", name: "Nhựa in cuộn - Xanh tím", category: "Nhựa in", price: 210000, stock: 20, image: "../printer%20accessories/images.jfif", source: "static" },
    { id: "acc-cuon-den", name: "Nhựa in cuộn - Đen", category: "Nhựa in", price: 366000, stock: 20, image: "../printer%20accessories/vn-11134207-7r98o-lq8tsp9wg8c747.jfif", source: "static" },
    { id: "acc-cuon-xanh-la", name: "Nhựa in cuộn - Xanh lá", category: "Nhựa in", price: 366000, stock: 20, image: "../printer%20accessories/vn-11134207-7ra0g-ma1gkfhifaroeb.jfif", source: "static" },
    { id: "acc-phrozen-aqua", name: "Phrozen Aqua Resin", category: "Nhựa in", price: 850000, stock: 12, image: "../printer%20accessories/image33-370x455-kkqffdbk1hzq-228x228.jpg", source: "static" },
    { id: "acc-creality-resin", name: "Creality HALOT High Rigid Resin", category: "Nhựa in", price: 364000, stock: 12, image: "../printer%20accessories/resin-high-rigid-2-600x600.webp", source: "static" },
    { id: "acc-dau-phun", name: "Đầu phun và linh kiện", category: "Phụ kiện", price: 150000, stock: 30, image: "../image%203d%20printer/cach_chon_loai_dau_phun_phu_hop_102ea8e6bcf444599fcab0a04c040854.webp", source: "static" },
    { id: "acc-be-mat-ban", name: "Bề mặt bàn in", category: "Phụ kiện", price: 250000, stock: 30, image: "../image%203d%20printer/Tam-pei-bambu.webp", source: "static" },
    { id: "acc-dung-cu", name: "Dụng cụ bảo trì", category: "Phụ kiện", price: 180000, stock: 30, image: "../printer%20accessories/Gemini_Generated_Image_hzorp5hzorp5hzor.png", source: "static" }
  ];

  window.PHUOC3D_STATIC_PRODUCTS = STATIC_PRODUCTS;

  function getProducts() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function formatPrice(price) {
    return new Intl.NumberFormat("vi-VN").format(Number(price) || 0) + " đ";
  }

  function escapeText(value) {
    return String(value == null ? "" : value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function createCard(product) {
    const column = document.createElement("div");
    column.className = "col-md-6 col-lg-4";

    const article = document.createElement("article");
    article.className = "card h-100 shadow-sm border-0";

    const imageArea = document.createElement("div");
    imageArea.className = "product-image-area rounded-top";

    const image = document.createElement("img");
    image.src = product.image || "../image%203d%20printer/913906fe-27c8-4ab2-b9f5-dfc8d910026a.jfif";
    image.alt = product.name || "Sản phẩm";
    imageArea.appendChild(image);

    const body = document.createElement("div");
    body.className = "card-body d-flex flex-column";

    const title = document.createElement("h2");
    title.className = "h5 card-title fw-bold";
    title.textContent = product.name || "Sản phẩm";

    const description = document.createElement("p");
    description.className = "card-text text-secondary flex-grow-1";
    description.textContent = product.description || "Sản phẩm mới được quản trị viên cập nhật.";

    const price = document.createElement("p");
    price.className = "fs-4 fw-bold text-primary my-3";
    price.textContent = formatPrice(product.price);

    const stock = document.createElement("span");
    stock.className = "small text-secondary managed-stock mb-3";
    stock.textContent = "Còn " + (Number(product.stock) || 0) + " sản phẩm";

    const link = document.createElement("a");
    link.className = "btn btn-outline-primary w-100 fw-semibold";
    link.href = "../index.html#contact";
    link.textContent = "Liên hệ đặt hàng";

    body.append(title, description, price, stock, link);
    article.append(imageArea, body);
    column.appendChild(article);
    return column;
  }

  window.renderManagedProducts = function (containerId, category) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";
    const allProducts = getProducts();
    const products = allProducts.filter((product) => {
      if (category === "ALL") return true;

      const isStaticProduct = STATIC_PRODUCTS.some((staticProduct) => staticProduct.name === product.name);
      if (isStaticProduct) return false;
      if (category === "FDM") return product.category === "Máy in FDM";
      if (category === "SLA") return product.category === "Máy in Resin";
      if (category === "ACCESSORY") return product.category === "Nhựa in" || product.category === "Phụ kiện";
      return false;
    });

    products.forEach((product) => container.appendChild(createCard(product)));
  };

  function syncStaticCards() {
    const products = getProducts();
    const hasStoredList = localStorage.getItem(STORAGE_KEY) !== null;

    document.querySelectorAll("#products .card").forEach((card) => {
      const title = card.querySelector(".card-title, h3, h4");
      if (!title) return;

      const name = title.textContent.trim();
      const isVisible = !hasStoredList
        ? true
        : products.some((product) => product.name === name || product.originalName === name);

      const column = card.closest(".col-md-6, .col-lg-4");
      if (column) column.style.display = isVisible ? "" : "none";

      const managedProduct = products.find((product) =>
        product.name === name || product.originalName === name
      );
      if (!managedProduct) return;

      if (managedProduct.name) title.textContent = managedProduct.name;

      const price = card.querySelector(".fs-3, .fs-4, .fs-5, .small.fw-semibold");
      if (price) {
        if (price.classList.contains("small")) {
          price.textContent = formatPrice(managedProduct.price) + "/kg";
        } else {
          price.textContent = formatPrice(managedProduct.price);
        }
      }

      const image = card.querySelector("img");
      if (image && managedProduct.image) image.src = managedProduct.image;

      const description = card.querySelector(".card-text");
      if (description && managedProduct.description) {
        description.textContent = managedProduct.description;
      }

      let stockLabel = card.querySelector(".managed-stock");
      if (!stockLabel) {
        stockLabel = document.createElement("p");
        stockLabel.className = "small text-secondary managed-stock mb-2";
        const action = card.querySelector(".card-body a, .card-body button");
        if (action) {
          action.parentNode.insertBefore(stockLabel, action);
        } else {
          card.querySelector(".card-body").appendChild(stockLabel);
        }
      }
      stockLabel.textContent = "Còn " + (Number(managedProduct.stock) || 0) + " sản phẩm";
    });

    document.querySelectorAll("[data-managed-category]").forEach((container) => {
      window.renderManagedProducts(container.id, container.dataset.managedCategory);
    });
  }

  window.syncManagedStore = syncStaticCards;

  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    syncStaticCards();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncStaticCards);
  } else {
    syncStaticCards();
  }
})();

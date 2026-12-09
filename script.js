/* =========================================================
   SWEET HONEY — DIGITAL FOOD ORDERING APPLICATION
   Fitur: Katalog, Filter & Search, Wishlist, Detail Varian,
   Quantity Control, Keranjang, Promo SWEET10, Validasi Form,
   QRIS & Transfer Bank Info, LocalStorage Order History, & jQuery.
   ========================================================= */

// 1. DATA PRODUK
const products = [
  {
    id: 1,
    name: "Strawberry Cheesecake",
    category: "dessert",
    price: 28000,
    rating: 4.9,
    badge: "Best Seller",
    bestSeller: true,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80",
    desc: "Cheesecake lembut dengan lapisan biskuit renyah dan selai stroberi segar."
  },
  {
    id: 2,
    name: "Matcha Lava Cake",
    category: "dessert",
    price: 32000,
    rating: 4.8,
    badge: "Best Seller",
    bestSeller: true,
    image: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=700&q=80",
    desc: "Kue cokelat putih matcha Jepang dengan lelehan krim hangat di bagian dalam."
  },
  {
    id: 3,
    name: "Choco Fudge Brownie",
    category: "dessert",
    price: 24000,
    rating: 4.7,
    badge: "",
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80",
    desc: "Brownies panggang padat dan fudgy dengan taburan dark choco chips."
  },
  {
    id: 4,
    name: "Croffle Caramel",
    category: "dessert",
    price: 22000,
    rating: 4.8,
    badge: "New Arrival",
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80",
    desc: "Croissant waffle renyah berlapis gula karamel keemasan yang harum."
  },
  {
    id: 5,
    name: "Brown Sugar Boba Milk",
    category: "minuman",
    price: 25000,
    rating: 4.9,
    badge: "Best Seller",
    bestSeller: true,
    image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=700&q=80",
    desc: "Susu segar dingin dengan sirup gula aren karamel dan boba kenyal."
  },
  {
    id: 6,
    name: "Iced Matcha Latte",
    category: "minuman",
    price: 26000,
    rating: 4.8,
    badge: "",
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=700&q=80",
    desc: "Pure matcha Jepang autentik dipadu dengan susu segar yang creamy."
  },
  {
    id: 7,
    name: "Peach Tea Yakult",
    category: "minuman",
    price: 20000,
    rating: 4.7,
    badge: "New Arrival",
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=80",
    desc: "Teh buah persik manis segar berpadu dengan probiotik Yakult yang menyegarkan."
  },
  {
    id: 8,
    name: "Mango Smoothie",
    category: "minuman",
    price: 27000,
    rating: 4.8,
    badge: "",
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=700&q=80",
    desc: "Smoothie mangga harum manis yang kental, dingin, dan lembut."
  }
];

// 2. KEY LOCALSTORAGE & STATE APLIKASI
const STORAGE_KEYS = {
  CART: "sweethoney_cart_v1",
  WISHLIST: "sweethoney_wishlist_v1",
  ORDERS: "sweethoney_orders_v1"
};

let cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
let wishlist = JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST)) || [];
let orderHistory = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];

let selectedProduct = null;
let modalQuantity = 1;
let discountRate = 0;
let activeCategory = "all";
let activeSearch = "";

// 3. HELPER FUNCTIONS
function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(amount);
}

function saveCart() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
}

function saveWishlist() {
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
}

function saveOrders() {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orderHistory));
}

function showToast(message, type = "pink") {
  const $toast = $(`<div class="toast ${type === "blue" ? "info" : ""}">${message}</div>`);
  $("#toastContainer").append($toast);
  setTimeout(() => {
    $toast.fadeOut(300, function () {
      $(this).remove();
    });
  }, 2600);
}

function isWishlisted(productId) {
  return wishlist.includes(productId);
}

// 4. RENDER PRODUK (BEST SELLER & KATALOG)
function createProductCardHTML(product) {
  const liked = isWishlisted(product.id);
  const badgeHTML = product.badge
    ? `<span class="product-badge ${product.badge === "New Arrival" ? "badge-new" : ""}">${product.badge}</span>`
    : "";

  return `
    <article class="product-card">
      <div class="product-thumb">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${badgeHTML}
        <button type="button" class="wishlist-toggle-btn ${liked ? "active" : ""}" data-id="${product.id}" aria-label="Simpan ${product.name} ke Wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div class="product-body">
        <div class="product-top-meta">
          <span class="category-pill ${product.category}">${product.category}</span>
          <span class="rating-pill">&#9733; ${product.rating.toFixed(1)}</span>
        </div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          <span class="product-price">${formatRupiah(product.price)}</span>
          <button type="button" class="btn-card-add open-detail-btn" data-id="${product.id}">+ Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderBestSellers() {
  const container = document.getElementById("bestSellerGrid");
  if (!container) return;

  const bestItems = products.filter((item) => item.bestSeller);
  container.innerHTML = bestItems.map(createProductCardHTML).join("");
}

function renderCatalog(withLoading = false) {
  const menuGrid = document.getElementById("menuGrid");
  const emptyState = document.getElementById("menuEmptyState");
  const loadingState = document.getElementById("menuLoadingState");
  const statusBar = document.getElementById("searchStatusBar");
  const statusText = document.getElementById("searchStatusText");

  if (!menuGrid) return;

  const executeRender = () => {
    const filtered = products.filter((item) => {
      const matchCategory = activeCategory === "all" || item.category === activeCategory;
      const keyword = activeSearch.trim().toLowerCase();
      const matchSearch =
        item.name.toLowerCase().includes(keyword) ||
        item.desc.toLowerCase().includes(keyword);
      return matchCategory && matchSearch;
    });

    // Update Search Status Bar
    if (activeCategory !== "all" || activeSearch.trim() !== "") {
      statusBar.style.display = "flex";
      const catLabel = activeCategory === "all" ? "Semua Kategori" : activeCategory.toUpperCase();
      const queryLabel = activeSearch.trim() ? ` • Kata kunci: "${activeSearch.trim()}"` : "";
      statusText.textContent = `Menampilkan ${filtered.length} menu (${catLabel}${queryLabel})`;
    } else {
      statusBar.style.display = "none";
    }

    if (filtered.length === 0) {
      menuGrid.innerHTML = "";
      emptyState.style.display = "block";
    } else {
      emptyState.style.display = "none";
      menuGrid.innerHTML = filtered.map(createProductCardHTML).join("");
    }
  };

  if (withLoading && loadingState) {
    menuGrid.innerHTML = "";
    emptyState.style.display = "none";
    loadingState.style.display = "grid";
    setTimeout(() => {
      loadingState.style.display = "none";
      executeRender();
    }, 260);
  } else {
    executeRender();
  }
}

// 5. WISHLIST MANAGEMENT
function toggleWishlist(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const index = wishlist.indexOf(productId);
  if (index === -1) {
    wishlist.push(productId);
    showToast(`${product.name} ditambahkan ke Wishlist.`);
  } else {
    wishlist.splice(index, 1);
    showToast(`${product.name} dihapus dari Wishlist.`, "blue");
  }

  saveWishlist();
  updateHeaderBadges();
  renderWishlistDrawer();
  renderBestSellers();
  renderCatalog(false);
}

function renderWishlistDrawer() {
  const container = document.getElementById("wishlistItems");
  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="drawer-empty">
        <h4>Wishlist Masih Kosong</h4>
        <p>Tekan ikon hati pada produk untuk menyimpannya di daftar favoritmu.</p>
      </div>
    `;
    return;
  }

  const wishProducts = products.filter((p) => wishlist.includes(p.id));
  container.innerHTML = wishProducts
    .map(
      (item) => `
      <div class="wishlist-item-card">
        <img src="${item.image}" alt="${item.name}" class="wishlist-item-img">
        <div class="wishlist-item-info">
          <div class="cart-item-head">
            <span>${item.name}</span>
            <span>${formatRupiah(item.price)}</span>
          </div>
          <p class="cart-item-meta">${item.category.toUpperCase()} • &#9733; ${item.rating.toFixed(1)}</p>
          <div class="cart-item-actions">
            <button type="button" class="btn-card-add open-detail-btn" data-id="${item.id}">Pilih Varian</button>
            <button type="button" class="btn-text-danger remove-wish-btn" data-id="${item.id}">Hapus</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// 6. PRODUCT DETAIL & VARIANT MODAL
function openProductModal(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  // Jika dibuka dari halaman about/orders, arahkan ke index.html dengan parameter produk
  if (!document.getElementById("productModal")) {
    window.location.href = `index.html?product=${productId}#menuSection`;
    return;
  }

  selectedProduct = product;
  modalQuantity = 1;

  $("#modalProductImg").attr("src", product.image).attr("alt", product.name);
  $("#modalProductCategory").text(product.category);
  $("#modalProductRating").html(`&#9733; ${product.rating.toFixed(1)}`);
  $("#modalTitle").text(product.name);
  $("#modalProductDesc").text(product.desc);
  $("#modalBasePrice").text(formatRupiah(product.price));
  $("#modalQtyValue").text(modalQuantity);

  if (product.badge) {
    $("#modalProductBadge")
      .text(product.badge)
      .removeClass("badge-new")
      .addClass(product.badge === "New Arrival" ? "badge-new" : "")
      .show();
  } else {
    $("#modalProductBadge").hide();
  }

  // Reset pilihan varian
  $('input[name="size"][value="Regular"]').prop("checked", true);
  $("#sugarSelect").val("Normal Sugar (100%)");
  $(".topping-cb").prop("checked", false);
  $("#itemNote").val("");

  // Opsi gula khusus kategori minuman
  if (product.category === "minuman") {
    $("#sugarGroup").show();
  } else {
    $("#sugarGroup").hide();
  }

  updateModalTotalPrice();
  closeAllDrawers();
  $("#globalBackdrop").fadeIn(200);
  $("#productModal").css("display", "flex").hide().fadeIn(220);
}

function calculateModalUnitPrice() {
  if (!selectedProduct) return 0;
  let unitPrice = selectedProduct.price;

  const sizePrice = parseInt($('input[name="size"]:checked').data("price"), 10) || 0;
  unitPrice += sizePrice;

  $(".topping-cb:checked").each(function () {
    unitPrice += parseInt($(this).data("price"), 10) || 0;
  });

  return unitPrice;
}

function updateModalTotalPrice() {
  const unitPrice = calculateModalUnitPrice();
  const total = unitPrice * modalQuantity;
  $("#modalTotalPrice").text(formatRupiah(total));
}

// 7. SHOPPING CART & PAYMENT CALCULATION
function addItemToCart() {
  if (!selectedProduct) return;

  const size = $('input[name="size"]:checked').val();
  const sugar = selectedProduct.category === "minuman" ? $("#sugarSelect").val() : null;
  const toppings = $(".topping-cb:checked")
    .map(function () {
      return $(this).val();
    })
    .get();
  const note = $("#itemNote").val().trim();
  const unitPrice = calculateModalUnitPrice();

  const variantKey = `${selectedProduct.id}-${size}-${sugar || "none"}-${toppings.join(",")}-${note}`;
  const existing = cart.find((item) => item.key === variantKey);

  if (existing) {
    existing.qty += modalQuantity;
  } else {
    cart.push({
      key: variantKey,
      productId: selectedProduct.id,
      name: selectedProduct.name,
      image: selectedProduct.image,
      size,
      sugar,
      toppings,
      note,
      unitPrice,
      qty: modalQuantity
    });
  }

  saveCart();
  updateHeaderBadges();
  renderCart();
  closeProductModal();
  showToast(`${selectedProduct.name} (${modalQuantity}x) masuk ke keranjang.`);
}

function updateHeaderBadges() {
  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
  $("#cartCount").text(totalCartItems);
  $("#wishlistCount").text(wishlist.length);
}

function renderCart() {
  const cartContainer = document.getElementById("cartItems");
  const checkoutForm = document.getElementById("checkoutForm");
  const redirectBox = document.getElementById("drawerRedirectBox");

  if (!cartContainer) return;

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="drawer-empty">
        <h4>Keranjang Masih Kosong</h4>
        <p>Belum ada dessert atau minuman yang dipilih. Yuk pilih menu favoritmu!</p>
      </div>
    `;
    if (checkoutForm) checkoutForm.style.display = "none";
    if (redirectBox) redirectBox.style.display = "none";
    calculateOrderSummary();
    return;
  }

  cartContainer.innerHTML = cart
    .map((item, index) => {
      const details = [
        item.size,
        item.sugar,
        item.toppings.length > 0 ? `Topping: ${item.toppings.join(", ")}` : null,
        item.note ? `Catatan: "${item.note}"` : null
      ]
        .filter(Boolean)
        .join(" • ");

      return `
        <div class="cart-item-card">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <div class="cart-item-head">
              <span>${item.name}</span>
              <span>${formatRupiah(item.unitPrice * item.qty)}</span>
            </div>
            <p class="cart-item-meta">${details}</p>
            <div class="cart-item-actions">
              <div class="qty-control-mini">
                <button type="button" class="cart-qty-btn" data-index="${index}" data-delta="-1" aria-label="Kurangi">-</button>
                <span>${item.qty}</span>
                <button type="button" class="cart-qty-btn" data-index="${index}" data-delta="1" aria-label="Tambah">+</button>
              </div>
              <button type="button" class="btn-text-danger cart-remove-btn" data-index="${index}">Hapus</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  if (checkoutForm) checkoutForm.style.display = "block";
  if (redirectBox) redirectBox.style.display = "block";
  calculateOrderSummary();
  updatePaymentMethodPanel();
}

function calculateOrderSummary() {
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const discount = Math.round(subtotal * discountRate);
  const orderType = $('input[name="orderType"]:checked').val() || "Pickup";
  const deliveryFee = cart.length > 0 && orderType === "Delivery" ? 8000 : 0;
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = Math.round(taxableAmount * 0.1);
  const total = taxableAmount + tax + deliveryFee;

  $("#subtotalText").text(formatRupiah(subtotal));
  $("#discountText").text(`- ${formatRupiah(discount)}`);
  $("#taxText").text(formatRupiah(tax));
  $("#totalText").text(formatRupiah(total));

  if (deliveryFee > 0) {
    $("#deliveryFeeRow").show();
    $("#deliveryFeeText").text(formatRupiah(deliveryFee));
  } else {
    $("#deliveryFeeRow").hide();
  }

  return { subtotal, discount, deliveryFee, tax, total, orderType };
}

// 8. PANEL INSTRUKSI PEMBAYARAN (QRIS & TRANSFER BANK)
function updatePaymentMethodPanel() {
  const method = $("#paymentMethod").val();
  const $infoBox = $("#paymentInfoBox");
  const $qrisPanel = $("#qrisPaymentPanel");
  const $bankPanel = $("#bankPaymentPanel");

  if (!$infoBox.length) return;

  if (method === "QRIS") {
    $infoBox.slideDown(180);
    $bankPanel.hide();
    $qrisPanel.fadeIn(180);
  } else if (method === "Transfer bank") {
    $infoBox.slideDown(180);
    $qrisPanel.hide();
    $bankPanel.fadeIn(180);
  } else {
    // Tunai di kasir tidak menampilkan barcode maupun nomor rekening
    $infoBox.slideUp(180);
  }
}

// 9. VALIDASI FORM & CHECKOUT
function validateCheckoutForm() {
  let isValid = true;

  const name = $("#customerName").val().trim();
  const whatsapp = $("#customerWhatsapp").val().trim();
  const orderType = $('input[name="orderType"]:checked').val();
  const address = $("#customerAddress").val().trim();

  // Reset error
  $(".error-text").text("");

  if (name.length < 2) {
    $("#errorCustomerName").text("Nama pelanggan minimal 2 karakter.");
    isValid = false;
  }

  const waRegex = /^[0-9+]{9,15}$/;
  if (!waRegex.test(whatsapp)) {
    $("#errorCustomerWhatsapp").text("Masukkan nomor WhatsApp yang valid (9-15 digit angka).");
    isValid = false;
  }

  if (orderType === "Delivery" && address.length < 8) {
    $("#errorCustomerAddress").text("Alamat pengantaran wajib diisi lengkap untuk layanan Delivery.");
    isValid = false;
  }

  return isValid;
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (cart.length === 0) return;
  if (!validateCheckoutForm()) {
    showToast("Mohon lengkapi data pelanggan dengan benar.", "blue");
    return;
  }

  const summary = calculateOrderSummary();
  const customerName = $("#customerName").val().trim();
  const customerWhatsapp = $("#customerWhatsapp").val().trim();
  const customerAddress =
    summary.orderType === "Delivery" ? $("#customerAddress").val().trim() : "Ambil di Toko Sweet Honey";
  const paymentMethod = $("#paymentMethod").val();

  const orderRecord = {
    orderId: "SH-" + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short"
    }),
    customerName,
    customerWhatsapp,
    orderType: summary.orderType,
    customerAddress,
    paymentMethod,
    items: [...cart],
    subtotal: summary.subtotal,
    discount: summary.discount,
    deliveryFee: summary.deliveryFee,
    tax: summary.tax,
    total: summary.total,
    status: "Diproses"
  };

  // Simpan ke LocalStorage
  orderHistory.unshift(orderRecord);
  saveOrders();

  // Render ringkasan di Modal Konfirmasi
  const itemsSummaryHTML = orderRecord.items
    .map(
      (item) => `
      <div class="confirm-row">
        <span>${item.qty}x ${item.name} (${item.size})</span>
        <strong>${formatRupiah(item.unitPrice * item.qty)}</strong>
      </div>
    `
    )
    .join("");

  $("#confirmationDetails").html(`
    <div class="confirm-row"><span>Nomor Pesanan</span><strong>${orderRecord.orderId}</strong></div>
    <div class="confirm-row"><span>Pemesan</span><strong>${orderRecord.customerName}</strong></div>
    <div class="confirm-row"><span>Layanan</span><strong>${orderRecord.orderType}</strong></div>
    <div class="confirm-row"><span>Pembayaran</span><strong>${orderRecord.paymentMethod}</strong></div>
    <div class="confirm-items-list">${itemsSummaryHTML}</div>
    <div class="confirm-row"><span>Total Pembayaran</span><strong>${formatRupiah(orderRecord.total)}</strong></div>
  `);

  // Reset keranjang & form
  cart = [];
  discountRate = 0;
  saveCart();
  updateHeaderBadges();
  renderCart();
  $("#checkoutForm")[0].reset();
  $("#deliveryAddressGroup").hide();
  $("#promoMessage").text("");
  updatePaymentMethodPanel();

  closeAllDrawers();
  $("#globalBackdrop").fadeIn(200);
  $("#confirmationModal").css("display", "flex").hide().fadeIn(220);
  showToast("Pesanan berhasil dibuat dan disimpan ke riwayat!");
}

// 10. ORDER HISTORY PAGE RENDERER
function renderOrderHistory(searchQuery = "") {
  const listContainer = document.getElementById("ordersList");
  const emptyState = document.getElementById("ordersEmptyState");
  const clearBtn = document.getElementById("clearOrdersBtn");

  if (!listContainer) return;

  const keyword = searchQuery.trim().toLowerCase();
  const filteredOrders = orderHistory.filter(
    (order) =>
      order.orderId.toLowerCase().includes(keyword) ||
      order.customerName.toLowerCase().includes(keyword)
  );

  if (orderHistory.length > 0 && clearBtn) {
    clearBtn.style.display = "inline-flex";
  } else if (clearBtn) {
    clearBtn.style.display = "none";
  }

  if (filteredOrders.length === 0) {
    listContainer.innerHTML = "";
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";
  listContainer.innerHTML = filteredOrders
    .map((order) => {
      const itemsText = order.items
        .map((i) => `${i.qty}x ${i.name} (${i.size}${i.toppings.length ? " + " + i.toppings.join(", ") : ""})`)
        .join(", ");

      return `
        <article class="order-card">
          <div class="order-card-header">
            <div>
              <div class="order-id">${order.orderId}</div>
              <div class="order-date">${order.date}</div>
            </div>
            <span class="status-pill">${order.status}</span>
          </div>

          <div class="order-meta-grid">
            <div><span>Pemesan</span><strong>${order.customerName} (${order.customerWhatsapp})</strong></div>
            <div><span>Metode Layanan</span><strong>${order.orderType}</strong></div>
            <div><span>Metode Pembayaran</span><strong>${order.paymentMethod}</strong></div>
            <div><span>Alamat / Lokasi</span><strong>${order.customerAddress}</strong></div>
          </div>

          <div class="order-items-summary">
            <strong>Menu Dipesan:</strong> ${itemsText}
          </div>

          <div class="order-card-footer">
            <span>Total Transaksi</span>
            <span>${formatRupiah(order.total)}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

// 11. DRAWER & MODAL CONTROLS (MENGGUNAKAN JQUERY)
function openDrawer(drawerSelector) {
  closeAllDrawers(false);
  $("#globalBackdrop").fadeIn(200);
  $(drawerSelector).addClass("open");
}

function closeAllDrawers(hideBackdrop = true) {
  $(".side-drawer").removeClass("open");
  if (hideBackdrop) {
    $("#globalBackdrop").fadeOut(200);
  }
}

function closeProductModal() {
  $("#productModal").fadeOut(200);
  $("#globalBackdrop").fadeOut(200);
}

function closeConfirmationModal() {
  $("#confirmationModal").fadeOut(200);
  $("#globalBackdrop").fadeOut(200);
}

// 12. REVEAL ON SCROLL
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}

// 13. INITIALIZATION & EVENT LISTENERS
$(document).ready(function () {
  updateHeaderBadges();
  renderBestSellers();
  renderCatalog(false);
  renderWishlistDrawer();
  renderCart();
  renderOrderHistory();
  initScrollReveal();
  updatePaymentMethodPanel();

  // Sticky navbar shadow on scroll
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 20) {
      $("#navbar").addClass("scrolled");
    } else {
      $("#navbar").removeClass("scrolled");
    }
  });

  // Hamburger menu toggle (jQuery)
  $("#hamburgerBtn").on("click", function () {
    $("#navLinks").toggleClass("open");
  });

  // Drawer buttons
  $("#openWishlistBtn").on("click", function () {
    renderWishlistDrawer();
    openDrawer("#wishlistDrawer");
  });

  $("#closeWishlistBtn").on("click", function () {
    closeAllDrawers();
  });

  $("#openCartBtn").on("click", function () {
    renderCart();
    openDrawer("#cartDrawer");
  });

  $("#closeCartBtn").on("click", function () {
    closeAllDrawers();
  });

  $("#globalBackdrop").on("click", function () {
    closeAllDrawers();
    closeProductModal();
    closeConfirmationModal();
  });

  // Filter kategori katalog
  $(".tab-btn").on("click", function () {
    $(".tab-btn").removeClass("active");
    $(this).addClass("active");
    activeCategory = $(this).data("category");
    renderCatalog(true);
  });

  // Sinkronisasi search bar navbar & katalog
  $("#navSearchInput, #catalogSearchInput").on("input", function () {
    activeSearch = $(this).val();
    $("#navSearchInput").val(activeSearch);
    $("#catalogSearchInput").val(activeSearch);
    renderCatalog(false);
  });

  $("#resetFilterBtn, #emptyResetBtn").on("click", function () {
    activeCategory = "all";
    activeSearch = "";
    $(".tab-btn").removeClass("active");
    $('.tab-btn[data-category="all"]').addClass("active");
    $("#navSearchInput, #catalogSearchInput").val("");
    renderCatalog(false);
  });

  // Delegated events untuk Wishlist & Buka Detail Produk
  $(document).on("click", ".wishlist-toggle-btn", function () {
    const id = parseInt($(this).data("id"), 10);
    toggleWishlist(id);
  });

  $(document).on("click", ".remove-wish-btn", function () {
    const id = parseInt($(this).data("id"), 10);
    toggleWishlist(id);
  });

  $(document).on("click", ".open-detail-btn", function () {
    const id = parseInt($(this).data("id"), 10);
    openProductModal(id);
  });

  // Kontrol modal detail produk
  $("#closeProductModalBtn").on("click", closeProductModal);

  $('input[name="size"], .topping-cb').on("change", updateModalTotalPrice);

  $("#modalQtyMinus").on("click", function () {
    if (modalQuantity > 1) {
      modalQuantity -= 1;
      $("#modalQtyValue").text(modalQuantity);
      updateModalTotalPrice();
    }
  });

  $("#modalQtyPlus").on("click", function () {
    modalQuantity += 1;
    $("#modalQtyValue").text(modalQuantity);
    updateModalTotalPrice();
  });

  $("#confirmAddBtn").on("click", addItemToCart);

  // Kontrol item keranjang (+, -, Hapus)
  $(document).on("click", ".cart-qty-btn", function () {
    const idx = parseInt($(this).data("index"), 10);
    const delta = parseInt($(this).data("delta"), 10);
    if (!cart[idx]) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      const removedName = cart[idx].name;
      cart.splice(idx, 1);
      showToast(`${removedName} dihapus dari keranjang.`, "blue");
    }
    saveCart();
    updateHeaderBadges();
    renderCart();
  });

  $(document).on("click", ".cart-remove-btn", function () {
    const idx = parseInt($(this).data("index"), 10);
    if (!cart[idx]) return;
    const removedName = cart[idx].name;
    cart.splice(idx, 1);
    saveCart();
    updateHeaderBadges();
    renderCart();
    showToast(`${removedName} dihapus dari keranjang.`, "blue");
  });

  // Kode Promo SWEET10
  $("#applyPromoBtn").on("click", function () {
    const code = $("#promoInput").val().trim().toUpperCase();
    const $msg = $("#promoMessage");

    if (code === "SWEET10") {
      discountRate = 0.1;
      $msg.css("color", "#059669").text("Kode promo SWEET10 aktif! Diskon 10% diterapkan.");
      showToast("Kode promo SWEET10 berhasil diterapkan!");
    } else if (code === "") {
      discountRate = 0;
      $msg.css("color", "#D92D20").text("Silakan masukkan kode promo terlebih dahulu.");
    } else {
      discountRate = 0;
      $msg.css("color", "#D92D20").text("Kode promo tidak valid. Coba gunakan SWEET10.");
    }
    calculateOrderSummary();
  });

  // Pilihan Pickup / Delivery
  $('input[name="orderType"]').on("change", function () {
    const type = $(this).val();
    if (type === "Delivery") {
      $("#deliveryAddressGroup").slideDown(200);
    } else {
      $("#deliveryAddressGroup").slideUp(200);
      $("#errorCustomerAddress").text("");
    }
    calculateOrderSummary();
  });

  // Perubahan metode pembayaran (QRIS / Tunai di kasir / Transfer bank)
  $("#paymentMethod").on("change", function () {
    updatePaymentMethodPanel();
  });

  // Tombol salin nomor rekening Transfer Bank
  $("#copyAccountBtn").on("click", function () {
    const accountNumber = $("#bankAccountNumber").text().trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(accountNumber).then(() => {
        showToast(`Nomor rekening ${accountNumber} berhasil disalin.`);
      });
    } else {
      showToast(`No. Rekening: ${accountNumber}`, "blue");
    }
  });

  // Submit Form Checkout
  $("#checkoutForm").on("submit", handleCheckoutSubmit);

  // Tutup Modal Konfirmasi
  $("#closeConfirmBtn").on("click", closeConfirmationModal);

  // Halaman Riwayat Pesanan: Search & Clear
  $("#orderSearchInput").on("input", function () {
    renderOrderHistory($(this).val());
  });

  $("#clearOrdersBtn").on("click", function () {
    if (confirm("Hapus seluruh riwayat pesanan yang tersimpan di perangkat ini?")) {
      orderHistory = [];
      saveOrders();
      renderOrderHistory();
      showToast("Riwayat pesanan berhasil dibersihkan.", "blue");
    }
  });

  // Cek query parameter ?product=ID jika diarahkan dari halaman lain
  const urlParams = new URLSearchParams(window.location.search);
  const autoProductId = parseInt(urlParams.get("product"), 10);
  if (autoProductId) {
    openProductModal(autoProductId);
  }
});
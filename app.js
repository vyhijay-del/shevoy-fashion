// ============================================================
// Shevoy Fashion — store configuration
// Fill these three values before launch. Until UPI_ID is a real
// UPI ID, online payment orders are confirmed manually on
// WhatsApp / email instead of showing a payment QR/link.
// ============================================================
const CONFIG = {
  UPI_ID: "sanjaynishad2051@ybl",    // store owner's UPI ID (set 2026-12-27)
  SUPPORT_EMAIL: "shevoy-fashion@muse.ai", // order intake mailbox (Muse reads, forwards to owner)
  WHATSAPP_NUMBER: "",               // TODO: e.g. "919876543210" (country code + number)
  STORE_NAME: "Shevoy Fashion",
  ONLINE_DISCOUNT_PERCENT: 5,        // extra discount for UPI payment
  PROTECTED_MARGIN_PERCENT: 40       // online price never goes below cost+shipping+this % of margin
};

const upiConfigured = () => CONFIG.UPI_ID && !CONFIG.UPI_ID.includes("your-");
const emailConfigured = () => CONFIG.SUPPORT_EMAIL && !CONFIG.SUPPORT_EMAIL.includes("example.com");
const whatsappConfigured = () => /^[0-9]{10,15}$/.test(CONFIG.WHATSAPP_NUMBER || "");

// ---------------- Pricing ----------------
// COD price    = cost + shipping + margin
// Online price = COD - 5%, floored at cost + shipping + 40% of margin,
//                so the discount can never erase the protected margin.
function codPrice(p) { return Math.round(p.costPrice + p.shipping + p.margin); }
function protectedFloor(p) {
  return Math.ceil(p.costPrice + p.shipping + (p.margin * CONFIG.PROTECTED_MARGIN_PERCENT / 100));
}
function onlinePrice(p) {
  const discounted = Math.round(codPrice(p) * (100 - CONFIG.ONLINE_DISCOUNT_PERCENT) / 100);
  return Math.max(protectedFloor(p), discounted);
}
function discountPercent(p) {
  if (!p.mrp || p.mrp <= codPrice(p)) return 0;
  return Math.round((1 - codPrice(p) / p.mrp) * 100);
}
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
const inrExact = (n) => "₹" + Number(n).toFixed(2);

// ---------------- Helpers ----------------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const productById = (id) => (window.PRODUCTS || []).find((p) => p.id === id);

function loadJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

let toastTimer;
function toast(msg) {
  let el = $(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

// Category placeholder artwork (inline SVG, never a broken image).
const CATEGORY_ART = {
  "Sarees":    { emoji: "🥻", from: "#6d1220", to: "#a52a3c" },
  "Kurtis":    { emoji: "👗", from: "#7a4a12", to: "#c49a3f" },
  "Dupattas":  { emoji: "🧣", from: "#14532d", to: "#2e7d52" },
  "Jewellery": { emoji: "💎", from: "#4a0c16", to: "#8a5a12" },
  "Handbags":  { emoji: "👜", from: "#5b21b6", to: "#9333ea" }
};
// Every product supports 3-4 photos via its "images" array.
// Backward compatible: a legacy single "image" string still works.
function productImages(p) {
  const list = Array.isArray(p.images) ? p.images.filter((u) => typeof u === "string" && u.trim()) : [];
  if (list.length) return list;
  if (typeof p.image === "string" && p.image.trim()) return [p.image];
  return [];
}
function placeholderImage(p) {
  const art = CATEGORY_ART[p.category] || { emoji: "🛍️", from: "#6d1220", to: "#c49a3f" };
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="${art.from}"/><stop offset="1" stop-color="${art.to}"/>` +
    `</defs><rect width="600" height="800" fill="url(#g)"/>` +
    `<circle cx="300" cy="360" r="150" fill="rgba(255,255,255,0.14)"/>` +
    `<text x="300" y="425" font-size="170" text-anchor="middle">${art.emoji}</text>` +
    `<text x="300" y="650" font-family="Georgia,serif" font-size="40" fill="#f3e8d3" text-anchor="middle">Shevoy Fashion</text>` +
    `<text x="300" y="700" font-family="Georgia,serif" font-size="28" fill="#e8d5a8" text-anchor="middle">${esc(p.category)}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function productImage(p, index = 0) {
  const images = productImages(p);
  return images[index] || images[0] || placeholderImage(p);
}
// Broken image URLs fall back to the category placeholder, never a broken icon.
document.addEventListener("error", (e) => {
  const img = e.target;
  if (!img || img.tagName !== "IMG" || !img.dataset.imgFallback || img.dataset.fallbackDone) return;
  const p = productById(img.dataset.imgFallback);
  if (!p) return;
  img.dataset.fallbackDone = "1";
  img.src = placeholderImage(p);
}, true);
function stars(rating) {
  const full = Math.round(rating || 0);
  return "★".repeat(full) + "☆".repeat(Math.max(0, 5 - full));
}

// ---------------- Navigation ----------------
function showView(name) {
  $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (name === "checkout") renderCheckout();
}
document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-nav]");
  if (nav) { e.preventDefault(); showView(nav.dataset.nav); }
});

// ---------------- Product listing ----------------
let activeCategory = "All";
function renderChips() {
  const cats = ["All", ...new Set((window.PRODUCTS || []).map((p) => p.category))];
  $("#categoryChips").innerHTML = cats.map((c) =>
    `<button type="button" class="chip ${c === activeCategory ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`
  ).join("");
  $$("#categoryChips .chip").forEach((chip) =>
    chip.addEventListener("click", () => { activeCategory = chip.dataset.cat; renderChips(); renderProducts(); }));
}

function priceHTML(p) {
  const off = discountPercent(p);
  return `<div class="price-row">
      <span class="price-now">${inr(codPrice(p))}</span>
      ${off ? `<span class="price-mrp">${inr(p.mrp)}</span><span class="price-off">${off}% off</span>` : ""}
    </div>
    <div class="price-upi">Pay online via UPI: ${inr(onlinePrice(p))} (extra ${CONFIG.ONLINE_DISCOUNT_PERCENT}% off)</div>`;
}

const SEARCH_SYNONYMS = {
  airpods: "earbuds wireless bluetooth", earphone: "earbuds", earphones: "earbuds",
  watch: "watches", ghadi: "watches", kids: "kidswear children", bachche: "kidswear",
  kitchen: "kitchen tools gadgets", speaker: "speakers bluetooth", sari: "sarees",
  suit: "kurtis kurti set", bag: "handbags purse", necklace: "jewellery", jhumka: "jewellery"
};
function renderProducts() {
  const rawQuery = ($("#searchInput").value || "").trim().toLowerCase();
  const words = rawQuery.split(/\s+/).filter(Boolean)
    .flatMap((w) => [w, ...(SEARCH_SYNONYMS[w] || "").split(" ").filter(Boolean)]);
  const list = (window.PRODUCTS || []).filter((p) => {
    if (activeCategory !== "All" && p.category !== activeCategory) return false;
    if (!words.length) return true;
    const haystack = (p.name + " " + p.category + " " + (p.description || "") + " " +
      (p.keywords || "") + " " + (p.colors || []).join(" ")).toLowerCase();
    return words.some((w) => haystack.includes(w));
  });
  $("#noResults").hidden = list.length > 0;
  $("#productGrid").innerHTML = list.map((p) => {
    const images = productImages(p);
    return `
    <article class="product-card">
      <div class="card-media" data-open="${p.id}">
        <img src="${esc(productImage(p))}" alt="${esc(p.name)}" data-img-fallback="${p.id}" loading="lazy">
        ${images.length > 1 ? `<img class="card-img-hover" src="${esc(images[1])}" alt="" aria-hidden="true" data-img-fallback="${p.id}" loading="lazy">
        <span class="card-photo-count">${images.length} photos</span>
        <span class="card-dots">${images.map(() => "<i></i>").join("")}</span>` : ""}
      </div>
      <div class="card-body">
        <span class="card-category">${esc(p.category)}</span>
        <p class="card-name" data-open="${p.id}">${esc(p.name)}</p>
        <p class="card-rating"><span class="stars">${stars(p.rating)}</span> ${p.rating ? Number(p.rating).toFixed(1) : ""}</p>
        ${priceHTML(p)}
        ${p.inStock === false
          ? `<div class="card-actions"><button type="button" class="btn btn-sm btn-oos" disabled>Out of Stock</button></div>`
          : `<div class="card-actions">
          <button type="button" class="btn btn-outline btn-sm" data-add="${p.id}">Add to Cart</button>
          <button type="button" class="btn btn-primary btn-sm" data-buy="${p.id}">Buy Now</button>
        </div>`}
      </div>
    </article>`;
  }).join("");
  $$("[data-open]").forEach((el) => el.addEventListener("click", () => openProduct(el.dataset.open)));
  $$("[data-add]").forEach((el) => el.addEventListener("click", () => {
    const p = productById(el.dataset.add);
    addToCart(p.id, (p.sizes || ["Free Size"])[0], (p.colors || [""])[0], 1);
    toast("Added to cart: " + p.name);
  }));
  $$("[data-buy]").forEach((el) => el.addEventListener("click", () => {
    const p = productById(el.dataset.buy);
    addToCart(p.id, (p.sizes || ["Free Size"])[0], (p.colors || [""])[0], 1);
    showView("checkout");
  }));
}
$("#searchInput").addEventListener("input", renderProducts);

// ---------------- Product detail modal ----------------
let modalState = null;
function openProduct(id) {
  const p = productById(id);
  if (!p) return;
  modalState = { id, size: (p.sizes || ["Free Size"])[0], color: (p.colors || [""])[0], qty: 1, imgIndex: 0 };
  const off = discountPercent(p);
  const images = productImages(p);
  const galleryCount = Math.max(images.length, 1);
  $("#modalContent").innerHTML = `
    <div class="modal-grid">
      <div class="gallery">
        <div class="gallery-main" id="galleryMain">
          <img id="galleryImg" src="${esc(productImage(p))}" alt="${esc(p.name)}" data-img-fallback="${p.id}">
          ${galleryCount > 1 ? `
          <button type="button" class="gallery-arrow gallery-prev" id="galleryPrev" aria-label="Previous photo">&#8249;</button>
          <button type="button" class="gallery-arrow gallery-next" id="galleryNext" aria-label="Next photo">&#8250;</button>
          <span class="gallery-counter" id="galleryCounter">1 / ${galleryCount}</span>` : ""}
        </div>
        ${galleryCount > 1 ? `
        <div class="gallery-dots" id="galleryDots">
          ${images.map((_, i) => `<button type="button" class="gallery-dot ${i === 0 ? "active" : ""}" data-gallery-dot="${i}" aria-label="Photo ${i + 1}"></button>`).join("")}
        </div>
        <div class="gallery-thumbs" id="galleryThumbs">
          ${images.map((src, i) => `<button type="button" class="gallery-thumb ${i === 0 ? "active" : ""}" data-gallery-thumb="${i}" aria-label="View photo ${i + 1}"><img src="${esc(src)}" alt="" data-img-fallback="${p.id}" loading="lazy"></button>`).join("")}
        </div>` : ""}
      </div>
      <div>
        <span class="card-category">${esc(p.category)}</span>
        <h2 id="modalName" style="color:var(--maroon);margin:4px 0;">${esc(p.name)}</h2>
        <p class="card-rating"><span class="stars">${stars(p.rating)}</span> ${p.rating ? Number(p.rating).toFixed(1) + " rating" : ""}</p>
        ${priceHTML(p)}
        <p style="margin-top:10px;">${esc(p.description || "")}</p>
        <div class="option-group"><p>Size</p><div class="option-row" id="sizeRow">
          ${(p.sizes || ["Free Size"]).map((s) =>
            `<button type="button" class="option-btn ${s === modalState.size ? "selected" : ""}" data-size="${esc(s)}">${esc(s)}</button>`).join("")}
        </div></div>
        <div class="option-group"><p>Colour</p><div class="option-row" id="colorRow">
          ${(p.colors || []).map((c) =>
            `<button type="button" class="option-btn ${c === modalState.color ? "selected" : ""}" data-color="${esc(c)}">${esc(c)}</button>`).join("")}
        </div></div>
        <div class="qty-row">
          <span style="font-weight:600;font-size:14px;">Quantity</span>
          <button type="button" class="qty-btn" id="qtyMinus" aria-label="Decrease quantity">−</button>
          <strong id="qtyValue">1</strong>
          <button type="button" class="qty-btn" id="qtyPlus" aria-label="Increase quantity">+</button>
        </div>
        <div class="btn-row">
          ${p.inStock === false
            ? `<button type="button" class="btn btn-oos" disabled>Out of Stock</button>`
            : `<button type="button" class="btn btn-outline" id="modalAdd">Add to Cart</button>
          <button type="button" class="btn btn-primary" id="modalBuy">Buy Now</button>`}
        </div>
        <p class="return-note">Cash on Delivery available at ${inr(codPrice(p))}.
          ${off ? `MRP ${inr(p.mrp)}.` : ""}
          Easy return within ${p.returnDays || 7} days of delivery on eligible items.</p>
      </div>
    </div>`;
  $("#productModal").hidden = false;
  if (galleryCount > 1) {
    images.forEach((src) => { const pre = new Image(); pre.src = src; });
    const showImage = (index) => {
      modalState.imgIndex = (index + galleryCount) % galleryCount;
      const img = $("#galleryImg");
      delete img.dataset.fallbackDone;
      img.src = images[modalState.imgIndex];
      $("#galleryCounter").textContent = (modalState.imgIndex + 1) + " / " + galleryCount;
      $$("#galleryDots .gallery-dot").forEach((d, i) => d.classList.toggle("active", i === modalState.imgIndex));
      $$("#galleryThumbs .gallery-thumb").forEach((t, i) => t.classList.toggle("active", i === modalState.imgIndex));
    };
    modalState.showImage = showImage;
    $("#galleryPrev").addEventListener("click", () => showImage(modalState.imgIndex - 1));
    $("#galleryNext").addEventListener("click", () => showImage(modalState.imgIndex + 1));
    $$("[data-gallery-dot]").forEach((d) => d.addEventListener("click", () => showImage(Number(d.dataset.galleryDot))));
    $$("[data-gallery-thumb]").forEach((t) => t.addEventListener("click", () => showImage(Number(t.dataset.galleryThumb))));
    let touchStartX = null;
    const main = $("#galleryMain");
    main.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    main.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 40) showImage(modalState.imgIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }
  $$("#sizeRow .option-btn").forEach((b) => b.addEventListener("click", () => {
    modalState.size = b.dataset.size;
    $$("#sizeRow .option-btn").forEach((x) => x.classList.toggle("selected", x === b));
  }));
  $$("#colorRow .option-btn").forEach((b) => b.addEventListener("click", () => {
    modalState.color = b.dataset.color;
    $$("#colorRow .option-btn").forEach((x) => x.classList.toggle("selected", x === b));
  }));
  $("#qtyMinus").addEventListener("click", () => {
    modalState.qty = Math.max(1, modalState.qty - 1);
    $("#qtyValue").textContent = modalState.qty;
  });
  $("#qtyPlus").addEventListener("click", () => {
    modalState.qty = Math.min(10, modalState.qty + 1);
    $("#qtyValue").textContent = modalState.qty;
  });
  $("#modalAdd")?.addEventListener("click", () => {
    addToCart(modalState.id, modalState.size, modalState.color, modalState.qty);
    closeModal(); openCart();
  });
  $("#modalBuy")?.addEventListener("click", () => {
    addToCart(modalState.id, modalState.size, modalState.color, modalState.qty);
    closeModal(); showView("checkout");
  });
}
function closeModal() { $("#productModal").hidden = true; }
document.addEventListener("keydown", (e) => {
  if ($("#productModal").hidden || !modalState || !modalState.showImage) return;
  if (e.key === "ArrowLeft") modalState.showImage(modalState.imgIndex - 1);
  if (e.key === "ArrowRight") modalState.showImage(modalState.imgIndex + 1);
});
$("#modalClose").addEventListener("click", closeModal);
$("#productModal").addEventListener("click", (e) => { if (e.target.id === "productModal") closeModal(); });

// ---------------- Cart ----------------
let cart = loadJSON("sf_cart", []); // [{id, size, color, qty}]
function saveCart() { saveJSON("sf_cart", cart); renderCartCount(); }
function renderCartCount() {
  $("#cartCount").textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}
function addToCart(id, size, color, qty) {
  const existing = cart.find((i) => i.id === id && i.size === size && i.color === color);
  if (existing) existing.qty = Math.min(10, existing.qty + qty);
  else cart.push({ id, size, color, qty });
  saveCart();
}
function cartTotals() {
  let cod = 0, online = 0;
  cart.forEach((i) => {
    const p = productById(i.id);
    if (!p) return;
    cod += codPrice(p) * i.qty;
    online += onlinePrice(p) * i.qty;
  });
  return { cod, online, savings: cod - online };
}
function renderCart() {
  const box = $("#cartItems");
  if (!cart.length) {
    box.innerHTML = `<p class="empty-note">Your cart is empty.<br>Browse our collection and add something you love.</p>`;
    $("#cartFoot").innerHTML = "";
    return;
  }
  box.innerHTML = cart.map((i, idx) => {
    const p = productById(i.id);
    if (!p) return "";
    return `<div class="cart-item">
      <img src="${esc(productImage(p))}" alt="${esc(p.name)}" data-img-fallback="${p.id}">
      <div class="cart-item-info">
        <p class="name">${esc(p.name)}</p>
        <p>Size: ${esc(i.size)}${i.color ? " · Colour: " + esc(i.color) : ""}</p>
        <p><strong>${inr(codPrice(p) * i.qty)}</strong>
           <span style="color:var(--green)">(UPI: ${inr(onlinePrice(p) * i.qty)})</span></p>
        <div class="qty-row">
          <button type="button" class="qty-btn" data-dec="${idx}" aria-label="Decrease">−</button>
          <strong>${i.qty}</strong>
          <button type="button" class="qty-btn" data-inc="${idx}" aria-label="Increase">+</button>
          <button type="button" class="remove-btn" data-remove="${idx}">Remove</button>
        </div>
      </div>
    </div>`;
  }).join("");
  const t = cartTotals();
  $("#cartFoot").innerHTML = `
    <div class="summary-lines">
      <div class="line"><span>COD Total</span><span>${inr(t.cod)}</span></div>
      <div class="line save"><span>UPI Online Total (save ${inr(t.savings)})</span><span>${inr(t.online)}</span></div>
    </div>
    <button type="button" class="btn btn-primary btn-block" id="cartCheckoutBtn" style="margin-top:12px;">Proceed to Checkout</button>`;
  $$("[data-inc]").forEach((b) => b.addEventListener("click", () => {
    cart[+b.dataset.inc].qty = Math.min(10, cart[+b.dataset.inc].qty + 1); saveCart(); renderCart();
  }));
  $$("[data-dec]").forEach((b) => b.addEventListener("click", () => {
    const i = cart[+b.dataset.dec];
    i.qty -= 1;
    if (i.qty < 1) cart.splice(+b.dataset.dec, 1);
    saveCart(); renderCart();
  }));
  $$("[data-remove]").forEach((b) => b.addEventListener("click", () => {
    cart.splice(+b.dataset.remove, 1); saveCart(); renderCart();
  }));
  $("#cartCheckoutBtn").addEventListener("click", () => { closeCart(); showView("checkout"); });
}
function openCart() { renderCart(); $("#cartDrawer").classList.add("open"); $("#cartOverlay").hidden = false; }
function closeCart() { $("#cartDrawer").classList.remove("open"); $("#cartOverlay").hidden = true; }
$("#cartBtn").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#cartOverlay").addEventListener("click", closeCart);

// ---------------- Checkout ----------------
let selectedPayment = "COD";
function renderCheckout() {
  $("#reviewBox").hidden = true;
  $("#checkoutForm").hidden = false;
  if (!cart.length) {
    $("#checkoutItems").innerHTML = `<p class="empty-note">Your cart is empty.</p>`;
    $("#checkoutTotals").innerHTML = "";
    $("#paymentOptions").innerHTML = "";
    return;
  }
  $("#checkoutItems").innerHTML = cart.map((i) => {
    const p = productById(i.id);
    return p ? `<div class="summary-item">
      <span>${esc(p.name)}<br><small>Size: ${esc(i.size)}${i.color ? " · " + esc(i.color) : ""} × ${i.qty}</small></span>
      <span>${inr(codPrice(p) * i.qty)}</span></div>` : "";
  }).join("");
  renderPaymentOptions();
  renderCheckoutTotals();
}
function renderPaymentOptions() {
  const t = cartTotals();
  $("#paymentOptions").innerHTML = `
    <label class="payment-option ${selectedPayment === "COD" ? "selected" : ""}">
      <input type="radio" name="payment" value="COD" ${selectedPayment === "COD" ? "checked" : ""}>
      <span><span class="pay-title">Cash on Delivery (COD)</span>
      <span class="pay-note">Pay in cash when your order is delivered.</span></span>
      <span class="pay-amount">${inr(t.cod)}</span>
    </label>
    <label class="payment-option ${selectedPayment === "UPI" ? "selected" : ""}">
      <input type="radio" name="payment" value="UPI" ${selectedPayment === "UPI" ? "checked" : ""}>
      <span><span class="pay-title">Pay Online via UPI — extra ${CONFIG.ONLINE_DISCOUNT_PERCENT}% off</span>
      <span class="pay-note">${upiConfigured()
        ? "Pay now with any UPI app and share your UTR number for quick confirmation."
        : "UPI payment will be confirmed on WhatsApp/email after order."}</span></span>
      <span class="pay-amount">${inr(t.online)}</span>
    </label>`;
  $$('input[name="payment"]').forEach((r) => r.addEventListener("change", () => {
    selectedPayment = r.value; renderPaymentOptions(); renderCheckoutTotals();
  }));
}
function renderCheckoutTotals() {
  const t = cartTotals();
  const payable = selectedPayment === "UPI" ? t.online : t.cod;
  $("#checkoutTotals").innerHTML = `
    <div class="line"><span>Subtotal (COD price)</span><span>${inr(t.cod)}</span></div>
    ${selectedPayment === "UPI" ? `<div class="line save"><span>Online payment discount</span><span>− ${inr(t.savings)}</span></div>` : ""}
    <div class="line"><span>Delivery</span><span>Included</span></div>
    <div class="line total"><span>Total Payable</span><span>${inr(payable)}</span></div>`;
}

// PIN code -> city/state lookup (free India Post API, graceful fallback).
let pinLookupTimer;
$("#coPin").addEventListener("input", (e) => {
  const pin = e.target.value.replace(/\D/g, "").slice(0, 6);
  e.target.value = pin;
  const status = $("#pinStatus");
  clearTimeout(pinLookupTimer);
  if (pin.length !== 6) { status.textContent = ""; return; }
  status.className = "pin-status";
  status.textContent = "Checking PIN code...";
  pinLookupTimer = setTimeout(async () => {
    try {
      const res = await fetch("https://api.postalpincode.in/pincode/" + pin);
      const data = await res.json();
      const offices = data && data[0] && data[0].PostOffice;
      if (data[0].Status === "Success" && offices && offices.length) {
        $("#coCity").value = offices[0].District || offices[0].Name || "";
        $("#coState").value = offices[0].State || "";
        status.textContent = "✓ Delivery area: " + offices[0].Name + ", " + offices[0].District + ", " + offices[0].State;
      } else {
        status.className = "pin-status warn";
        status.textContent = "We could not verify this PIN code. Please check it and fill city/state manually.";
      }
    } catch {
      status.className = "pin-status warn";
      status.textContent = "PIN code check is unavailable right now. Please fill city and state manually.";
    }
  }, 450);
});
$("#coMobile").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
});

function validateCheckout() {
  const v = {
    name: $("#coName").value.trim(),
    mobile: $("#coMobile").value.trim(),
    email: $("#coEmail").value.trim(),
    address: $("#coAddress").value.trim(),
    pin: $("#coPin").value.trim(),
    landmark: $("#coLandmark").value.trim(),
    city: $("#coCity").value.trim(),
    state: $("#coState").value.trim()
  };
  if (!cart.length) return { error: "Your cart is empty. Please add a product first." };
  if (v.name.length < 3) return { error: "Please enter your full name." };
  if (!/^[6-9]\d{9}$/.test(v.mobile)) return { error: "Please enter a valid 10-digit mobile number." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return { error: "Please enter a valid email address." };
  if (v.address.length < 10) return { error: "Please enter your full address with house number and street." };
  if (!/^\d{6}$/.test(v.pin)) return { error: "Please enter a valid 6-digit PIN code." };
  if (!v.city || !v.state) return { error: "Please enter your city and state." };
  return { values: v };
}

let pendingOrder = null;
$("#checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const { values, error } = validateCheckout();
  $("#checkoutError").textContent = error || "";
  if (error) return;
  const t = cartTotals();
  pendingOrder = {
    customer: values,
    payment: selectedPayment,
    items: cart.map((i) => {
      const p = productById(i.id);
      return { id: i.id, name: p.name, size: i.size, color: i.color, qty: i.qty,
               codUnit: codPrice(p), onlineUnit: onlinePrice(p), returnDays: p.returnDays || 7 };
    }),
    codTotal: t.cod,
    onlineTotal: t.online,
    payable: selectedPayment === "UPI" ? t.online : t.cod
  };
  $("#reviewDetails").innerHTML = `
    <div class="detail-table">
      ${pendingOrder.items.map((i) => `<div class="line"><span>${esc(i.name)} (${esc(i.size)}${i.color ? ", " + esc(i.color) : ""}) × ${i.qty}</span>
        <span>${inr((selectedPayment === "UPI" ? i.onlineUnit : i.codUnit) * i.qty)}</span></div>`).join("")}
      <div class="line"><span>Payment</span><strong>${selectedPayment === "UPI" ? "UPI Online (extra " + CONFIG.ONLINE_DISCOUNT_PERCENT + "% off)" : "Cash on Delivery"}</strong></div>
      <div class="line"><span>Total Payable</span><strong>${inr(pendingOrder.payable)}</strong></div>
      <div class="line"><span>Deliver to</span><span style="text-align:right;">${esc(values.name)}<br>
        ${esc(values.address)}${values.landmark ? ", Near " + esc(values.landmark) : ""}<br>
        ${esc(values.city)}, ${esc(values.state)} — ${esc(values.pin)}<br>
        Mobile: ${esc(values.mobile)} · ${esc(values.email)}</span></div>
    </div>`;
  $("#addressConfirm").checked = false;
  $("#reviewError").textContent = "";
  $("#reviewBox").hidden = false;
  $("#reviewBox").scrollIntoView({ behavior: "smooth" });
});
$("#backToFormBtn").addEventListener("click", () => {
  $("#reviewBox").hidden = true;
  $("#checkoutForm").scrollIntoView({ behavior: "smooth" });
});

// ---------------- Orders ----------------
function getOrders() { return loadJSON("sf_orders", []); }
function saveOrder(order) {
  const orders = getOrders();
  const idx = orders.findIndex((o) => o.id === order.id);
  if (idx >= 0) orders[idx] = order; else orders.push(order);
  saveJSON("sf_orders", orders);
}
function findOrder(orderId, mobile) {
  return getOrders().find((o) =>
    o.id.toLowerCase() === String(orderId).trim().toLowerCase() &&
    o.customer.mobile === String(mobile).trim());
}
function orderMessage(order, heading) {
  const lines = [
    heading,
    "Order ID: " + order.id,
    "Name: " + order.customer.name,
    "Mobile: " + order.customer.mobile,
    "Email: " + order.customer.email,
    "Address: " + order.customer.address +
      (order.customer.landmark ? ", Near " + order.customer.landmark : "") +
      ", " + order.customer.city + ", " + order.customer.state + " - " + order.customer.pin,
    "Items:",
    ...order.items.map((i) => "- " + i.name + " (Size: " + i.size +
      (i.color ? ", Colour: " + i.color : "") + ") x " + i.qty),
    "Payment: " + (order.payment === "UPI" ? "UPI Online" : "Cash on Delivery"),
    "Amount: " + inrExact(order.payableExact ?? order.payable),
    "Status: " + order.status
  ];
  if (order.utr) lines.push("UTR Number: " + order.utr);
  return lines.join("\n");
}
function sendButtonsHTML(order, heading) {
  const msg = orderMessage(order, heading);
  const buttons = [];
  if (whatsappConfigured()) {
    buttons.push(`<a class="btn btn-gold" target="_blank" rel="noopener"
      href="https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a>`);
  }
  if (emailConfigured()) {
    buttons.push(`<a class="btn btn-gold" style="font-size:17px;padding:14px 26px;"
      href="mailto:${CONFIG.SUPPORT_EMAIL}?subject=${encodeURIComponent(heading + " - " + order.id)}&body=${encodeURIComponent(msg)}">Tap to Send Your Order</a>`);
  }
  if (!buttons.length) {
    return `<p class="note">Please save your Order ID. Our team will contact you on your mobile number to confirm this order.</p>`;
  }
  return `<p style="margin-top:14px;"><strong>Tap below to send your order to ${esc(CONFIG.STORE_NAME)} — your order is confirmed only after this step:</strong></p>
          <div class="btn-row" style="justify-content:center;">${buttons.join("")}</div>`;
}

$("#placeOrderBtn").addEventListener("click", () => {
  if (!pendingOrder) return;
  if (!$("#addressConfirm").checked) {
    $("#reviewError").textContent = "Please tick the box to confirm your address and mobile number are correct.";
    return;
  }
  const now = Date.now();
  const order = {
    ...pendingOrder,
    id: "SF" + now,
    createdAt: new Date(now).toISOString(),
    deliveryDate: null,
    utr: "",
    status: pendingOrder.payment === "UPI" ? "Payment Verification Pending" : "Order Placed"
  };
  if (order.payment === "UPI") {
    // The payable amount is locked to the exact order amount.
    // It is passed in the UPI link's "am" parameter so the customer's
    // UPI app opens with this fixed amount; the order is verified
    // manually against this exact amount + Order ID in the note.
    order.payableExact = order.payable;
  }
  saveOrder(order);
  cart = []; saveCart();
  pendingOrder = null;
  renderConfirmation(order);
  showView("confirmation");
});

function renderConfirmation(order) {
  const isUPI = order.payment === "UPI";
  let upiHTML = "";
  if (isUPI && upiConfigured()) {
    const upiLink = "upi://pay?pa=" + encodeURIComponent(CONFIG.UPI_ID) +
      "&pn=" + encodeURIComponent(CONFIG.STORE_NAME) +
      "&am=" + order.payableExact.toFixed(2) +
      "&cu=INR&tn=" + encodeURIComponent("Order " + order.id);
    upiHTML = `<div class="utr-box">
      <p><strong>Pay ${inrExact(order.payableExact)}</strong> to UPI ID <strong>${esc(CONFIG.UPI_ID)}</strong></p>
      <p class="note">The amount is fixed for your order — please do not change it.
        Your Order ID <strong>${esc(order.id)}</strong> is added in the payment note automatically.
        Payments with a different amount cannot be verified.</p>
      <a class="btn btn-gold btn-block" href="${upiLink}">Pay with UPI App</a>
      <label style="margin-top:16px;">UTR / Transaction Number *
        <input type="text" id="utrInput" placeholder="Enter UTR number after payment">
      </label>
      <p class="note">After paying, enter your UTR number above and also send the payment screenshot
        on WhatsApp or email. Your order status will remain
        <strong>Payment Verification Pending</strong> until we confirm the payment.</p>
      <button type="button" class="btn btn-primary btn-block" id="saveUtrBtn">Submit UTR Number</button>
      <p class="form-error" id="utrError"></p>
    </div>`;
  } else if (isUPI) {
    upiHTML = `<div class="utr-box">
      <p><strong>UPI payment will be confirmed on WhatsApp/email after order.</strong></p>
      <p class="note">Your payable amount is <strong>${inrExact(order.payableExact)}</strong>.
        Our team will share the UPI payment details with you. Please pay only after receiving them,
        then share your UTR number and payment screenshot for verification.</p>
    </div>`;
  }
  $("#confirmationCard").innerHTML = `
    <div class="success-tick">✓</div>
    <h2>Almost Done — One Last Step!</h2>
    <p><strong>Your order reaches us only after you tap the button below and send it. Please do not close this page yet.</strong></p>
    <p>Please save your Order ID. You will need it to track, cancel or return this order.</p>
    <div class="order-id-box">Order ID: <strong>${esc(order.id)}</strong></div>
    <div class="detail-table">
      ${order.items.map((i) => `<div class="line"><span>${esc(i.name)} (${esc(i.size)}${i.color ? ", " + esc(i.color) : ""}) × ${i.qty}</span>
        <span>${inr((isUPI ? i.onlineUnit : i.codUnit) * i.qty)}</span></div>`).join("")}
      <div class="line"><span>Payment Method</span><strong>${isUPI ? "UPI Online" : "Cash on Delivery"}</strong></div>
      <div class="line"><span>Amount ${isUPI ? "Payable" : "to Pay on Delivery"}</span>
        <strong>${inrExact(order.payableExact ?? order.payable)}</strong></div>
      <div class="line"><span>Order Status</span><span class="status-pill">${esc(order.status)}</span></div>
      <div class="line"><span>Deliver to</span><span style="text-align:right;">${esc(order.customer.name)},
        ${esc(order.customer.city)} — ${esc(order.customer.pin)}<br>Mobile: ${esc(order.customer.mobile)}</span></div>
    </div>
    ${upiHTML}
    <div id="sendOrderBox">${sendButtonsHTML(order, "New Order - " + CONFIG.STORE_NAME)}</div>
    <div class="btn-row" style="justify-content:center;">
      <button type="button" class="btn btn-outline" data-nav="track">Track Order</button>
      <button type="button" class="btn btn-outline" id="confirmCancelBtn">Cancel Order</button>
      <button type="button" class="btn btn-primary" data-nav="home">Continue Shopping</button>
    </div>`;
  const cancelBtn = $("#confirmCancelBtn");
  if (cancelBtn) cancelBtn.addEventListener("click", () => {
    showView("cancel");
    $("#cancelOrderId").value = order.id;
    $("#cancelMobile").value = order.customer.mobile;
  });
  const utrBtn = $("#saveUtrBtn");
  if (utrBtn) utrBtn.addEventListener("click", () => {
    const utr = $("#utrInput").value.trim();
    if (utr.length < 6) { $("#utrError").textContent = "Please enter the UTR / transaction number from your payment app."; return; }
    order.utr = utr;
    saveOrder(order);
    $("#sendOrderBox").innerHTML = sendButtonsHTML(order, "UPI Payment Details - " + CONFIG.STORE_NAME);
    toast("UTR number saved. Please also send the payment screenshot.");
  });
}

// ---------------- Track order ----------------
$("#trackForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const order = findOrder($("#trackOrderId").value, $("#trackMobile").value);
  $("#trackError").textContent = order ? "" :
    "No order found with this Order ID and mobile number. Please check both and try again.";
  $("#trackResult").innerHTML = order ? `
    <div class="result-card">
      <h3>Order ${esc(order.id)}</h3>
      <div class="detail-table">
        <div class="line"><span>Status</span><span class="status-pill">${esc(order.status)}</span></div>
        <div class="line"><span>Ordered on</span><span>${new Date(order.createdAt).toLocaleString("en-IN")}</span></div>
        ${order.items.map((i) => `<div class="line"><span>${esc(i.name)} × ${i.qty}</span>
          <span>${inr((order.payment === "UPI" ? i.onlineUnit : i.codUnit) * i.qty)}</span></div>`).join("")}
        <div class="line"><span>Payment</span><span>${order.payment === "UPI" ? "UPI Online" : "Cash on Delivery"}</span></div>
        <div class="line"><span>Amount</span><strong>${inrExact(order.payableExact ?? order.payable)}</strong></div>
        ${order.deliveryDate ? `<div class="line"><span>Delivered on</span><span>${new Date(order.deliveryDate).toLocaleDateString("en-IN")}</span></div>` : ""}
      </div>
      <p class="note">For any help with this order, please contact us with your Order ID.</p>
    </div>` : "";
});

// ---------------- Cancel order ----------------
$("#cancelForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const orderId = $("#cancelOrderId").value;
  const mobile = $("#cancelMobile").value;
  const reason = $("#cancelReason").value;
  const order = findOrder(orderId, mobile);
  if (!reason) { $("#cancelError").textContent = "Please select a reason for cancellation."; return; }
  if (!order) {
    $("#cancelError").textContent =
      "Order ID and mobile number do not match any order. Please check both — only the exact order can be cancelled.";
    $("#cancelResult").innerHTML = "";
    return;
  }
  $("#cancelError").textContent = "";
  if (/shipped|delivered/i.test(order.status)) {
    $("#cancelResult").innerHTML = `
      <div class="result-card">
        <h3>Order ${esc(order.id)} cannot be cancelled now</h3>
        <p>Your order status is <span class="status-pill">${esc(order.status)}</span>.
           Shipped orders cannot be cancelled directly. Please refuse the delivery, or use the
           Return Order page after delivery.</p>
      </div>`;
    return;
  }
  order.status = "Cancellation Requested";
  order.cancelReason = reason;
  saveOrder(order);
  $("#cancelResult").innerHTML = `
    <div class="result-card">
      <h3>Cancellation Request Received</h3>
      <p>Your cancellation request for order <strong>${esc(order.id)}</strong> has been recorded.
         Reason: ${esc(reason)}.</p>
      <p class="note">Please send this request to us using the button below so we can cancel your
         order quickly before it is shipped. If you paid via UPI, your refund will be processed
         to the same UPI account after confirmation.</p>
      ${sendButtonsHTML(order, "Cancel Order Request - " + CONFIG.STORE_NAME)}
    </div>`;
});

// ---------------- Return order ----------------
$("#returnPhoto").addEventListener("change", (e) => {
  const file = e.target.files[0];
  const preview = $("#returnPhotoPreview");
  if (!file) { preview.hidden = true; return; }
  const reader = new FileReader();
  reader.onload = () => { preview.src = reader.result; preview.hidden = false; };
  reader.readAsDataURL(file);
});
$("#returnForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const order = findOrder($("#returnOrderId").value, $("#returnMobile").value);
  const err = $("#returnError");
  const result = $("#returnResult");
  if (!order) {
    err.textContent = "Order ID and mobile number do not match any order. Please check both and try again.";
    result.innerHTML = ""; return;
  }
  const name = $("#returnName").value.trim();
  const address = $("#returnAddress").value.trim();
  const pin = $("#returnPin").value.trim();
  const reason = $("#returnReason").value;
  const photo = $("#returnPhoto").files[0];
  if (name.length < 3) { err.textContent = "Please enter your name."; return; }
  if (address.length < 10) { err.textContent = "Please enter the full pickup address."; return; }
  if (!/^\d{6}$/.test(pin)) { err.textContent = "Please enter a valid 6-digit PIN code."; return; }
  if (!reason) { err.textContent = "Please select a reason for return."; return; }
  if (!photo) { err.textContent = "Please upload a photo of the product."; return; }
  err.textContent = "";

  const returnDays = Math.min(...order.items.map((i) => i.returnDays || 7));
  if (order.deliveryDate) {
    const lastDate = new Date(order.deliveryDate);
    lastDate.setDate(lastDate.getDate() + returnDays);
    if (new Date() > lastDate) {
      result.innerHTML = `
        <div class="result-card">
          <h3>Return window has ended</h3>
          <p>Order <strong>${esc(order.id)}</strong> was delivered on
             ${new Date(order.deliveryDate).toLocaleDateString("en-IN")}. The ${returnDays}-day return
             window for this product ended on ${lastDate.toLocaleDateString("en-IN")}, so a return is
             no longer possible for this order.</p>
        </div>`;
      return;
    }
  }
  order.status = "Return Requested";
  order.returnRequest = { name, address, pin, reason, requestedAt: new Date().toISOString() };
  saveOrder(order);
  result.innerHTML = `
    <div class="result-card">
      <h3>Return Request Received</h3>
      <p>Your return request for order <strong>${esc(order.id)}</strong> has been recorded.
         Reason: ${esc(reason)}.</p>
      <p class="note">${order.deliveryDate
        ? "Your return is within the " + returnDays + "-day return window."
        : "We will verify the delivery date and product eligibility before approving the return."}
        Please send the product photo on WhatsApp or email along with your Order ID so we can verify
        the correct product, then keep the product unused and ready for pickup.</p>
      ${sendButtonsHTML(order, "Return Order Request - " + CONFIG.STORE_NAME)}
    </div>`;
});

// ---------------- Init ----------------
$("#year").textContent = new Date().getFullYear();
if (emailConfigured() || whatsappConfigured()) {
  $("#footerContact").innerHTML =
    (emailConfigured() ? `Email: <a href="mailto:${CONFIG.SUPPORT_EMAIL}">${esc(CONFIG.SUPPORT_EMAIL)}</a><br>` : "") +
    (whatsappConfigured() ? `WhatsApp: <a href="https://wa.me/${CONFIG.WHATSAPP_NUMBER}" target="_blank" rel="noopener">Chat with us</a>` : "");
}
renderChips();
renderProducts();
renderCartCount();

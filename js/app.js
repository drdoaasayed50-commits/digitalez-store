(function () {
  let lang = localStorage.getItem("watzzi_lang") || "ar";
  let activeCategory = "all";
  let searchQuery = "";
  let cart = JSON.parse(localStorage.getItem("watzzi_cart") || "[]");

  const bundlesGrid = document.getElementById("bundlesGrid");
  const productsGrid = document.getElementById("productsGrid");
  const categoryPills = document.getElementById("categoryPills");
  const searchInput = document.getElementById("searchInput");
  const langToggle = document.getElementById("langToggle");
  const cartOpenBtn = document.getElementById("cartOpenBtn");
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartItemsEl = document.getElementById("cartItems");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartCountEl = document.getElementById("cartCount");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const overlay = document.getElementById("overlay");
  const productModal = document.getElementById("productModal");
  const toastEl = document.getElementById("toast");

  function t(key) {
    return (window.STORE_I18N[lang] && window.STORE_I18N[lang][key]) || key;
  }

  function formatPrice(cents) {
    return `$${(cents / 100).toFixed(0)}`;
  }

  function calcSavePct(p) {
    if (!p.originalPriceCents || p.originalPriceCents <= p.priceCents) return 0;
    return Math.round(((p.originalPriceCents - p.priceCents) / p.originalPriceCents) * 100);
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function cardMarkup(p) {
    const savePct = calcSavePct(p);
    return `
      <article class="product-card ${p.isBundle ? "is-bundle" : ""}">
        <div class="product-media">
          <img src="${p.image}" alt="${p.title[lang]}" loading="lazy" />
          <span class="product-badge">${p.badge[lang]}</span>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span>★ ${p.rating} (${p.reviewsCount})</span>
            <span>${p.format} • ${p.pages}</span>
          </div>
          <h3 class="product-title">${p.title[lang]}</h3>
          <p class="product-hook">${p.hook[lang]}</p>
          <div class="product-price-row">
            <span class="price-now">${formatPrice(p.priceCents)}</span>
            <span class="price-old">${formatPrice(p.originalPriceCents)}</span>
            ${savePct > 0 ? `<span class="save-tag">-${savePct}%</span>` : ""}
          </div>
          <div class="product-actions">
            <button class="btn btn-ghost" type="button" data-preview="${p.id}">${t("previewBtn")}</button>
            <button class="btn btn-ghost" type="button" data-add="${p.id}">${t("addToCartBtn")}</button>
            <button class="btn btn-primary btn-full" type="button" data-buy="${p.id}">${t("buyNowBtn")}</button>
          </div>
        </div>
      </article>
    `;
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    langToggle.textContent = lang === "ar" ? "English" : "العربية";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.placeholder = t(key);
    });

    renderBundles();
    renderProducts();
    renderCart();
  }

  function renderBundles() {
    if (!bundlesGrid) return;
    const bundles = window.STORE_PRODUCTS.filter((p) => p.isBundle);
    bundlesGrid.innerHTML = bundles.map(cardMarkup).join("");
  }

  function renderProducts() {
    const filtered = window.STORE_PRODUCTS.filter((p) => {
      const matchCat =
        activeCategory === "all"
          ? !p.isBundle
          : p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title[lang].toLowerCase().includes(q) ||
        p.hook[lang].toLowerCase().includes(q) ||
        p.description[lang].toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    productsGrid.innerHTML = filtered.map(cardMarkup).join("");
  }

  function saveCart() {
    localStorage.setItem("watzzi_cart", JSON.stringify(cart));
    renderCart();
  }

  function addToCart(productId) {
    if (!cart.includes(productId)) {
      cart.push(productId);
      saveCart();
    }
    showToast(t("addedToast"));
  }

  function removeFromCart(productId) {
    cart = cart.filter((id) => id !== productId);
    saveCart();
  }

  function renderCart() {
    cartCountEl.textContent = cart.length;
    const items = window.STORE_PRODUCTS.filter((p) => cart.includes(p.id));
    const subtotal = items.reduce((sum, p) => sum + p.priceCents, 0);
    cartSubtotalEl.textContent = `$${(subtotal / 100).toFixed(2)}`;

    if (!items.length) {
      cartItemsEl.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:32px;">${t("cartEmpty")}</p>`;
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = "0.5";
      return;
    }

    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = "1";
    cartItemsEl.innerHTML = items
      .map(
        (p) => `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.title[lang]}" />
        <div class="cart-item-info">
          <div class="cart-item-title">${p.title[lang]}</div>
          <div style="font-size:0.85rem;color:#38bdf8;font-weight:700;">${formatPrice(p.priceCents)}</div>
        </div>
        <button class="btn btn-ghost" style="padding:6px 10px;font-size:0.8rem;" type="button" data-remove="${p.id}">${t("remove")}</button>
      </div>
    `
      )
      .join("");
  }

  function openCart() {
    overlay.classList.add("open");
    cartDrawer.classList.add("open");
  }

  function closeAllModals() {
    overlay.classList.remove("open");
    cartDrawer.classList.remove("open");
    productModal.classList.remove("open");
  }

  function openProductModal(productId) {
    const p = window.STORE_PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    const featuresHtml = p.features[lang].map((f) => `<li>${f}</li>`).join("");

    let bundleIncludedHtml = "";
    if (p.isBundle && Array.isArray(p.bundleItems)) {
      const includedTitles = p.bundleItems
        .map((id) => window.STORE_PRODUCTS.find((x) => x.id === id))
        .filter(Boolean)
        .map((x) => `<li style="font-size:0.85rem;color:#cbd5e1;">${x.title[lang]}</li>`)
        .join("");
      bundleIncludedHtml = `
        <h4 style="margin-top:14px;color:#fbbf24;">${t("includedInBundle")}</h4>
        <ul class="feature-list" style="max-height:170px;overflow-y:auto;">${includedTitles}</ul>
      `;
    }

    productModal.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <span class="eyebrow" style="margin:0;">${p.badge[lang]}</span>
        <button id="modalCloseBtn" class="btn btn-ghost" type="button">✕</button>
      </div>
      <img class="modal-cover" src="${p.image}" alt="${p.title[lang]}" />
      <h2 style="font-size:1.3rem;margin-bottom:8px;">${p.title[lang]}</h2>
      <p style="color:#cbd5e1;margin-bottom:12px;">${p.description[lang]}</p>
      <div style="font-size:0.9rem;color:var(--text-muted);margin-bottom:8px;">
        <strong>${t("formatLabel")}</strong> ${p.format} • ${p.pages}
      </div>
      <h4 style="margin-top:12px;color:#38bdf8;">${t("whatsInside")}</h4>
      <ul class="feature-list">${featuresHtml}</ul>
      ${bundleIncludedHtml}
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-top:16px;">
        <div class="product-price-row" style="margin:0;">
          <span class="price-now">${formatPrice(p.priceCents)}</span>
          <span class="price-old">${formatPrice(p.originalPriceCents)}</span>
        </div>
        <div style="display:flex;gap:10px;">
          <button class="btn btn-ghost" type="button" id="modalAddBtn">${t("addToCartBtn")}</button>
          <button class="btn btn-primary" type="button" id="modalBuyBtn">${t("buyNowBtn")}</button>
        </div>
      </div>
    `;

    overlay.classList.add("open");
    productModal.classList.add("open");

    document.getElementById("modalCloseBtn").onclick = closeAllModals;
    document.getElementById("modalAddBtn").onclick = () => addToCart(p.id);
    document.getElementById("modalBuyBtn").onclick = () => startStripeCheckout([p.id]);
  }

  function openDemoFallbackModal(productIds) {
    productModal.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="color:#38bdf8;">${t("demoModalTitle")}</h3>
        <button id="modalCloseBtn" class="btn btn-ghost" type="button">✕</button>
      </div>
      <p style="color:#cbd5e1;margin-bottom:20px;">${t("demoModalDesc")}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;">
        <button id="demoClose" class="btn btn-ghost" type="button">${t("close")}</button>
        <a href="success.html?demo_items=${encodeURIComponent(productIds.join(","))}" class="btn btn-primary">
          ${t("demoSimulateSuccess")}
        </a>
      </div>
    `;
    overlay.classList.add("open");
    productModal.classList.add("open");
    document.getElementById("modalCloseBtn").onclick = closeAllModals;
    document.getElementById("demoClose").onclick = closeAllModals;
  }

  async function startStripeCheckout(productIds) {
    if (!productIds.length) return;

    // Save selected product IDs so success.html?paid=1 knows which PDFs to unlock
    localStorage.setItem("digitalez_pending_items", JSON.stringify(productIds));

    const links = window.STRIPE_PAYMENT_LINKS || {};
    if (productIds.length === 1) {
      const single = window.STORE_PRODUCTS.find((p) => p.id === productIds[0]);
      if (single) {
        let targetLink = single.stripePaymentLink || "";
        if (!targetLink) {
          if (single.id === "bundle-master-all-access") targetLink = links.masterBundle;
          else if (single.isBundle) targetLink = links.nicheBundle;
          else targetLink = links.singleProduct;
        }
        if (targetLink) {
          const sep = targetLink.includes("?") ? "&" : "?";
          window.location.href = `${targetLink}${sep}client_reference_id=${encodeURIComponent(single.id)}`;
          return;
        }
      }
    }

    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productIds, lang })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.url) {
          window.location.href = data.url;
          return;
        }
      }
      // When running locally or before Stripe links are pasted, open instant download page directly
      window.location.href = `success.html?demo_items=${encodeURIComponent(productIds.join(","))}`;
    } catch (_) {
      window.location.href = `success.html?demo_items=${encodeURIComponent(productIds.join(","))}`;
    }
  }

  function handleGridClick(e) {
    const previewId = e.target.closest("[data-preview]")?.getAttribute("data-preview");
    const addId = e.target.closest("[data-add]")?.getAttribute("data-add");
    const buyId = e.target.closest("[data-buy]")?.getAttribute("data-buy");
    if (previewId) openProductModal(previewId);
    if (addId) addToCart(addId);
    if (buyId) startStripeCheckout([buyId]);
  }

  langToggle.addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem("watzzi_lang", lang);
    applyLanguage();
  });

  categoryPills.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCategory = btn.getAttribute("data-cat");
    categoryPills.querySelectorAll(".pill").forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  productsGrid.addEventListener("click", handleGridClick);
  if (bundlesGrid) bundlesGrid.addEventListener("click", handleGridClick);

  cartItemsEl.addEventListener("click", (e) => {
    const removeId = e.target.closest("[data-remove]")?.getAttribute("data-remove");
    if (removeId) removeFromCart(removeId);
  });

  cartOpenBtn.addEventListener("click", openCart);
  cartCloseBtn.addEventListener("click", closeAllModals);
  overlay.addEventListener("click", closeAllModals);
  checkoutBtn.addEventListener("click", () => startStripeCheckout(cart));

  applyLanguage();
})();

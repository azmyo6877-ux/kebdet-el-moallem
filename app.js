/**
 * إعدادات المحل — عدّل البيانات هنا بسهولة في أي وقت:
 * - whatsappNumber: رقم الواتساب بصيغة دولية بدون + (مثال: "201012345678")
 * - workingHours: مواعيد العمل (مثال: "يومياً من 12 ظهراً حتى 2 صباحاً")
 * - price: ضع الرقم بالجنيه لو حبيت تظهر الأسعار، أو اتركها null لتظهر "حسب السعر اليومي"
 */
const RESTAURANT_CONFIG = {
  name: "كبدة المعلم",
  city: "أبو حمص — البحيرة",
  address: "شارع بلال — أمام كشري الحسيني مباشرةً",
  phoneDisplay: "01031350492",
  whatsappNumber: "201031350492",
  workingHours: ""
};

const MENU_ITEMS = [
  {
    id: "offer-3-50",
    category: "offers",
    tag: "عرض خاص",
    name: "عرض 3 سندوتشات بـ 50 جنيه",
    description: "اختار 3 سندوتشات على ذوقك (كبدة أو سجق أو كلاوي أو مشكل) متسويين طازة على الطاسة.",
    image: "assets/kebda-sandwich.jpg",
    price: 50,
    optionLabel: "النوع",
    options: ["مشكل", "كبدة", "سجق", "كلاوي"],
    spiceOptions: ["بارد", "وسط", "مشطشط"]
  },
  {
    id: "kebda-sandwich",
    category: "sandwiches",
    tag: "سندوتشات",
    name: "سندوتش كبدة المعلم",
    description: "كبدة طازة متشوحة على الطاسة بالثوم والفلفل الأخضر والكمون، مع طحينة وليمون ومخلل.",
    image: "assets/kebda-sandwich.jpg",
    price: null,
    optionLabel: "العيش",
    options: ["فينو", "بلدي"],
    spiceOptions: ["بارد", "وسط", "مشطشط"]
  },
  {
    id: "sogoq-sandwich",
    category: "sandwiches",
    tag: "سندوتشات",
    name: "سندوتش سجق بلدي",
    description: "سجق متبّل بالبهارات المظبوطة مع فلفل وبصل متكرمل ولمسة طماطم خفيفة على الطاسة.",
    image: "assets/sogoq-sandwich.jpg",
    price: null,
    optionLabel: "العيش",
    options: ["فينو", "بلدي"],
    spiceOptions: ["بارد", "وسط", "مشطشط"]
  },
  {
    id: "kalawi-sandwich",
    category: "sandwiches",
    tag: "سندوتشات",
    name: "سندوتش كلاوي بلدي",
    description: "كلاوي متقطعة ومتشوحة بسرعة على نار عالية عشان تفضل طرية ومتبّلة بالثوم والفلفل.",
    image: "assets/kalawi-sandwich.jpg",
    price: null,
    optionLabel: "العيش",
    options: ["فينو", "بلدي"],
    spiceOptions: ["بارد", "وسط", "مشطشط"]
  },
  {
    id: "kebda-kilo",
    category: "kilo",
    tag: "بيع بالكيلو",
    name: "كبدة بالوزن",
    description: "كبدة المعلم متسوّية سخن وجاهزة للتقديم في البيت أو العزومات — اختار الوزن اللي يناسبك.",
    image: "assets/kebda-kilo.jpg",
    price: null,
    optionLabel: "الوزن",
    options: ["ربع كيلو", "نص كيلو", "كيلو"],
    spiceOptions: ["بارد", "وسط", "مشطشط"]
  },
  {
    id: "sogoq-kilo",
    category: "kilo",
    tag: "بيع بالكيلو",
    name: "سجق بلدي بالوزن",
    description: "سجق طاسة غني بالصوص والبصل والفلفل، بيتوزن حسب طلبك ويتعبّى سخن لحد ما توصله.",
    image: "assets/sogoq-kilo.jpg",
    price: null,
    optionLabel: "الوزن",
    options: ["ربع كيلو", "نص كيلو", "كيلو"],
    spiceOptions: ["بارد", "وسط", "مشطشط"]
  },
  {
    id: "kalawi-kilo",
    category: "kilo",
    tag: "بيع بالكيلو",
    name: "كلاوي بالوزن",
    description: "كلاوي طازة متشوّحة على الأصول بالبصل والفلفل والكمون، جاهزة مع الليمون والطحينة.",
    image: "assets/kalawi-kilo.jpg",
    price: null,
    optionLabel: "الوزن",
    options: ["ربع كيلو", "نص كيلو", "كيلو"],
    spiceOptions: ["بارد", "وسط", "مشطشط"]
  },
  {
    id: "mixed-kilo",
    category: "mix",
    tag: "ميكس وصواني",
    name: "ميكس المعلم (كبدة + سجق + كلاوي)",
    description: "تشكيلة العيلة الكاملة في صينية واحدة — تقدر تطلبها مشكل نص أو كيلو أو أكتر حسب العدد.",
    image: "assets/mixed-kilo.jpg",
    price: null,
    optionLabel: "الوزن",
    options: ["نص كيلو", "كيلو", "كيلو ونص"],
    spiceOptions: ["بارد", "وسط", "مشطشط"]
  }
];

const ADDONS = [
  { id: "addon-tahini", name: "سلطة طحينة", price: null },
  { id: "addon-torshi", name: "علبة مخلل (طرشي)", price: null },
  { id: "addon-bread", name: "عيش بلدي زيادة", price: null },
  { id: "addon-pepper", name: "فلفل حامي مشوّح", price: null }
];

const STORAGE_KEY = "kebdet_el_moallem_cart_v1";

const state = {
  filter: "all",
  orderMode: "استلام من المحل",
  selections: {},
  cart: loadCart()
};

MENU_ITEMS.forEach((item) => {
  state.selections[item.id] = {
    option: item.options[0],
    spice: item.spiceOptions[1] || item.spiceOptions[0]
  };
});

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // تجاهل أخطاء التخزين في التصفح الخاص
  }
}

function formatPrice(price) {
  return typeof price === "number" && price > 0 ? `${price} ج.م` : "السعر اليومي";
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  const filtered =
    state.filter === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === state.filter);

  grid.innerHTML = filtered
    .map((item) => {
      const sel = state.selections[item.id];
      return `
        <article class="dish-card" data-id="${item.id}">
          <div class="dish-media">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            <span class="dish-tag">${item.tag}</span>
          </div>
          <div class="dish-body">
            <div class="dish-title-row">
              <h3>${item.name}</h3>
              <span class="dish-price">${formatPrice(item.price)}</span>
            </div>
            <p class="dish-desc">${item.description}</p>
            <div class="dish-options">
              <div class="option-row">
                <span class="option-label">${item.optionLabel}:</span>
                <div class="option-chips">
                  ${item.options
                    .map(
                      (opt) => `
                        <button
                          type="button"
                          class="chip-btn ${sel.option === opt ? "active" : ""}"
                          data-item="${item.id}"
                          data-kind="option"
                          data-value="${opt}"
                        >${opt}</button>
                      `
                    )
                    .join("")}
                </div>
              </div>
              <div class="option-row">
                <span class="option-label">الشطة:</span>
                <div class="option-chips">
                  ${item.spiceOptions
                    .map(
                      (sp) => `
                        <button
                          type="button"
                          class="chip-btn ${sel.spice === sp ? "active" : ""}"
                          data-item="${item.id}"
                          data-kind="spice"
                          data-value="${sp}"
                        >${sp}</button>
                      `
                    )
                    .join("")}
                </div>
              </div>
            </div>
            <button type="button" class="add-btn" data-add-item="${item.id}">أضف للطلب</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAddons() {
  const list = document.getElementById("addonsList");
  if (!list) return;
  list.innerHTML = ADDONS.map(
    (addon) => `
      <button type="button" class="addon-btn" data-add-addon="${addon.id}">
        <span>+</span> ${addon.name}
      </button>
    `
  ).join("");
}

function addItemToCart(itemId) {
  const item = MENU_ITEMS.find((entry) => entry.id === itemId);
  if (!item) return;
  const sel = state.selections[itemId];
  const key = `${item.id}::${sel.option}::${sel.spice}`;
  const existing = state.cart.find((row) => row.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      name: item.name,
      meta: `${sel.option} • ${sel.spice}`,
      price: item.price,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`تمت إضافة ${item.name} (${sel.option})`);
}

function addAddonToCart(addonId) {
  const addon = ADDONS.find((entry) => entry.id === addonId);
  if (!addon) return;
  const key = addon.id;
  const existing = state.cart.find((row) => row.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      name: addon.name,
      meta: "إضافة جانبية",
      price: addon.price,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`تمت إضافة ${addon.name}`);
}

function updateCartUI() {
  const totalQty = state.cart.reduce((sum, row) => sum + row.qty, 0);
  const countEl = document.getElementById("cartCount");
  const stickyBar = document.getElementById("stickyCartBar");
  const stickyCount = document.getElementById("stickyCartCount");
  const body = document.getElementById("cartBody");
  const footer = document.getElementById("cartFooter");
  const totalRow = document.getElementById("cartTotalRow");
  const hintEl = document.getElementById("cartHint");

  if (countEl) countEl.textContent = String(totalQty);
  if (stickyCount) stickyCount.textContent = String(totalQty);
  if (stickyBar) stickyBar.hidden = totalQty === 0;

  if (!body || !footer || !totalRow) return;

  if (state.cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <h3>سلتك لسه فاضية</h3>
        <p>اختار سندوتشاتك أو الكبدة والسجق والكلاوي بالكيلو من المنيو وابدأ جهّز طلبك.</p>
      </div>
    `;
    footer.hidden = true;
    return;
  }

  footer.hidden = false;
  body.innerHTML = state.cart
    .map(
      (row) => `
        <div class="cart-item">
          <div class="cart-item-top">
            <div>
              <div class="cart-item-title">${row.name}</div>
              <div class="cart-item-meta">${row.meta}</div>
            </div>
            <button type="button" class="cart-item-remove" data-remove="${row.key}">حذف</button>
          </div>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button type="button" class="qty-btn" data-qty="-1" data-key="${row.key}" aria-label="إنقاص الكمية">-</button>
              <span class="qty-val">${row.qty}</span>
              <button type="button" class="qty-btn" data-qty="1" data-key="${row.key}" aria-label="زيادة الكمية">+</button>
            </div>
            <span class="cart-item-price">${
              typeof row.price === "number" && row.price > 0
                ? `${row.price * row.qty} ج.م`
                : "حسب السعر اليومي"
            }</span>
          </div>
        </div>
      `
    )
    .join("");

  const allPriced = state.cart.every((row) => typeof row.price === "number" && row.price > 0);
  if (allPriced) {
    const sum = state.cart.reduce((acc, row) => acc + row.price * row.qty, 0);
    totalRow.innerHTML = `<span>الإجمالي (${totalQty} صنف)</span><span>${sum} ج.م</span>`;
  } else {
    totalRow.innerHTML = `<span>عدد الأصناف</span><span>${totalQty} — التأكيد عند الطلب</span>`;
  }

  if (hintEl) {
    hintEl.textContent = RESTAURANT_CONFIG.whatsappNumber
      ? "هيتم فتح واتساب برسالة طلبك جاهزة للإرسال."
      : "مفيش رقم واتساب متضاف حالياً — تقدر تنسخ رسالة الطلب أو تبعت رقم المحل عشان نربطه فوراً.";
  }
}

function buildOrderMessage() {
  const notes = (document.getElementById("orderNotes")?.value || "").trim();
  const lines = [
    `طلب جديد — ${RESTAURANT_CONFIG.name} (${RESTAURANT_CONFIG.city})`,
    `طريقة الاستلام: ${state.orderMode}`,
    "──────────────"
  ];

  state.cart.forEach((row, index) => {
    lines.push(`${index + 1}) ${row.qty}× ${row.name} (${row.meta})`);
  });

  if (notes) {
    lines.push("──────────────");
    lines.push(`ملاحظات: ${notes}`);
  }

  lines.push("──────────────");
  lines.push(`العنوان: ${RESTAURANT_CONFIG.address}`);
  return lines.join("\n");
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
    showToast(successMsg);
  }
}

function setCartOpen(open) {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  if (!drawer || !backdrop) return;
  drawer.classList.toggle("open", open);
  backdrop.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}

function setMobileNavOpen(open) {
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("mobileNavBackdrop");
  const toggle = document.getElementById("menuToggle");
  if (!drawer || !backdrop) return;
  drawer.classList.toggle("open", open);
  backdrop.classList.toggle("open", open);
  if (toggle) toggle.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

function setupEvents() {
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    header?.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      state.filter = tab.dataset.filter || "all";
      renderMenu();
    });
  });

  document.getElementById("menuGrid")?.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip-btn");
    if (chip) {
      const { item, kind, value } = chip.dataset;
      if (item && kind && value && state.selections[item]) {
        state.selections[item][kind] = value;
        renderMenu();
      }
      return;
    }

    const addBtn = event.target.closest("[data-add-item]");
    if (addBtn) {
      addItemToCart(addBtn.dataset.addItem);
      addBtn.classList.add("added");
      const originalText = addBtn.textContent;
      addBtn.textContent = "اتضاف للسلة ✓";
      setTimeout(() => {
        addBtn.classList.remove("added");
        addBtn.textContent = originalText;
      }, 950);
    }
  });

  document.getElementById("addonsList")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-add-addon]");
    if (btn) addAddonToCart(btn.dataset.addAddon);
  });

  document.getElementById("quickOfferBtn")?.addEventListener("click", () => {
    addItemToCart("offer-3-50");
    setCartOpen(true);
  });

  document.getElementById("jumpToKiloBtn")?.addEventListener("click", () => {
    const kiloTab = document.querySelector('.filter-tab[data-filter="kilo"]');
    kiloTab?.click();
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("copyAddressBtn")?.addEventListener("click", () => {
    copyText(
      `${RESTAURANT_CONFIG.name} — ${RESTAURANT_CONFIG.city}، ${RESTAURANT_CONFIG.address}`,
      "تم نسخ العنوان بنجاح"
    );
  });

  document.getElementById("cartTrigger")?.addEventListener("click", () => setCartOpen(true));
  document.getElementById("stickyCartBar")?.addEventListener("click", () => setCartOpen(true));
  document.getElementById("cartClose")?.addEventListener("click", () => setCartOpen(false));
  document.getElementById("cartBackdrop")?.addEventListener("click", () => setCartOpen(false));

  document.getElementById("menuToggle")?.addEventListener("click", () => setMobileNavOpen(true));
  document.getElementById("mobileNavClose")?.addEventListener("click", () => setMobileNavOpen(false));
  document.getElementById("mobileNavBackdrop")?.addEventListener("click", () => setMobileNavOpen(false));
  document.querySelectorAll(".mobile-nav-links a").forEach((link) => {
    link.addEventListener("click", () => setMobileNavOpen(false));
  });

  document.getElementById("cartBody")?.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove]");
    if (removeBtn) {
      state.cart = state.cart.filter((row) => row.key !== removeBtn.dataset.remove);
      saveCart();
      updateCartUI();
      return;
    }

    const qtyBtn = event.target.closest("[data-qty]");
    if (qtyBtn) {
      const delta = Number(qtyBtn.dataset.qty);
      const target = state.cart.find((row) => row.key === qtyBtn.dataset.key);
      if (!target) return;
      target.qty += delta;
      if (target.qty <= 0) {
        state.cart = state.cart.filter((row) => row.key !== target.key);
      }
      saveCart();
      updateCartUI();
    }
  });

  document.querySelectorAll(".segment-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".segment-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.orderMode = btn.dataset.orderMode || "استلام من المحل";
    });
  });

  document.getElementById("copyOrderBtn")?.addEventListener("click", () => {
    if (state.cart.length === 0) return;
    copyText(buildOrderMessage(), "تم نسخ رسالة الطلب — ابعتها على راحتك");
  });

  document.getElementById("whatsappOrderBtn")?.addEventListener("click", () => {
    if (state.cart.length === 0) return;
    const message = buildOrderMessage();
    if (RESTAURANT_CONFIG.whatsappNumber) {
      const cleanNumber = RESTAURANT_CONFIG.whatsappNumber.replace(/\D/g, "");
      const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      copyText(message, "تم نسخ الطلب — ابعت رقم الواتساب لربط الزر مباشرة");
    }
  });

  document.getElementById("clearCartBtn")?.addEventListener("click", () => {
    state.cart = [];
    saveCart();
    updateCartUI();
    showToast("تم تفريغ السلة");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setCartOpen(false);
      setMobileNavOpen(false);
    }
  });
}

function setupReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("visible"));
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
    { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
  );
  nodes.forEach((el) => observer.observe(el));
}

function applyConfig() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const contactSummary = document.getElementById("contactSummary");
  if (contactSummary) {
    const phone = RESTAURANT_CONFIG.phoneDisplay || RESTAURANT_CONFIG.whatsappNumber.replace(/\D/g, "");
    const parts = [];
    if (RESTAURANT_CONFIG.workingHours) parts.push(RESTAURANT_CONFIG.workingHours);
    if (phone) {
      parts.push(`<a href="tel:${phone}" class="inline-phone" dir="ltr">${phone}</a> — استلام مباشر وطلبات واتساب`);
    } else {
      parts.push("استلام مباشر من المحل — جهّز طلبك من المنيو وانسخه بسهولة");
    }
    contactSummary.innerHTML = parts.join(" • ");
  }
}

applyConfig();
renderMenu();
renderAddons();
updateCartUI();
setupEvents();
setupReveal();

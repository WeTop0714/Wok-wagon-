/* =========================================================
   WeSHOP — store data
   Edit this array to add, remove, or restock products.
   category must match a key in CATEGORIES below.
   ========================================================= */
const CATEGORIES = {
  electronics: { label: "Electronics", color: "#e8b84b" },
  home:        { label: "Home & Kitchen", color: "#7189a6" },
  fashion:     { label: "Fashion", color: "#d9502a" },
  beauty:      { label: "Beauty", color: "#c987a6" },
  fitness:     { label: "Fitness", color: "#6a8f7d" },
  outdoor:     { label: "Outdoor", color: "#8aa15c" },
  pets:        { label: "Pet Supplies", color: "#c98a4b" },
  toys:        { label: "Toys & Kids", color: "#6a8fd9" },
};

const ICONS = {
  electronics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="3" width="16" height="12" rx="1.5"/><path d="M8 21h8M12 15v6"/></svg>',
  home:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  fashion:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 4l4 3 4-3 3 4-3 2v10H5V10L2 8z"/></svg>',
  beauty:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 3h6l-1 5h-4z"/><path d="M8 8h8l1 13H7z"/></svg>',
  fitness:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 7v10M18 7v10M2 12h3M19 12h3M6 12h12"/></svg>',
  outdoor:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 20l6-11 4 7 2-3 6 7z"/></svg>',
  pets:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="8" r="1.6"/><circle cx="12" cy="5.5" r="1.6"/><circle cx="17" cy="8" r="1.6"/><circle cx="19" cy="13" r="1.6"/><path d="M9 19c-1-3 1-5 3-5s4 2 3 5-3.5 2-3 0c.5 2-2 2-3 0z"/></svg>',
  toys:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="7" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
};

const PRODUCTS = [
  { sku: "WS-EL-1042", name: "Wireless Noise-Cancelling Earbuds", category: "electronics", price: 39.99, was: 64.00 },
  { sku: "WS-EL-2078", name: "Fast-Charge Magnetic Power Bank", category: "electronics", price: 24.50, was: null },
  { sku: "WS-HM-3311", name: "Ceramic Non-Stick Cookware Set", category: "home", price: 58.00, was: 82.00 },
  { sku: "WS-HM-3402", name: "Aroma Diffuser with Warm-Light Base", category: "home", price: 21.99, was: null },
  { sku: "WS-FA-4120", name: "Oversized Structured Tote Bag", category: "fashion", price: 32.00, was: 45.00 },
  { sku: "WS-FA-4287", name: "Everyday Minimalist Watch", category: "fashion", price: 27.99, was: null },
  { sku: "WS-BE-5051", name: "Vitamin C Brightening Serum", category: "beauty", price: 18.50, was: 26.00 },
  { sku: "WS-BE-5133", name: "Rotating Facial Cleansing Brush", category: "beauty", price: 15.99, was: null },
  { sku: "WS-FT-6015", name: "Adjustable Resistance Band Set", category: "fitness", price: 19.99, was: 29.99 },
  { sku: "WS-FT-6098", name: "Smart Fitness Tracker Watch", category: "fitness", price: 34.00, was: null },
  { sku: "WS-OD-7042", name: "Packable Rain Shell Jacket", category: "outdoor", price: 41.00, was: 59.00 },
  { sku: "WS-OD-7110", name: "Rechargeable Camping Lantern", category: "outdoor", price: 22.00, was: null },
  { sku: "WS-PT-8021", name: "Orthopedic Memory-Foam Pet Bed", category: "pets", price: 36.99, was: 48.00 },
  { sku: "WS-PT-8144", name: "Automatic Pet Water Fountain", category: "pets", price: 26.50, was: null },
  { sku: "WS-TY-9010", name: "Magnetic Building Tile Set (60pc)", category: "toys", price: 29.99, was: 42.00 },
  { sku: "WS-TY-9187", name: "STEM Robotics Kit for Kids", category: "toys", price: 33.50, was: null },
];

/* =========================================================
   Render: category strip
   ========================================================= */
const catStrip = document.getElementById("cat-strip");
Object.entries(CATEGORIES).forEach(([key, cat]) => {
  const pill = document.createElement("a");
  pill.href = "#products";
  pill.className = "cat-pill";
  pill.innerHTML = `<span class="swatch" style="background:${cat.color}"></span>${cat.label}`;
  pill.addEventListener("click", () => setActiveFilter(key));
  catStrip.appendChild(pill);
});

/* =========================================================
   Render: filter buttons
   ========================================================= */
const filterRow = document.getElementById("filter-row");
const filters = [{ key: "all", label: "All" }, ...Object.entries(CATEGORIES).map(([key, c]) => ({ key, label: c.label }))];

filters.forEach(f => {
  const btn = document.createElement("button");
  btn.className = "filter-btn" + (f.key === "all" ? " active" : "");
  btn.textContent = f.label;
  btn.dataset.key = f.key;
  btn.addEventListener("click", () => setActiveFilter(f.key));
  filterRow.appendChild(btn);
});

function setActiveFilter(key) {
  [...filterRow.children].forEach(btn => btn.classList.toggle("active", btn.dataset.key === key));
  renderProducts(key);
}

/* =========================================================
   Render: product grid
   ========================================================= */
const grid = document.getElementById("product-grid");
let cartCount = 0;

function renderProducts(filterKey) {
  grid.innerHTML = "";
  const items = filterKey === "all" || !filterKey
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filterKey);

  items.forEach(p => {
    const cat = CATEGORIES[p.category];
    const card = document.createElement("article");
    card.className = "product-card reveal";

    card.innerHTML = `
      <div class="product-media" style="background:${cat.color}">
        <span class="product-tag">${cat.label}</span>
        ${p.was ? '<span class="product-sale">SALE</span>' : ""}
        ${ICONS[p.category]}
      </div>
      <div class="product-cut"></div>
      <div class="product-body">
        <span class="product-sku">SKU ${p.sku}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price-row">
          <span class="price-now">$${p.price.toFixed(2)}</span>
          ${p.was ? `<span class="price-was">$${p.was.toFixed(2)}</span>` : ""}
        </div>
        <button class="add-btn" type="button">Add to Cart</button>
      </div>
    `;

    const addBtn = card.querySelector(".add-btn");
    addBtn.addEventListener("click", () => {
      cartCount += 1;
      updateCartCount();
      addBtn.textContent = "Added ✓";
      addBtn.classList.add("added");
      setTimeout(() => {
        addBtn.textContent = "Add to Cart";
        addBtn.classList.remove("added");
      }, 1400);
    });

    grid.appendChild(card);
  });

  observeReveals();
}

function updateCartCount() {
  const el = document.getElementById("cart-count");
  el.textContent = cartCount;
  document.getElementById("cart-btn").setAttribute("aria-label", `View cart, ${cartCount} items`);
}

renderProducts("all");

/* =========================================================
   Mobile nav toggle
   ========================================================= */
const navToggle = document.getElementById("nav-toggle");
const header = document.querySelector(".site-header");
navToggle.addEventListener("click", () => {
  const open = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
});
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    header.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* =========================================================
   Newsletter (front-end only demo)
   ========================================================= */
const newsletterForm = document.getElementById("newsletter-form");
const newsletterNote = document.getElementById("newsletter-note");
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletter-email").value;
  newsletterNote.textContent = `You're on the manifest — confirmation sent to ${email}.`;
  newsletterForm.reset();
});

/* =========================================================
   Footer year
   ========================================================= */
document.getElementById("year").textContent = new Date().getFullYear();

/* =========================================================
   Reveal-on-scroll
   ========================================================= */
let observer;
function observeReveals() {
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll(".reveal:not(.in-view)").forEach(el => observer.observe(el));
}
observeReveals();

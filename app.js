// ===== NEXSHOP APP.JS =====
'use strict';

// ==============================
// STATE & STORAGE HELPERS
// ==============================
const ls = {
  get: (k, def = null) => { try { const v = localStorage.getItem(k); return v !== null ? JSON.parse(v) : def; } catch { return def; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del: (k) => localStorage.removeItem(k)
};

// ==============================
// INIT DATA
// ==============================
function initData() {
  if (!ls.get('nx_init')) {
    ls.set('nx_products', SEED_PRODUCTS);
    ls.set('nx_categories', SEED_CATEGORIES);
    ls.set('nx_banners', SEED_BANNERS);
    ls.set('nx_vouchers', SEED_VOUCHERS);
    ls.set('nx_reviews', SEED_REVIEWS);
    ls.set('nx_orders', SEED_ORDERS);
    ls.set('nx_users', SEED_USERS);
    ls.set('nx_settings', SEED_STORE_SETTINGS);
    ls.set('nx_faqs', SEED_FAQS);
    ls.set('nx_cart', []);
    ls.set('nx_wishlist', []);
    ls.set('nx_init', true);
  }
}

// ==============================
// GETTERS / SETTERS
// ==============================
const getProducts = () => ls.get('nx_products', []);
const getCategories = () => ls.get('nx_categories', []);
const getBanners = () => ls.get('nx_banners', []);
const getVouchers = () => ls.get('nx_vouchers', []);
const getReviews = () => ls.get('nx_reviews', []);
const getOrders = () => ls.get('nx_orders', []);
const getUsers = () => ls.get('nx_users', []);
const getSettings = () => ls.get('nx_settings', SEED_STORE_SETTINGS);
const getCart = () => ls.get('nx_cart', []);
const getWishlist = () => ls.get('nx_wishlist', []);
const getCurrentUser = () => ls.get('nx_current_user', null);
const getFaqs = () => ls.get('nx_faqs', SEED_FAQS);

const setCart = (c) => { ls.set('nx_cart', c); updateCartUI(); };
const setWishlist = (w) => { ls.set('nx_wishlist', w); updateWishlistUI(); };

// ==============================
// TOAST
// ==============================
function toast(msg, type = 'info', dur = 3000) {
  const c = document.getElementById('toast-container');
  if (!c) return;
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${sanitize(msg)}</span>`;
  c.appendChild(el);
  setTimeout(() => { el.classList.add('removing'); setTimeout(() => el.remove(), 300); }, dur);
}

// ==============================
// SANITIZE
// ==============================
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}

// ==============================
// FORMAT CURRENCY
// ==============================
function fmtPrice(n) {
  return 'Rp ' + Number(n).toLocaleString('id-ID');
}

// ==============================
// STARS
// ==============================
function renderStars(r) {
  r = Math.round(r * 2) / 2;
  let s = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= r) s += '★';
    else if (i - 0.5 === r) s += '⯨';
    else s += '☆';
  }
  return `<span class="stars" style="color:#FFBE3D">${s}</span>`;
}

// ==============================
// CONFIRM DIALOG
// ==============================
function confirmDialog(title, msg) {
  return new Promise(resolve => {
    const overlay = document.getElementById('modal-confirm');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = msg;
    overlay.classList.remove('hidden');
    const ok = document.getElementById('confirm-ok');
    const cancel = document.getElementById('confirm-cancel');
    const close = () => { overlay.classList.add('hidden'); ok.replaceWith(ok.cloneNode(true)); cancel.replaceWith(cancel.cloneNode(true)); };
    document.getElementById('confirm-ok').addEventListener('click', () => { close(); resolve(true); });
    document.getElementById('confirm-cancel').addEventListener('click', () => { close(); resolve(false); });
  });
}

// ==============================
// MODAL
// ==============================
function openModal(id) { document.getElementById(id)?.classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id)?.classList.add('hidden'); }

// ==============================
// NAVIGATION
// ==============================
let currentPage = 'home';

function navigate(page, params = {}) {
  document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); p.classList.add('hidden'); });
  const el = document.getElementById(`page-${page}`);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('active');
  currentPage = page;
  window.scrollTo(0, 0);

  if (page === 'home') renderHome();
  if (page === 'catalog') renderCatalog(params);
  if (page === 'cart') renderCart();
  if (page === 'checkout') renderCheckout();
  if (page === 'orders') renderOrders();
  if (page === 'wishlist') renderWishlist();
  if (page === 'profile') renderProfile();
  if (page === 'admin') { checkAdmin(); renderAdmin(); }
  if (page === 'faq') renderFAQ();
  if (page === 'contact') { const s = getSettings(); const el2 = document.getElementById('contact-address-display'); if (el2) el2.textContent = s.address; }
}

function openCart() { navigate('cart'); }

// ==============================
// APPLY STORE SETTINGS
// ==============================
function applySettings() {
  const s = getSettings();
  document.querySelectorAll('[id^="store-name"], #footer-store-name, #footer-store-name-2').forEach(el => { if (el) el.textContent = s.name; });
  document.title = `${s.name} — Premium E-Commerce`;
  if (s.logo) {
    const logoLink = document.getElementById('logo-link');
    if (logoLink) logoLink.innerHTML = `<img src="${s.logo}" alt="${sanitize(s.name)}" style="height:32px"> <span class="logo-text" id="store-name-display">${sanitize(s.name)}</span>`;
  }
  const wa = document.getElementById('fab-whatsapp');
  if (wa) wa.onclick = () => window.open(`https://wa.me/${s.whatsapp}?text=Halo%20${encodeURIComponent(s.name)}!`, '_blank');
  const footerDesc = document.getElementById('footer-description');
  if (footerDesc) footerDesc.textContent = s.description;
}

// ==============================
// CATEGORY NAV & FOOTER CATS
// ==============================
function renderCategoryNav() {
  const cats = getCategories();
  const nav = document.getElementById('category-nav-scroll');
  if (!nav) return;
  nav.innerHTML = '<button class="cat-pill active" data-cat="all">Semua</button>';
  cats.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'cat-pill';
    btn.dataset.cat = c.id;
    btn.textContent = `${c.icon} ${c.name}`;
    btn.onclick = () => { navigate('catalog', { cat: c.id }); };
    nav.appendChild(btn);
  });
  nav.querySelectorAll('.cat-pill').forEach(b => {
    b.addEventListener('click', () => { nav.querySelectorAll('.cat-pill').forEach(x => x.classList.remove('active')); b.classList.add('active'); });
  });

  // Footer categories
  const fc = document.getElementById('footer-categories');
  if (fc) {
    fc.innerHTML = cats.slice(0, 6).map(c => `<span class="footer-cat-link" onclick="navigate('catalog',{cat:'${c.id}'})">${c.icon} ${sanitize(c.name)}</span>`).join('');
  }
}

// ==============================
// SKELETON CARDS
// ==============================
function skeletonCards(count = 8) {
  return Array(count).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton skeleton-img"></div>
      <div class="skeleton skeleton-text w80"></div>
      <div class="skeleton skeleton-text w60"></div>
      <div class="skeleton skeleton-price"></div>
    </div>`).join('');
}

// ==============================
// PRODUCT CARD
// ==============================
function productCardHTML(p) {
  const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  const reviews = getReviews().filter(r => r.productId === p.id);
  const avgRating = reviews.length ? (reviews.reduce((a, b) => a + b.rating, 0) / reviews.length) : p.rating;
  const wishlist = getWishlist();
  const isWished = wishlist.includes(p.id);
  const cats = getCategories();
  const cat = cats.find(c => c.id === p.category);

  const badges = [];
  if (p.tags?.includes('flash-sale')) badges.push('<span class="badge badge-flash">⚡ Flash</span>');
  if (p.tags?.includes('new')) badges.push('<span class="badge badge-new">Baru</span>');
  if (p.tags?.includes('hot')) badges.push('<span class="badge badge-hot">🔥 Hot</span>');
  if (discount > 0) badges.push(`<span class="badge badge-sale">-${discount}%</span>`);

  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-card-img-wrapper" onclick="openProductDetail('${p.id}')">
        <img class="product-card-img" src="${p.images[0]}" alt="${sanitize(p.name)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80'" />
        <div class="product-card-badges">${badges.join('')}</div>
        <div class="product-card-actions">
          <button class="card-action-btn ${isWished ? 'wishlisted' : ''}" onclick="event.stopPropagation();toggleWishlist('${p.id}')" title="Wishlist">${isWished ? '❤️' : '🤍'}</button>
          <button class="card-action-btn" onclick="event.stopPropagation();openQuickView('${p.id}')" title="Quick View">👁️</button>
        </div>
      </div>
      <div class="product-card-body" onclick="openProductDetail('${p.id}')">
        <div class="product-card-category">${cat ? cat.name : p.category}</div>
        <div class="product-card-name">${sanitize(p.name)}</div>
        <div class="product-card-rating">
          ${renderStars(avgRating)} <span class="rating-count">(${reviews.length || p.reviews})</span>
        </div>
        <div class="product-card-price">
          <span class="price-current">${fmtPrice(p.price)}</span>
          ${p.originalPrice ? `<span class="price-original">${fmtPrice(p.originalPrice)}</span><span class="price-discount">-${discount}%</span>` : ''}
        </div>
      </div>
      <div class="product-card-footer">
        <button class="btn-add-cart" onclick="event.stopPropagation();addToCart('${p.id}',1)">🛒 Keranjang</button>
        <button class="btn-buy-now" onclick="event.stopPropagation();buyNow('${p.id}')">Beli</button>
      </div>
    </div>`;
}

// ==============================
// HOME PAGE
// ==============================
function renderHome() {
  renderBanners();
  renderFlashSale();
  renderCategoriesGrid();
  renderFeaturedProducts();
  renderNewProducts();
  renderVoucherStrip();
}

// BANNERS
let bannerIdx = 0, bannerTimer = null;
function renderBanners() {
  const banners = getBanners();
  const track = document.getElementById('banner-track');
  const dots = document.getElementById('banner-dots');
  if (!track || !banners.length) return;

  track.innerHTML = banners.map(b => `
    <div class="banner-slide" onclick="navigate('${b.btnLink || 'catalog'}')">
      <div class="banner-bg" style="background-image:url('${b.image}');${b.color ? 'background:' + b.color : ''}"></div>
      <div class="banner-overlay"></div>
      <div class="banner-content">
        ${b.tag ? `<span class="banner-tag">${sanitize(b.tag)}</span>` : ''}
        <h2 class="banner-title">${sanitize(b.title)}</h2>
        <p class="banner-subtitle">${sanitize(b.subtitle)}</p>
        <span class="banner-cta">${sanitize(b.btnText || 'Belanja')} →</span>
      </div>
    </div>`).join('');

  dots.innerHTML = banners.map((_, i) => `<span class="banner-dot ${i === 0 ? 'active' : ''}" data-i="${i}"></span>`).join('');
  dots.querySelectorAll('.banner-dot').forEach(d => d.addEventListener('click', () => goBanner(+d.dataset.i)));

  document.getElementById('banner-prev').onclick = () => goBanner((bannerIdx - 1 + banners.length) % banners.length);
  document.getElementById('banner-next').onclick = () => goBanner((bannerIdx + 1) % banners.length);

  clearInterval(bannerTimer);
  bannerTimer = setInterval(() => goBanner((bannerIdx + 1) % banners.length), 4500);
}

function goBanner(i) {
  const banners = getBanners();
  bannerIdx = i;
  document.getElementById('banner-track').style.transform = `translateX(-${i * 100}%)`;
  document.querySelectorAll('.banner-dot').forEach((d, j) => d.classList.toggle('active', j === i));
}

// FLASH SALE
function renderFlashSale() {
  const products = getProducts().filter(p => p.tags?.includes('flash-sale')).slice(0, 8);
  const el = document.getElementById('flash-products');
  if (!el) return;
  el.innerHTML = skeletonCards(4);
  setTimeout(() => {
    el.innerHTML = products.length ? products.map(productCardHTML).join('') : emptyState('⚡', 'Tidak ada flash sale', 'Flash sale akan segera hadir');
    startFlashTimer();
  }, 600);
  document.getElementById('flash-see-all')?.addEventListener('click', () => navigate('catalog', { tag: 'flash-sale' }));
}

function startFlashTimer() {
  const end = new Date(); end.setHours(23, 59, 59, 0);
  function tick() {
    const now = new Date(), diff = end - now;
    if (diff <= 0) return;
    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    const fth = document.getElementById('ft-h'), ftm = document.getElementById('ft-m'), fts = document.getElementById('ft-s');
    if (fth) fth.textContent = h;
    if (ftm) ftm.textContent = m;
    if (fts) fts.textContent = s;
  }
  tick(); setInterval(tick, 1000);
}

// CATEGORIES GRID
function renderCategoriesGrid() {
  const cats = getCategories();
  const products = getProducts();
  const el = document.getElementById('categories-grid');
  if (!el) return;
  el.innerHTML = cats.map(c => {
    const count = products.filter(p => p.category === c.id).length;
    return `<div class="category-card" onclick="navigate('catalog',{cat:'${c.id}'})">
      <span class="category-icon">${c.icon}</span>
      <span class="category-name">${sanitize(c.name)}</span>
      <span class="category-count">${count} produk</span>
    </div>`;
  }).join('');
}

// FEATURED
function renderFeaturedProducts() {
  const products = getProducts().filter(p => p.tags?.includes('featured')).slice(0, 8);
  const el = document.getElementById('featured-products');
  if (!el) return;
  el.innerHTML = skeletonCards();
  setTimeout(() => { el.innerHTML = products.map(productCardHTML).join(''); }, 800);
  document.getElementById('featured-see-all')?.addEventListener('click', () => navigate('catalog', { tag: 'featured' }));
}

// NEW ARRIVALS
function renderNewProducts() {
  const products = getProducts().filter(p => p.tags?.includes('new')).slice(0, 8);
  const el = document.getElementById('new-products');
  if (!el) return;
  el.innerHTML = skeletonCards();
  setTimeout(() => { el.innerHTML = products.map(productCardHTML).join(''); }, 1000);
  document.getElementById('new-see-all')?.addEventListener('click', () => navigate('catalog', { tag: 'new' }));
}

// VOUCHER STRIP
function renderVoucherStrip() {
  const vouchers = getVouchers().filter(v => v.active);
  const el = document.getElementById('voucher-strip-list');
  if (!el) return;
  el.innerHTML = vouchers.map(v => `
    <div class="voucher-chip" onclick="copyVoucher('${v.code}')" title="Klik untuk menyalin">
      🎫 ${sanitize(v.code)} — ${sanitize(v.description)}
    </div>`).join('');
}

function copyVoucher(code) {
  navigator.clipboard?.writeText(code).then(() => toast(`Kode "${code}" disalin!`, 'success')).catch(() => toast(`Kode: ${code}`, 'info'));
}

// ==============================
// CATALOG PAGE
// ==============================
let catalogFilters = { cat: 'all', tag: null, priceMin: 0, priceMax: Infinity, rating: 0, sort: 'default', search: '' };
let catalogPage = 1;
const ITEMS_PER_PAGE = 12;

function renderCatalog(params = {}) {
  catalogFilters = { cat: params.cat || 'all', tag: params.tag || null, priceMin: 0, priceMax: Infinity, rating: 0, sort: 'default', search: params.search || '' };
  catalogPage = 1;

  if (params.search) { document.getElementById('search-input').value = params.search; }
  renderFilterSidebar();
  renderCatalogProducts();

  const title = document.getElementById('catalog-title');
  if (title) {
    if (params.cat && params.cat !== 'all') {
      const cat = getCategories().find(c => c.id === params.cat);
      title.textContent = cat ? `${cat.icon} ${cat.name}` : 'Katalog Produk';
    } else if (params.search) {
      title.textContent = `Hasil pencarian: "${params.search}"`;
    } else {
      title.textContent = 'Semua Produk';
    }
  }
}

function renderFilterSidebar() {
  const cats = getCategories();
  const fc = document.getElementById('filter-categories');
  if (fc) {
    fc.innerHTML = `<label class="filter-option"><input type="radio" name="fcat" value="all" ${catalogFilters.cat === 'all' ? 'checked' : ''}><span>Semua Kategori</span></label>` +
      cats.map(c => `<label class="filter-option"><input type="radio" name="fcat" value="${c.id}" ${catalogFilters.cat === c.id ? 'checked' : ''}><span>${c.icon} ${sanitize(c.name)}</span></label>`).join('');
    fc.querySelectorAll('input[name="fcat"]').forEach(inp => {
      inp.addEventListener('change', () => { catalogFilters.cat = inp.value; catalogPage = 1; renderCatalogProducts(); });
    });
  }

  document.getElementById('sort-select')?.addEventListener('change', (e) => { catalogFilters.sort = e.target.value; renderCatalogProducts(); });
  document.getElementById('apply-price-filter')?.addEventListener('click', () => {
    catalogFilters.priceMin = +document.getElementById('price-min').value || 0;
    catalogFilters.priceMax = +document.getElementById('price-max').value || Infinity;
    catalogPage = 1; renderCatalogProducts();
  });
  document.getElementById('reset-filter')?.addEventListener('click', () => {
    catalogFilters = { cat: 'all', tag: null, priceMin: 0, priceMax: Infinity, rating: 0, sort: 'default', search: '' };
    document.getElementById('price-min').value = '';
    document.getElementById('price-max').value = '';
    catalogPage = 1; renderCatalogProducts();
    document.querySelectorAll('input[name="fcat"]')[0]?.click();
    document.getElementById('sort-select').value = 'default';
  });
  document.querySelectorAll('.rating-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.rating-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      catalogFilters.rating = +b.dataset.rating;
      renderCatalogProducts();
    });
  });
  document.getElementById('mobile-filter-toggle')?.addEventListener('click', () => {
    document.getElementById('catalog-sidebar')?.classList.toggle('open');
  });
}

function getFilteredProducts() {
  let products = getProducts();
  const reviews = getReviews();

  if (catalogFilters.cat !== 'all') products = products.filter(p => p.category === catalogFilters.cat);
  if (catalogFilters.tag) products = products.filter(p => p.tags?.includes(catalogFilters.tag));
  if (catalogFilters.search) {
    const q = catalogFilters.search.toLowerCase();
    products = products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q));
  }
  if (catalogFilters.priceMin > 0) products = products.filter(p => p.price >= catalogFilters.priceMin);
  if (catalogFilters.priceMax < Infinity) products = products.filter(p => p.price <= catalogFilters.priceMax);
  if (catalogFilters.rating > 0) {
    products = products.filter(p => {
      const rev = reviews.filter(r => r.productId === p.id);
      const avg = rev.length ? rev.reduce((a, b) => a + b.rating, 0) / rev.length : p.rating;
      return avg >= catalogFilters.rating;
    });
  }

  if (catalogFilters.sort === 'price-low') products.sort((a, b) => a.price - b.price);
  else if (catalogFilters.sort === 'price-high') products.sort((a, b) => b.price - a.price);
  else if (catalogFilters.sort === 'rating') products.sort((a, b) => b.rating - a.rating);
  else if (catalogFilters.sort === 'newest') products.sort((a, b) => (b.id > a.id ? 1 : -1));
  else if (catalogFilters.sort === 'popular') products.sort((a, b) => b.views - a.views);

  return products;
}

function renderCatalogProducts() {
  const el = document.getElementById('catalog-products');
  if (!el) return;
  el.innerHTML = skeletonCards();
  setTimeout(() => {
    const all = getFilteredProducts();
    const total = all.length;
    const start = (catalogPage - 1) * ITEMS_PER_PAGE;
    const page = all.slice(start, start + ITEMS_PER_PAGE);

    document.getElementById('catalog-count').textContent = `${total} produk`;
    el.innerHTML = page.length ? page.map(productCardHTML).join('') : emptyState('🔍', 'Produk tidak ditemukan', 'Coba ubah filter atau kata kunci pencarian');
    renderPagination(total);
  }, 400);
}

function renderPagination(total) {
  const el = document.getElementById('pagination');
  if (!el) return;
  const pages = Math.ceil(total / ITEMS_PER_PAGE);
  if (pages <= 1) { el.innerHTML = ''; return; }
  let html = `<button class="page-btn" onclick="changePage(${catalogPage - 1})" ${catalogPage === 1 ? 'disabled' : ''}>‹</button>`;
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - catalogPage) <= 1) {
      html += `<button class="page-btn ${i === catalogPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    } else if (Math.abs(i - catalogPage) === 2) {
      html += `<span style="padding:0 4px;color:var(--text-2)">…</span>`;
    }
  }
  html += `<button class="page-btn" onclick="changePage(${catalogPage + 1})" ${catalogPage === pages ? 'disabled' : ''}>›</button>`;
  el.innerHTML = html;
}

function changePage(p) {
  catalogPage = p; renderCatalogProducts(); window.scrollTo({ top: 120, behavior: 'smooth' });
}

// ==============================
// PRODUCT DETAIL
// ==============================
let detailProduct = null, detailQty = 1;

function openProductDetail(id) {
  const products = getProducts();
  const p = products.find(x => x.id === id);
  if (!p) return;
  detailProduct = p; detailQty = 1;

  // Track views
  p.views = (p.views || 0) + 1;
  ls.set('nx_products', products);

  navigate('product');
  renderProductDetail(p);
}

function renderProductDetail(p) {
  const reviews = getReviews().filter(r => r.productId === p.id);
  const avgRating = reviews.length ? reviews.reduce((a, b) => a + b.rating, 0) / reviews.length : p.rating;
  const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  const wishlist = getWishlist();
  const isWished = wishlist.includes(p.id);

  // Breadcrumb
  const cats = getCategories();
  const cat = cats.find(c => c.id === p.category);
  document.getElementById('product-breadcrumb').innerHTML = `
    <a href="#" onclick="navigate('home')">Beranda</a><span>›</span>
    <a href="#" onclick="navigate('catalog',{cat:'${p.category}'})">${cat ? cat.name : p.category}</a><span>›</span>
    <span>${sanitize(p.name)}</span>`;

  // Gallery
  const mainImg = document.getElementById('gallery-main-img');
  mainImg.src = p.images[0]; mainImg.alt = p.name;
  mainImg.onclick = () => { document.getElementById('zoom-img').src = p.images[0]; openModal('modal-zoom'); };
  const thumbs = document.getElementById('gallery-thumbs');
  thumbs.innerHTML = p.images.map((img, i) => `<img src="${img}" class="gallery-thumb ${i === 0 ? 'active' : ''}" loading="lazy" onclick="switchGallery('${img}',this)" />`).join('');

  // Product info
  const badges = [];
  if (p.tags?.includes('flash-sale')) badges.push('<span class="badge badge-flash">⚡ Flash Sale</span>');
  if (p.tags?.includes('new')) badges.push('<span class="badge badge-new">✨ Baru</span>');
  if (p.tags?.includes('hot')) badges.push('<span class="badge badge-hot">🔥 Hot</span>');
  if (discount > 0) badges.push(`<span class="badge badge-sale">-${discount}%</span>`);
  document.getElementById('product-badges').innerHTML = badges.join('');

  document.getElementById('detail-title').textContent = p.name;
  document.getElementById('detail-rating-row').innerHTML = `${renderStars(avgRating)} <strong>${avgRating.toFixed(1)}</strong> <span style="color:var(--text-2);font-size:.85rem">(${reviews.length} ulasan)</span> <span style="color:var(--text-2);font-size:.85rem">• ${(p.views || 0).toLocaleString()} dilihat</span>`;
  document.getElementById('detail-price').textContent = fmtPrice(p.price);
  if (p.originalPrice) {
    document.getElementById('detail-price-original').textContent = fmtPrice(p.originalPrice);
    document.getElementById('detail-price-original').classList.remove('hidden');
    document.getElementById('detail-discount-badge').textContent = `-${discount}%`;
    document.getElementById('detail-discount-badge').classList.remove('hidden');
  }
  document.getElementById('detail-description').textContent = p.description;
  document.getElementById('detail-meta').innerHTML = `
    <span class="meta-key">Merek</span><span>${sanitize(p.brand || '-')}</span>
    <span class="meta-key">Kategori</span><span>${cat ? cat.name : p.category}</span>
    <span class="meta-key">Stok</span><span>${p.stock > 10 ? '✅ Tersedia' : p.stock > 0 ? `⚠️ Sisa ${p.stock}` : '❌ Habis'}</span>
    <span class="meta-key">Terjual</span><span>${(p.reviews * 2).toLocaleString()} pcs</span>`;

  // Wishlist btn
  const wbtn = document.getElementById('btn-wishlist-detail');
  wbtn.textContent = isWished ? '❤️' : '🤍';
  wbtn.classList.toggle('active', isWished);
  wbtn.onclick = () => { toggleWishlist(p.id); const w = getWishlist(); const iw = w.includes(p.id); wbtn.textContent = iw ? '❤️' : '🤍'; wbtn.classList.toggle('active', iw); };

  // Qty
  detailQty = 1; document.getElementById('qty-value').textContent = 1;
  document.getElementById('qty-minus').onclick = () => { if (detailQty > 1) { detailQty--; document.getElementById('qty-value').textContent = detailQty; } };
  document.getElementById('qty-plus').onclick = () => { if (detailQty < p.stock) { detailQty++; document.getElementById('qty-value').textContent = detailQty; } };
  document.getElementById('btn-add-cart-detail').onclick = () => { addToCart(p.id, detailQty); toast(`${p.name} ditambahkan ke keranjang!`, 'success'); };

  // Tab description
  document.getElementById('tab-description-text').textContent = p.description + '\n\nSpesifikasi lengkap produk tersedia di tab deskripsi. Untuk pertanyaan lebih lanjut, silakan hubungi kami melalui chat.';

  // Reviews tab
  document.getElementById('review-count').textContent = reviews.length;
  renderReviews(p.id);

  // Related products
  const related = getProducts().filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  document.getElementById('related-products').innerHTML = related.length ? related.map(productCardHTML).join('') : '';

  // Tabs
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(x => x.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(x => { x.classList.remove('active'); x.classList.add('hidden'); });
      b.classList.add('active');
      const tab = document.getElementById('tab-' + b.dataset.tab);
      if (tab) { tab.classList.remove('hidden'); tab.classList.add('active'); }
    });
  });

  // Star rating input
  let selectedRating = 0;
  document.querySelectorAll('.star-option').forEach(s => {
    s.addEventListener('mouseover', () => {
      document.querySelectorAll('.star-option').forEach((x, i) => x.classList.toggle('hover', i < +s.dataset.val));
    });
    s.addEventListener('mouseout', () => {
      document.querySelectorAll('.star-option').forEach((x, i) => x.classList.toggle('hover', false));
      document.querySelectorAll('.star-option').forEach((x, i) => x.classList.toggle('active', i < selectedRating));
    });
    s.addEventListener('click', () => {
      selectedRating = +s.dataset.val;
      document.querySelectorAll('.star-option').forEach((x, i) => x.classList.toggle('active', i < selectedRating));
    });
  });

  document.getElementById('btn-submit-review').onclick = () => {
    const user = getCurrentUser();
    if (!user) { toast('Silakan login untuk memberikan ulasan', 'warning'); openModal('modal-login'); return; }
    if (!selectedRating) { toast('Pilih rating bintang terlebih dahulu', 'warning'); return; }
    const text = document.getElementById('review-text').value.trim();
    if (!text) { toast('Tulis komentar ulasan Anda', 'warning'); return; }
    const reviews = getReviews();
    if (reviews.some(r => r.productId === p.id && r.userId === user.email)) { toast('Anda sudah memberikan ulasan untuk produk ini', 'warning'); return; }
    reviews.unshift({ id: 'r' + Date.now(), productId: p.id, userId: user.email, userName: user.name, rating: selectedRating, comment: sanitize(text), date: new Date().toISOString().split('T')[0] });
    ls.set('nx_reviews', reviews);
    document.getElementById('review-text').value = '';
    selectedRating = 0;
    document.querySelectorAll('.star-option').forEach(x => x.classList.remove('active'));
    renderReviews(p.id);
    toast('Ulasan berhasil dikirim! Terima kasih', 'success');
  };
}

function switchGallery(src, el) {
  document.getElementById('gallery-main-img').src = src;
  document.getElementById('gallery-main-img').onclick = () => { document.getElementById('zoom-img').src = src; openModal('modal-zoom'); };
  document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function renderReviews(productId) {
  const reviews = getReviews().filter(r => r.productId === productId);
  const avg = reviews.length ? reviews.reduce((a, b) => a + b.rating, 0) / reviews.length : 0;
  document.getElementById('review-count').textContent = reviews.length;

  // Summary
  const summary = document.getElementById('review-summary');
  if (summary) {
    const bars = [5,4,3,2,1].map(s => {
      const cnt = reviews.filter(r => r.rating === s).length;
      const pct = reviews.length ? (cnt / reviews.length * 100).toFixed(0) : 0;
      return `<div class="star-bar"><span>${s}★</span><div class="star-bar-fill"><div class="star-bar-inner" style="width:${pct}%"></div></div><span>${cnt}</span></div>`;
    }).join('');
    summary.innerHTML = `
      <div style="text-align:center"><div class="review-avg-score">${avg.toFixed(1)}</div>${renderStars(avg)}<div style="font-size:.8rem;color:var(--text-2)">${reviews.length} ulasan</div></div>
      <div class="review-avg-detail">${bars}</div>`;
  }

  const list = document.getElementById('review-list');
  if (list) {
    list.innerHTML = reviews.length ? reviews.map(r => `
      <div class="review-item">
        <div class="review-item-header">
          <div class="reviewer-avatar">👤</div>
          <div><div class="reviewer-name">${sanitize(r.userName)}</div><div class="review-date">${r.date}</div></div>
          <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        </div>
        <div class="review-text">${sanitize(r.comment)}</div>
      </div>`).join('') : '<p style="color:var(--text-2);padding:20px 0">Belum ada ulasan. Jadilah yang pertama!</p>';
  }
}

function shareProduct(platform) {
  if (!detailProduct) return;
  const url = window.location.href;
  if (platform === 'wa') window.open(`https://wa.me/?text=${encodeURIComponent(detailProduct.name + ' - ' + url)}`);
  else { navigator.clipboard?.writeText(url); toast('Link disalin!', 'success'); }
}

// ==============================
// QUICK VIEW
// ==============================
let qvProduct = null, qvQty = 1;
function openQuickView(id) {
  const p = getProducts().find(x => x.id === id);
  if (!p) return;
  qvProduct = p; qvQty = 1;
  document.getElementById('qv-img').src = p.images[0];
  document.getElementById('qv-title').textContent = p.name;
  const reviews = getReviews().filter(r => r.productId === p.id);
  const avg = reviews.length ? reviews.reduce((a, b) => a + b.rating, 0) / reviews.length : p.rating;
  document.getElementById('qv-rating').innerHTML = `${renderStars(avg)} <span style="font-size:.8rem;color:var(--text-2)">(${reviews.length || p.reviews})</span>`;
  document.getElementById('qv-price').textContent = fmtPrice(p.price);
  if (p.originalPrice) { document.getElementById('qv-price-original').textContent = fmtPrice(p.originalPrice); document.getElementById('qv-price-original').classList.remove('hidden'); }
  document.getElementById('qv-description').textContent = p.description;
  document.getElementById('qv-qty').textContent = 1;
  document.getElementById('qv-qty-minus').onclick = () => { if (qvQty > 1) { qvQty--; document.getElementById('qv-qty').textContent = qvQty; } };
  document.getElementById('qv-qty-plus').onclick = () => { if (qvQty < p.stock) { qvQty++; document.getElementById('qv-qty').textContent = qvQty; } };
  document.getElementById('qv-add-cart').onclick = () => { addToCart(p.id, qvQty); closeModal('modal-quickview'); toast(`${p.name} ditambahkan!`, 'success'); };
  document.getElementById('qv-view-detail').onclick = () => { closeModal('modal-quickview'); openProductDetail(p.id); };
  openModal('modal-quickview');
}

// ==============================
// CART
// ==============================
function addToCart(productId, qty = 1) {
  const products = getProducts();
  const p = products.find(x => x.id === productId);
  if (!p) return;
  const cart = getCart();
  const existing = cart.find(x => x.productId === productId);
  if (existing) { existing.qty = Math.min(existing.qty + qty, p.stock); }
  else { cart.push({ productId, qty, price: p.price, name: p.name, image: p.images[0], category: p.category }); }
  setCart(cart);
  toast(`${p.name} ditambahkan ke keranjang!`, 'success');
}

function buyNow(productId) {
  addToCart(productId, 1);
  navigate('checkout');
}

function removeFromCart(productId) {
  setCart(getCart().filter(x => x.productId !== productId));
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(x => x.productId === productId);
  if (item) { item.qty = Math.max(1, qty); setCart(cart); }
}

function renderCart() {
  const cart = getCart();
  const products = getProducts();
  const el = document.getElementById('cart-items');
  const sumEl = document.getElementById('cart-summary');
  if (!el) return;

  if (!cart.length) {
    el.innerHTML = emptyState('🛒', 'Keranjang Kosong', 'Yuk mulai belanja produk favoritmu!', 'catalog', 'Mulai Belanja');
    if (sumEl) sumEl.innerHTML = '';
    return;
  }

  el.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.productId);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${sanitize(item.name)}" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&q=60'" />
        <div class="cart-item-info">
          <div class="cart-item-name" onclick="openProductDetail('${item.productId}')" style="cursor:pointer">${sanitize(item.name)}</div>
          <div class="cart-item-category">${sanitize(item.category)}</div>
          <div class="cart-item-price">${fmtPrice(item.price)}</div>
          <div class="cart-item-actions">
            <div class="qty-control">
              <button class="qty-btn" onclick="updateCartQty('${item.productId}',${item.qty - 1});renderCart()">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="updateCartQty('${item.productId}',${item.qty + 1});renderCart()">+</button>
            </div>
            <strong>${fmtPrice(item.price * item.qty)}</strong>
            <button class="cart-item-remove" onclick="removeFromCart('${item.productId}');renderCart()">🗑️ Hapus</button>
          </div>
        </div>
      </div>`;
  }).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 100000 ? 0 : 9000;
  const total = subtotal + shipping;

  if (sumEl) {
    sumEl.innerHTML = `
      <div class="cart-summary-card">
        <div class="cart-summary-title">Ringkasan Belanja</div>
        <div class="summary-row"><span>Subtotal (${cart.reduce((s, i) => s + i.qty, 0)} item)</span><span>${fmtPrice(subtotal)}</span></div>
        <div class="summary-row"><span>Ongkir</span><span>${shipping === 0 ? '<span style="color:var(--success)">Gratis</span>' : fmtPrice(shipping)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${fmtPrice(total)}</span></div>
        ${subtotal < 100000 ? `<p style="font-size:.75rem;color:var(--text-2);margin-top:8px">Tambah belanja ${fmtPrice(100000 - subtotal)} lagi untuk gratis ongkir!</p>` : ''}
        <button class="btn-primary btn-full" style="margin-top:16px" onclick="navigate('checkout')">Lanjutkan ke Checkout →</button>
        <button class="btn-secondary btn-full" style="margin-top:8px" onclick="navigate('catalog')">Lanjutkan Belanja</button>
      </div>`;
  }
}

function updateCartUI() {
  const cart = getCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cart-count');
  const bottomBadge = document.getElementById('bottom-cart-count');
  if (badge) { badge.textContent = count; badge.classList.toggle('hidden', count === 0); }
  if (bottomBadge) { bottomBadge.textContent = count; bottomBadge.classList.toggle('hidden', count === 0); }
}

// ==============================
// WISHLIST
// ==============================
function toggleWishlist(productId) {
  const wishlist = getWishlist();
  const idx = wishlist.indexOf(productId);
  if (idx >= 0) { wishlist.splice(idx, 1); toast('Dihapus dari wishlist', 'info'); }
  else { wishlist.push(productId); toast('Ditambahkan ke wishlist ❤️', 'success'); }
  setWishlist(wishlist);

  // Update all matching cards
  document.querySelectorAll(`.product-card[data-id="${productId}"] .card-action-btn`).forEach(btn => {
    if (btn.title === 'Wishlist') { const iw = wishlist.includes(productId); btn.textContent = iw ? '❤️' : '🤍'; btn.classList.toggle('wishlisted', iw); }
  });
}

function updateWishlistUI() {
  const wishlist = getWishlist();
  const badge = document.getElementById('wishlist-count');
  if (badge) { badge.textContent = wishlist.length; badge.classList.toggle('hidden', wishlist.length === 0); }
}

function renderWishlist() {
  const wishlist = getWishlist();
  const products = getProducts();
  const el = document.getElementById('wishlist-products');
  if (!el) return;
  const wishedProducts = wishlist.map(id => products.find(p => p.id === id)).filter(Boolean);
  el.innerHTML = wishedProducts.length ? wishedProducts.map(productCardHTML).join('') : emptyState('🤍', 'Wishlist Kosong', 'Tambahkan produk favorit ke wishlist');
}

// ==============================
// CHECKOUT
// ==============================
let appliedVoucher = null;

function renderCheckout() {
  const cart = getCart();
  const user = getCurrentUser();

  if (!cart.length) { navigate('cart'); return; }

  if (user) {
    const nameEl = document.getElementById('co-name'); if (nameEl) nameEl.value = user.name || '';
    const phoneEl = document.getElementById('co-phone'); if (phoneEl) phoneEl.value = user.phone || '';
    const addrEl = document.getElementById('co-address'); if (addrEl) addrEl.value = user.address || '';
  }

  appliedVoucher = null;
  document.getElementById('voucher-result')?.classList.add('hidden');
  document.getElementById('voucher-code-input').value = '';

  renderCheckoutSummary();

  document.getElementById('btn-apply-voucher').onclick = applyVoucher;
  document.getElementById('btn-place-order').onclick = placeOrder;
  document.querySelectorAll('input[name="shipping"]').forEach(r => r.addEventListener('change', renderCheckoutSummary));
}

function renderCheckoutSummary() {
  const cart = getCart();
  const products = getProducts();
  const listEl = document.getElementById('checkout-items-list');
  const totalsEl = document.getElementById('checkout-totals');
  if (!listEl || !totalsEl) return;

  listEl.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <img src="${item.image}" alt="${sanitize(item.name)}" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&q=60'" />
      <div class="checkout-item-info">
        <div class="checkout-item-name">${sanitize(item.name)}</div>
        <div style="font-size:.75rem;color:var(--text-2)">x${item.qty}</div>
        <div class="checkout-item-price">${fmtPrice(item.price * item.qty)}</div>
      </div>
    </div>`).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shippingType = document.querySelector('input[name="shipping"]:checked')?.value || 'regular';
  let shippingCost = shippingType === 'free' ? 0 : shippingType === 'express' ? 19000 : 9000;
  if (subtotal >= 100000) shippingCost = 0;

  let discount = 0;
  let discountLabel = '';
  if (appliedVoucher) {
    if (appliedVoucher.type === 'percent') { discount = Math.round(subtotal * appliedVoucher.value / 100); discountLabel = `Voucher ${appliedVoucher.value}%`; }
    else if (appliedVoucher.type === 'nominal') { discount = appliedVoucher.value; discountLabel = 'Voucher Potongan'; }
    else if (appliedVoucher.type === 'freeship') { shippingCost = 0; discountLabel = 'Gratis Ongkir'; }
  }

  const total = subtotal - discount + shippingCost;

  totalsEl.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>${fmtPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Ongkos Kirim</span><span>${shippingCost === 0 ? '<span style="color:var(--success)">Gratis</span>' : fmtPrice(shippingCost)}</span></div>
    ${discount > 0 ? `<div class="summary-row discount"><span>${discountLabel}</span><span>-${fmtPrice(discount)}</span></div>` : ''}
    <div class="summary-row total"><span>Total Pembayaran</span><span style="color:var(--primary)">${fmtPrice(total)}</span></div>`;
}

function applyVoucher() {
  const code = document.getElementById('voucher-code-input').value.trim().toUpperCase();
  const resultEl = document.getElementById('voucher-result');
  if (!code) { toast('Masukkan kode voucher', 'warning'); return; }
  const vouchers = getVouchers();
  const v = vouchers.find(x => x.code === code && x.active);
  if (!v) { resultEl.className = 'voucher-result error'; resultEl.textContent = '❌ Kode voucher tidak valid atau sudah tidak berlaku'; resultEl.classList.remove('hidden'); return; }
  const cart = getCart();
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (subtotal < v.minPurchase) { resultEl.className = 'voucher-result error'; resultEl.textContent = `❌ Min. pembelian ${fmtPrice(v.minPurchase)} untuk voucher ini`; resultEl.classList.remove('hidden'); return; }
  if (v.expiry && new Date(v.expiry) < new Date()) { resultEl.className = 'voucher-result error'; resultEl.textContent = '❌ Voucher sudah kadaluarsa'; resultEl.classList.remove('hidden'); return; }
  appliedVoucher = v;
  resultEl.className = 'voucher-result success'; resultEl.textContent = `✅ Voucher "${code}" berhasil digunakan! ${v.description}`;
  resultEl.classList.remove('hidden');
  renderCheckoutSummary();
  toast(`Voucher "${code}" berhasil digunakan!`, 'success');
}

function placeOrder() {
  const name = document.getElementById('co-name').value.trim();
  const phone = document.getElementById('co-phone').value.trim();
  const address = document.getElementById('co-address').value.trim();
  const city = document.getElementById('co-city').value.trim();
  const zip = document.getElementById('co-zip').value.trim();
  if (!name || !phone || !address || !city || !zip) { toast('Lengkapi semua data pengiriman', 'warning'); return; }

  const user = getCurrentUser();
  const cart = getCart();
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shippingType = document.querySelector('input[name="shipping"]:checked')?.value || 'regular';
  let shippingCost = shippingType === 'free' ? 0 : shippingType === 'express' ? 19000 : 9000;
  if (subtotal >= 100000) shippingCost = 0;
  let discount = 0;
  if (appliedVoucher) { if (appliedVoucher.type === 'percent') discount = Math.round(subtotal * appliedVoucher.value / 100); else if (appliedVoucher.type === 'nominal') discount = appliedVoucher.value; else if (appliedVoucher.type === 'freeship') shippingCost = 0; }
  const total = subtotal - discount + shippingCost;

  const orderId = 'ORD-' + Date.now();
  const order = {
    id: orderId, userId: user?.email || 'guest',
    items: cart.map(i => ({ ...i })),
    total, shipping: shippingCost, discount,
    paymentMethod: document.querySelector('input[name="payment"]:checked')?.value || 'transfer',
    status: 'pending',
    date: new Date().toISOString().split('T')[0],
    address: { name, phone, address, city, zip }
  };

  const orders = getOrders();
  orders.unshift(order);
  ls.set('nx_orders', orders);
  setCart([]);
  appliedVoucher = null;

  document.getElementById('success-order-id').textContent = orderId;
  navigate('order-success');
}

// ==============================
// ORDERS
// ==============================
function renderOrders() {
  const user = getCurrentUser();
  const orders = getOrders().filter(o => !user || o.userId === user.email || user.role === 'admin');
  const el = document.getElementById('orders-list');
  if (!el) return;
  el.innerHTML = orders.length ? orders.map(orderCardHTML).join('') : emptyState('📦', 'Belum Ada Pesanan', 'Yuk mulai belanja dan buat pesanan pertamamu!', 'catalog', 'Mulai Belanja');
}

function orderCardHTML(order) {
  const statusLabels = { pending: 'Menunggu Pembayaran', processing: 'Diproses', shipped: 'Dikirim', delivered: 'Terkirim', cancelled: 'Dibatalkan' };
  return `
    <div class="order-card">
      <div class="order-card-header">
        <div>
          <div class="order-id">ID: ${sanitize(order.id)}</div>
          <div class="order-date">${order.date}</div>
        </div>
        <span class="order-status status-${order.status}">${statusLabels[order.status] || order.status}</span>
      </div>
      <div class="order-items">${order.items.slice(0, 4).map(i => `<img class="order-item-thumb" src="${i.image}" alt="${sanitize(i.name)}" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=60&q=60'" title="${sanitize(i.name)}" />`).join('')}${order.items.length > 4 ? `<div style="width:52px;height:52px;background:var(--bg);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:.8rem;color:var(--text-2)">+${order.items.length - 4}</div>` : ''}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <div class="order-total">${fmtPrice(order.total)}</div>
        <div style="display:flex;gap:8px">
          ${order.status === 'pending' ? `<button class="btn-secondary" style="padding:6px 12px;font-size:.8rem" onclick="cancelOrder('${order.id}')">Batalkan</button>` : ''}
          ${order.status === 'delivered' ? `<button class="btn-secondary" style="padding:6px 12px;font-size:.8rem" onclick="reorder('${order.id}')">Beli Lagi</button>` : ''}
        </div>
      </div>
    </div>`;
}

function cancelOrder(id) {
  confirmDialog('Batalkan Pesanan', 'Apakah Anda yakin ingin membatalkan pesanan ini?').then(yes => {
    if (yes) {
      const orders = getOrders();
      const o = orders.find(x => x.id === id);
      if (o) { o.status = 'cancelled'; ls.set('nx_orders', orders); renderOrders(); toast('Pesanan dibatalkan', 'info'); }
    }
  });
}

function reorder(id) {
  const order = getOrders().find(x => x.id === id);
  if (!order) return;
  order.items.forEach(i => addToCart(i.productId, i.qty));
  navigate('cart');
}

// ==============================
// PROFILE
// ==============================
function renderProfile() {
  const user = getCurrentUser();
  if (!user) { navigate('home'); openModal('modal-login'); return; }

  document.getElementById('profile-name-display').textContent = user.name;
  document.getElementById('profile-email-display').textContent = user.email;
  document.getElementById('profile-role-badge').textContent = user.role === 'admin' ? '👑 Admin' : '🛍️ Member';

  const avatarImg = document.getElementById('profile-avatar-img');
  if (avatarImg) { avatarImg.src = user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`; }

  document.getElementById('edit-name').value = user.name || '';
  document.getElementById('edit-email').value = user.email || '';
  document.getElementById('edit-phone').value = user.phone || '';
  document.getElementById('edit-dob').value = user.dob || '';
  document.getElementById('edit-address').value = user.address || '';

  document.getElementById('btn-save-profile').onclick = saveProfile;

  document.querySelectorAll('.profile-nav-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.profile-nav-btn').forEach(x => x.classList.remove('active'));
      document.querySelectorAll('.profile-tab').forEach(x => { x.classList.remove('active'); x.classList.add('hidden'); });
      b.classList.add('active');
      const tab = document.getElementById(`profile-tab-${b.dataset.profileTab}`);
      if (tab) { tab.classList.remove('hidden'); tab.classList.add('active'); }
      if (b.dataset.profileTab === 'orders') renderProfileOrders();
      if (b.dataset.profileTab === 'wishlist') renderProfileWishlist();
    });
  });

  // Avatar upload
  document.getElementById('profile-avatar-edit').onclick = () => document.getElementById('profile-avatar-file').click();
  document.getElementById('profile-avatar-file').onchange = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const users = getUsers();
      const u = users.find(x => x.email === user.email);
      if (u) { u.avatar = ev.target.result; ls.set('nx_users', users); ls.set('nx_current_user', u); avatarImg.src = ev.target.result; document.getElementById('nav-avatar-img').src = ev.target.result; toast('Foto profil diperbarui!', 'success'); }
    };
    reader.readAsDataURL(file);
  };

  document.getElementById('btn-change-password').onclick = changePassword;
}

function saveProfile() {
  const name = document.getElementById('edit-name').value.trim();
  if (!name) { toast('Nama tidak boleh kosong', 'warning'); return; }
  const user = getCurrentUser();
  const users = getUsers();
  const u = users.find(x => x.email === user.email);
  if (u) {
    u.name = sanitize(name); u.phone = sanitize(document.getElementById('edit-phone').value); u.dob = document.getElementById('edit-dob').value; u.address = sanitize(document.getElementById('edit-address').value);
    ls.set('nx_users', users); ls.set('nx_current_user', u);
    document.getElementById('profile-name-display').textContent = u.name;
    document.getElementById('nav-username-display').textContent = u.name.split(' ')[0];
    toast('Profil berhasil diperbarui!', 'success');
  }
}

function changePassword() {
  const np = document.getElementById('new-password').value;
  const cp = document.getElementById('confirm-password').value;
  if (!np || np.length < 6) { toast('Password min. 6 karakter', 'warning'); return; }
  if (np !== cp) { toast('Konfirmasi password tidak cocok', 'error'); return; }
  const user = getCurrentUser();
  const users = getUsers();
  const u = users.find(x => x.email === user.email);
  if (u) { u.password = np; ls.set('nx_users', users); document.getElementById('new-password').value = ''; document.getElementById('confirm-password').value = ''; toast('Password berhasil diubah!', 'success'); }
}

function renderProfileOrders() {
  const user = getCurrentUser();
  const orders = getOrders().filter(o => o.userId === user.email);
  const el = document.getElementById('profile-orders-list');
  if (el) el.innerHTML = orders.length ? orders.map(orderCardHTML).join('') : emptyState('📦', 'Belum ada pesanan', 'Mulai belanja sekarang');
}

function renderProfileWishlist() {
  const wishlist = getWishlist();
  const products = getProducts().filter(p => wishlist.includes(p.id));
  const el = document.getElementById('profile-wishlist-grid');
  if (el) el.innerHTML = products.length ? products.map(productCardHTML).join('') : emptyState('🤍', 'Wishlist kosong', 'Tambahkan produk favoritmu');
}

// ==============================
// AUTH
// ==============================
function initAuth() {
  document.getElementById('btn-login-nav').onclick = () => openModal('modal-login');
  document.getElementById('btn-register-nav').onclick = () => openModal('modal-register');
  document.getElementById('btn-do-login').onclick = doLogin;
  document.getElementById('btn-do-register').onclick = doRegister;
  document.getElementById('switch-to-register').onclick = (e) => { e.preventDefault(); closeModal('modal-login'); openModal('modal-register'); };
  document.getElementById('switch-to-login').onclick = (e) => { e.preventDefault(); closeModal('modal-register'); openModal('modal-login'); };
  document.getElementById('dd-logout').onclick = doLogout;
  document.getElementById('dd-profile').onclick = () => navigate('profile');
  document.getElementById('dd-orders').onclick = () => navigate('orders');
  document.getElementById('dd-wishlist').onclick = () => navigate('wishlist');
  document.getElementById('dd-admin')?.addEventListener('click', () => navigate('admin'));
  document.getElementById('bottom-profile-btn').onclick = () => { const u = getCurrentUser(); if (u) navigate('profile'); else openModal('modal-login'); };

  document.querySelectorAll('.modal-close, [data-modal]').forEach(el => {
    el.addEventListener('click', () => { const mid = el.dataset.modal; if (mid) closeModal(mid); });
  });
  document.querySelectorAll('.modal-overlay').forEach(el => {
    el.addEventListener('click', (e) => { if (e.target === el) closeModal(el.id); });
  });

  updateAuthUI();
}

function doLogin() {
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const pass = document.getElementById('login-password').value;
  const errEl = document.getElementById('login-error');
  errEl.classList.add('hidden');

  if (!email || !pass) { errEl.textContent = 'Email dan password harus diisi'; errEl.classList.remove('hidden'); return; }
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) { errEl.textContent = 'Email atau password salah'; errEl.classList.remove('hidden'); return; }

  ls.set('nx_current_user', user);
  closeModal('modal-login');
  updateAuthUI();
  toast(`Selamat datang, ${user.name}! 👋`, 'success');
  document.getElementById('login-email').value = ''; document.getElementById('login-password').value = '';
}

function doRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const pass = document.getElementById('reg-password').value;
  const confirm = document.getElementById('reg-confirm').value;
  const errEl = document.getElementById('reg-error');
  errEl.classList.add('hidden');

  if (!name || !email || !pass || !confirm) { errEl.textContent = 'Semua field harus diisi'; errEl.classList.remove('hidden'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errEl.textContent = 'Format email tidak valid'; errEl.classList.remove('hidden'); return; }
  if (pass.length < 6) { errEl.textContent = 'Password minimal 6 karakter'; errEl.classList.remove('hidden'); return; }
  if (pass !== confirm) { errEl.textContent = 'Konfirmasi password tidak cocok'; errEl.classList.remove('hidden'); return; }
  const users = getUsers();
  if (users.find(u => u.email === email)) { errEl.textContent = 'Email sudah terdaftar'; errEl.classList.remove('hidden'); return; }

  const newUser = { id: 'u' + Date.now(), email, password: pass, name: sanitize(name), role: 'user', phone: '', avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`, address: '', dob: '', joinDate: new Date().toISOString().split('T')[0] };
  users.push(newUser);
  ls.set('nx_users', users);
  ls.set('nx_current_user', newUser);
  closeModal('modal-register');
  updateAuthUI();
  toast(`Selamat datang di NexShop, ${newUser.name}! 🎉`, 'success');
}

function doLogout() {
  ls.del('nx_current_user');
  updateAuthUI();
  navigate('home');
  toast('Anda telah keluar dari akun', 'info');
}

function updateAuthUI() {
  const user = getCurrentUser();
  const loggedIn = document.getElementById('nav-user-loggedin');
  const notLoggedIn = document.getElementById('nav-user-area');
  if (user) {
    notLoggedIn.classList.add('hidden'); loggedIn.classList.remove('hidden');
    const avatarImg = document.getElementById('nav-avatar-img');
    if (avatarImg) avatarImg.src = user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`;
    const nameEl = document.getElementById('nav-username-display');
    if (nameEl) nameEl.textContent = user.name.split(' ')[0];
    const adminEl = document.getElementById('dd-admin');
    if (adminEl) adminEl.classList.toggle('hidden', user.role !== 'admin');
  } else {
    notLoggedIn.classList.remove('hidden'); loggedIn.classList.add('hidden');
  }
}

function checkAdmin() {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') { navigate('home'); toast('Akses admin diperlukan', 'error'); }
}

// ==============================
// ADMIN
// ==============================
function renderAdmin() {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') return;

  document.querySelectorAll('.admin-tab-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab-btn').forEach(x => x.classList.remove('active'));
      document.querySelectorAll('.admin-tab-content').forEach(x => { x.classList.remove('active'); x.classList.add('hidden'); });
      b.classList.add('active');
      const tab = document.getElementById('admin-tab-' + b.dataset.adminTab);
      if (tab) { tab.classList.remove('hidden'); tab.classList.add('active'); }
      if (b.dataset.adminTab === 'dashboard') renderAdminDashboard();
      if (b.dataset.adminTab === 'products') renderAdminProducts();
      if (b.dataset.adminTab === 'orders') renderAdminOrders();
      if (b.dataset.adminTab === 'banners') renderAdminBanners();
      if (b.dataset.adminTab === 'vouchers') renderAdminVouchers();
      if (b.dataset.adminTab === 'settings') renderAdminSettings();
      if (b.dataset.adminTab === 'importexport') initImportExport();
    });
  });

  renderAdminDashboard();
}

function renderAdminDashboard() {
  const orders = getOrders();
  const products = getProducts();
  const revenue = orders.filter(o => o.status === 'delivered').reduce((s, o) => s + o.total, 0);
  const visitors = Math.floor(Math.random() * 5000) + 8000;

  document.getElementById('stat-revenue').textContent = fmtPrice(revenue);
  document.getElementById('stat-orders').textContent = orders.length;
  document.getElementById('stat-users').textContent = (visitors).toLocaleString();
  document.getElementById('stat-products').textContent = products.length;

  // Sales chart
  const salesCtx = document.getElementById('sales-chart')?.getContext('2d');
  if (salesCtx) {
    if (window._salesChart) window._salesChart.destroy();
    const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
    const data = days.map(() => Math.floor(Math.random() * 5000000) + 1000000);
    window._salesChart = new Chart(salesCtx, {
      type: 'line',
      data: { labels: days, datasets: [{ label: 'Penjualan (Rp)', data, fill: true, backgroundColor: 'rgba(108,99,255,.1)', borderColor: '#6C63FF', tension: 0.4, pointBackgroundColor: '#6C63FF' }] },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => 'Rp ' + (v/1000) + 'K' } } } }
    });
  }

  // Category chart
  const catCtx = document.getElementById('category-chart')?.getContext('2d');
  if (catCtx) {
    if (window._catChart) window._catChart.destroy();
    const cats = getCategories();
    const catSales = cats.map(c => products.filter(p => p.category === c.id).reduce((s, p) => s + p.reviews, 0));
    window._catChart = new Chart(catCtx, {
      type: 'doughnut',
      data: { labels: cats.map(c => c.name), datasets: [{ data: catSales, backgroundColor: ['#6C63FF','#FF6584','#FF8FAB','#2DD36F','#FFBE3D','#3DC2FF','#EB445A','#A855F7'] }] },
      options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
    });
  }

  // Top lists
  const byViews = [...products].sort((a, b) => b.views - a.views).slice(0, 5);
  const byWish = [...products].sort((a, b) => b.wishlisted - a.wishlisted).slice(0, 5);

  // Best sellers from orders
  const salesMap = {};
  orders.forEach(o => o.items.forEach(i => { salesMap[i.productId] = (salesMap[i.productId] || 0) + i.qty; }));
  const bySales = products.filter(p => salesMap[p.id]).sort((a, b) => (salesMap[b.id] || 0) - (salesMap[a.id] || 0)).slice(0, 5);

  const renderRankList = (items, metaFn) => items.map((p, i) => `
    <div class="admin-rank-item">
      <div class="rank-num">${i + 1}</div>
      <img class="rank-img" src="${p.images[0]}" alt="${sanitize(p.name)}" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&q=60'" />
      <div class="rank-info"><div class="rank-name">${sanitize(p.name)}</div><div class="rank-meta">${metaFn(p)}</div></div>
    </div>`).join('');

  document.getElementById('admin-bestsellers').innerHTML = bySales.length ? renderRankList(bySales, p => `${salesMap[p.id] || 0} terjual`) : '<p style="color:var(--text-2);font-size:.8rem;padding:8px">Belum ada data</p>';
  document.getElementById('admin-most-viewed').innerHTML = renderRankList(byViews, p => `${(p.views || 0).toLocaleString()} views`);
  document.getElementById('admin-most-wishlisted').innerHTML = renderRankList(byWish, p => `${(p.wishlisted || 0).toLocaleString()} wishlist`);
}

function renderAdminProducts() {
  const products = getProducts();
  const searchInput = document.getElementById('admin-search-product');
  const query = searchInput ? searchInput.value.toLowerCase() : '';
  const filtered = query ? products.filter(p => p.name.toLowerCase().includes(query)) : products;

  const tbody = document.getElementById('admin-products-tbody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td><img src="${p.images[0]}" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&q=60'" /></td>
      <td><strong>${sanitize(p.name)}</strong><br><small>${sanitize(p.brand || '')}</small></td>
      <td>${sanitize(p.category)}</td>
      <td>${fmtPrice(p.price)}</td>
      <td><span style="color:${p.stock < 10 ? 'var(--danger)' : 'var(--success)'}">${p.stock}</span></td>
      <td>${p.rating}★</td>
      <td>
        <button class="btn-secondary" style="padding:5px 10px;font-size:.75rem;margin-right:4px" onclick="adminEditProduct('${p.id}')">✏️ Edit</button>
        <button class="btn-danger" style="padding:5px 10px;font-size:.75rem" onclick="adminDeleteProduct('${p.id}')">🗑️</button>
      </td>
    </tr>`).join('');

  document.getElementById('btn-add-product').onclick = () => openProductForm();
  if (searchInput) { searchInput.oninput = debounce(() => renderAdminProducts(), 300); }
}

function openProductForm(productId = null) {
  const cats = getCategories();
  document.getElementById('pf-category').innerHTML = cats.map(c => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join('');
  document.getElementById('product-form-title').textContent = productId ? 'Edit Produk' : 'Tambah Produk';

  if (productId) {
    const p = getProducts().find(x => x.id === productId);
    if (p) {
      document.getElementById('pf-id').value = p.id;
      document.getElementById('pf-name').value = p.name;
      document.getElementById('pf-category').value = p.category;
      document.getElementById('pf-price').value = p.price;
      document.getElementById('pf-original-price').value = p.originalPrice || '';
      document.getElementById('pf-stock').value = p.stock;
      document.getElementById('pf-brand').value = p.brand || '';
      document.getElementById('pf-description').value = p.description;
      document.getElementById('pf-image').value = p.images[0];
      document.getElementById('pf-gallery').value = p.images.slice(1).join(', ');
      document.getElementById('pf-tags').value = (p.tags || []).join(', ');
    }
  } else {
    ['pf-id','pf-name','pf-price','pf-original-price','pf-stock','pf-brand','pf-description','pf-image','pf-gallery','pf-tags'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  }

  document.getElementById('btn-save-product').onclick = saveProduct;
  openModal('modal-product-form');
}

function saveProduct() {
  const name = document.getElementById('pf-name').value.trim();
  const cat = document.getElementById('pf-category').value;
  const price = +document.getElementById('pf-price').value;
  const stock = +document.getElementById('pf-stock').value;
  const desc = document.getElementById('pf-description').value.trim();
  const img = document.getElementById('pf-image').value.trim();
  if (!name || !price || !stock || !desc || !img) { toast('Lengkapi semua field yang wajib diisi', 'warning'); return; }

  const products = getProducts();
  const existingId = document.getElementById('pf-id').value;
  const galleryStr = document.getElementById('pf-gallery').value;
  const gallery = galleryStr ? galleryStr.split(',').map(s => s.trim()).filter(Boolean) : [];
  const tagsStr = document.getElementById('pf-tags').value;
  const tags = tagsStr ? tagsStr.split(',').map(s => s.trim()).filter(Boolean) : [];
  const oprice = +document.getElementById('pf-original-price').value || null;

  if (existingId) {
    const idx = products.findIndex(x => x.id === existingId);
    if (idx >= 0) { products[idx] = { ...products[idx], name: sanitize(name), category: cat, price, originalPrice: oprice, stock, brand: sanitize(document.getElementById('pf-brand').value), description: sanitize(desc), images: [img, ...gallery], tags }; }
  } else {
    if (products.find(p => p.name.toLowerCase() === name.toLowerCase())) { toast('Produk dengan nama ini sudah ada', 'warning'); return; }
    products.push({ id: 'p' + Date.now(), name: sanitize(name), category: cat, price, originalPrice: oprice, stock, brand: sanitize(document.getElementById('pf-brand').value), description: sanitize(desc), images: [img, ...gallery], tags, rating: 4.5, reviews: 0, views: 0, wishlisted: 0 });
  }
  ls.set('nx_products', products);
  closeModal('modal-product-form');
  renderAdminProducts();
  toast('Produk berhasil disimpan!', 'success');
}

function adminEditProduct(id) { openProductForm(id); }
function adminDeleteProduct(id) {
  confirmDialog('Hapus Produk', 'Produk ini akan dihapus permanen. Lanjutkan?').then(yes => {
    if (yes) {
      ls.set('nx_products', getProducts().filter(p => p.id !== id));
      renderAdminProducts();
      toast('Produk dihapus', 'info');
    }
  });
}

function renderAdminOrders() {
  const orders = getOrders();
  const tbody = document.getElementById('admin-orders-tbody');
  if (!tbody) return;
  const statusLabels = { pending: 'Menunggu', processing: 'Diproses', shipped: 'Dikirim', delivered: 'Terkirim', cancelled: 'Dibatalkan' };
  tbody.innerHTML = orders.map(o => `
    <tr>
      <td><strong>${sanitize(o.id)}</strong></td>
      <td>${sanitize(o.address?.name || o.userId)}</td>
      <td>${fmtPrice(o.total)}</td>
      <td><span class="order-status status-${o.status}">${statusLabels[o.status] || o.status}</span></td>
      <td>${o.date}</td>
      <td>
        <select class="form-input" style="padding:4px 8px;font-size:.75rem" onchange="updateOrderStatus('${o.id}',this.value)">
          ${['pending','processing','shipped','delivered','cancelled'].map(s => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${statusLabels[s]}</option>`).join('')}
        </select>
      </td>
    </tr>`).join('');
}

function updateOrderStatus(id, status) {
  const orders = getOrders();
  const o = orders.find(x => x.id === id);
  if (o) { o.status = status; ls.set('nx_orders', orders); toast('Status pesanan diperbarui', 'success'); }
}

function renderAdminBanners() {
  const banners = getBanners();
  const el = document.getElementById('admin-banners-list');
  if (!el) return;
  el.innerHTML = banners.map((b, i) => `
    <div class="banner-admin-item">
      <div style="width:120px;height:60px;border-radius:8px;background:${b.color};display:flex;align-items:center;justify-content:center;color:#fff;font-size:.75rem;flex-shrink:0">${sanitize(b.title)}</div>
      <div class="banner-admin-info"><strong>${sanitize(b.title)}</strong><small>${sanitize(b.subtitle)}</small></div>
      <div style="display:flex;gap:8px">
        <button class="btn-secondary" style="padding:5px 10px;font-size:.75rem" onclick="adminEditBanner('${b.id}')">✏️ Edit</button>
        <button class="btn-danger" style="padding:5px 10px;font-size:.75rem" onclick="adminDeleteBanner('${b.id}')">🗑️</button>
        ${i > 0 ? `<button class="btn-secondary" style="padding:5px 10px;font-size:.75rem" onclick="moveBanner('${b.id}','up')">↑</button>` : ''}
        ${i < banners.length - 1 ? `<button class="btn-secondary" style="padding:5px 10px;font-size:.75rem" onclick="moveBanner('${b.id}','down')">↓</button>` : ''}
      </div>
    </div>`).join('');
  document.getElementById('btn-add-banner').onclick = () => openBannerForm();
}

function openBannerForm(bannerId = null) {
  document.getElementById('banner-form-title').textContent = bannerId ? 'Edit Banner' : 'Tambah Banner';
  if (bannerId) {
    const b = getBanners().find(x => x.id === bannerId);
    if (b) { document.getElementById('bf-id').value = b.id; document.getElementById('bf-title').value = b.title; document.getElementById('bf-subtitle').value = b.subtitle; document.getElementById('bf-image').value = b.image; document.getElementById('bf-color').value = b.color; document.getElementById('bf-btn-text').value = b.btnText; document.getElementById('bf-btn-link').value = b.btnLink; }
  } else {
    ['bf-id','bf-title','bf-subtitle','bf-image','bf-color','bf-btn-text','bf-btn-link'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  }
  document.getElementById('btn-save-banner').onclick = saveBanner;
  openModal('modal-banner-form');
}

function saveBanner() {
  const title = document.getElementById('bf-title').value.trim();
  if (!title) { toast('Judul banner wajib diisi', 'warning'); return; }
  const banners = getBanners();
  const bid = document.getElementById('bf-id').value;
  const data = { title: sanitize(title), subtitle: sanitize(document.getElementById('bf-subtitle').value), image: document.getElementById('bf-image').value, color: document.getElementById('bf-color').value, btnText: sanitize(document.getElementById('bf-btn-text').value), btnLink: document.getElementById('bf-btn-link').value, tag: '' };
  if (bid) { const idx = banners.findIndex(x => x.id === bid); if (idx >= 0) banners[idx] = { ...banners[idx], ...data }; }
  else { banners.push({ id: 'b' + Date.now(), ...data }); }
  ls.set('nx_banners', banners);
  closeModal('modal-banner-form');
  renderAdminBanners();
  renderBanners();
  toast('Banner disimpan!', 'success');
}

function adminEditBanner(id) { openBannerForm(id); }
function adminDeleteBanner(id) {
  confirmDialog('Hapus Banner', 'Hapus banner ini?').then(yes => { if (yes) { ls.set('nx_banners', getBanners().filter(x => x.id !== id)); renderAdminBanners(); renderBanners(); toast('Banner dihapus', 'info'); } });
}

function moveBanner(id, dir) {
  const banners = getBanners();
  const idx = banners.findIndex(x => x.id === id);
  if (dir === 'up' && idx > 0) { [banners[idx], banners[idx-1]] = [banners[idx-1], banners[idx]]; }
  else if (dir === 'down' && idx < banners.length - 1) { [banners[idx], banners[idx+1]] = [banners[idx+1], banners[idx]]; }
  ls.set('nx_banners', banners);
  renderAdminBanners();
}

function renderAdminVouchers() {
  const vouchers = getVouchers();
  const el = document.getElementById('admin-vouchers-list');
  if (!el) return;
  el.innerHTML = vouchers.map(v => `
    <div class="voucher-admin-item">
      <div class="voucher-admin-info">
        <span class="voucher-code-display">${sanitize(v.code)}</span>
        <small>${sanitize(v.description)} — Min. ${fmtPrice(v.minPurchase)} — Berlaku: ${v.expiry}</small>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn-danger" style="padding:5px 10px;font-size:.75rem" onclick="adminDeleteVoucher('${v.id}')">🗑️ Hapus</button>
      </div>
    </div>`).join('');
  document.getElementById('btn-add-voucher').onclick = () => openModal('modal-voucher-form');
  document.getElementById('btn-save-voucher').onclick = saveVoucher;
}

function saveVoucher() {
  const code = document.getElementById('vf-code').value.trim().toUpperCase();
  const type = document.getElementById('vf-type').value;
  const value = +document.getElementById('vf-value').value;
  const min = +document.getElementById('vf-min').value || 0;
  const expiry = document.getElementById('vf-expiry').value;
  const desc = document.getElementById('vf-desc').value.trim();
  if (!code) { toast('Kode voucher wajib diisi', 'warning'); return; }
  const vouchers = getVouchers();
  if (vouchers.find(v => v.code === code)) { toast('Kode voucher sudah ada', 'warning'); return; }
  vouchers.push({ id: 'v' + Date.now(), code, type, value, minPurchase: min, expiry, description: sanitize(desc) || code, active: true });
  ls.set('nx_vouchers', vouchers);
  closeModal('modal-voucher-form');
  renderAdminVouchers();
  renderVoucherStrip();
  toast('Voucher ditambahkan!', 'success');
}

function adminDeleteVoucher(id) {
  confirmDialog('Hapus Voucher', 'Hapus voucher ini?').then(yes => { if (yes) { ls.set('nx_vouchers', getVouchers().filter(v => v.id !== id)); renderAdminVouchers(); toast('Voucher dihapus', 'info'); } });
}

function renderAdminSettings() {
  const s = getSettings();
  document.getElementById('setting-store-name').value = s.name;
  document.getElementById('setting-whatsapp').value = s.whatsapp;
  document.getElementById('setting-address').value = s.address;
  document.getElementById('setting-description').value = s.description;
  document.getElementById('setting-logo').value = s.logo || '';
  document.getElementById('btn-save-settings').onclick = () => {
    const ns = { name: sanitize(document.getElementById('setting-store-name').value), whatsapp: document.getElementById('setting-whatsapp').value, address: sanitize(document.getElementById('setting-address').value), description: sanitize(document.getElementById('setting-description').value), logo: document.getElementById('setting-logo').value };
    ls.set('nx_settings', ns); applySettings(); toast('Pengaturan disimpan!', 'success');
  };
}

function initImportExport() {
  document.getElementById('btn-export-products').onclick = () => {
    const data = JSON.stringify(getProducts(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'nexshop-products.json'; a.click();
    URL.revokeObjectURL(url); toast('Produk berhasil diexport!', 'success');
  };
  document.getElementById('btn-backup-ls').onclick = () => {
    const backup = {};
    ['nx_products','nx_categories','nx_banners','nx_vouchers','nx_reviews','nx_orders','nx_settings'].forEach(k => { backup[k] = ls.get(k); });
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `nexshop-backup-${Date.now()}.json`; a.click();
    URL.revokeObjectURL(url); toast('Backup berhasil diunduh!', 'success');
  };
  document.getElementById('btn-import-products').onclick = () => document.getElementById('import-file').click();
  document.getElementById('import-file').onchange = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (Array.isArray(data)) { ls.set('nx_products', data); toast(`${data.length} produk berhasil diimport!`, 'success'); renderAdminProducts(); }
        else { toast('Format file tidak valid', 'error'); }
      } catch { toast('File JSON tidak valid', 'error'); }
    };
    reader.readAsText(file);
  };
}

// ==============================
// FAQ
// ==============================
function renderFAQ() {
  const faqs = getFaqs();
  const el = document.getElementById('faq-list');
  if (!el) return;
  el.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" id="faq-${i}">
      <div class="faq-question" onclick="toggleFAQ(${i})">${sanitize(f.q)}<span class="faq-arrow">▼</span></div>
      <div class="faq-answer"><div class="faq-answer-inner">${sanitize(f.a)}</div></div>
    </div>`).join('');
}

function toggleFAQ(i) {
  document.getElementById('faq-' + i)?.classList.toggle('open');
}

// ==============================
// SEARCH
// ==============================
function initSearch() {
  const input = document.getElementById('search-input');
  const suggestions = document.getElementById('search-suggestions');
  if (!input) return;

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = input.value.trim();
      if (q) { suggestions.classList.add('hidden'); navigate('catalog', { search: q }); }
    }
  });

  input.addEventListener('input', debounce(() => {
    const q = input.value.trim().toLowerCase();
    if (!q) { suggestions.classList.add('hidden'); return; }
    const products = getProducts().filter(p => p.name.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q)).slice(0, 6);
    if (!products.length) { suggestions.classList.add('hidden'); return; }
    suggestions.innerHTML = products.map(p => `
      <div class="suggestion-item" onclick="openProductDetail('${p.id}');document.getElementById('search-suggestions').classList.add('hidden')">
        <img src="${p.images[0]}" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=36&q=60'" />
        <div class="suggestion-item-info">
          <div class="suggestion-item-name">${sanitize(p.name)}</div>
          <div class="suggestion-item-price">${fmtPrice(p.price)}</div>
        </div>
      </div>`).join('');
    suggestions.classList.remove('hidden');
  }, 200));

  document.addEventListener('click', (e) => { if (!input.contains(e.target)) suggestions.classList.add('hidden'); });
}

// ==============================
// SCROLL & NAV
// ==============================
function initScroll() {
  const navbar = document.getElementById('navbar');
  const fabTop = document.getElementById('fab-top');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 10);
    if (fabTop) { fabTop.style.opacity = y > 300 ? '1' : '0'; fabTop.style.pointerEvents = y > 300 ? 'auto' : 'none'; }
  });
  document.getElementById('fab-top').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==============================
// CONTACT
// ==============================
function initContact() {
  document.getElementById('btn-send-contact')?.addEventListener('click', () => {
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const msg = document.getElementById('contact-message').value.trim();
    if (!name || !email || !msg) { toast('Lengkapi semua field', 'warning'); return; }
    document.getElementById('contact-name').value = ''; document.getElementById('contact-email').value = ''; document.getElementById('contact-message').value = '';
    toast('Pesan berhasil dikirim! Kami akan segera menghubungi Anda.', 'success');
  });
}

// ==============================
// PWA INSTALL
// ==============================
function initPWA() {
  let deferredPrompt;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); deferredPrompt = e;
    document.getElementById('install-banner')?.classList.remove('hidden');
  });
  document.getElementById('install-btn')?.addEventListener('click', () => {
    if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.then(() => { deferredPrompt = null; document.getElementById('install-banner')?.classList.add('hidden'); }); }
  });
  document.getElementById('install-dismiss')?.addEventListener('click', () => document.getElementById('install-banner')?.classList.add('hidden'));
}

// ==============================
// EMPTY STATE
// ==============================
function emptyState(icon, title, desc, btnPage = null, btnText = null) {
  return `<div class="empty-state">
    <div class="empty-state-icon">${icon}</div>
    <h3>${sanitize(title)}</h3>
    <p>${sanitize(desc)}</p>
    ${btnPage ? `<button class="btn-primary" onclick="navigate('${btnPage}')">${sanitize(btnText)}</button>` : ''}
  </div>`;
}

// ==============================
// DEBOUNCE
// ==============================
function debounce(fn, delay) {
  let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

// ==============================
// LAZY LOAD IMAGES
// ==============================
function initLazyLoad() {
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { const img = e.target; if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; obs.unobserve(img); } } });
    });
    document.querySelectorAll('img[data-src]').forEach(img => obs.observe(img));
  }
}

// ==============================
// MAIN INIT
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  initData();
  applySettings();
  renderCategoryNav();
  initAuth();
  initSearch();
  initScroll();
  initContact();
  initPWA();
  navigate('home');
  updateCartUI();
  updateWishlistUI();

  // Footer links
  document.querySelectorAll('[onclick*="navigate"]').forEach(() => {});
});

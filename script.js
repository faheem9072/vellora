const products = [
  {
    id: 'emerald-wrap',
    name: 'Emerald Wrap Dress',
    price: 3499,
    cat: 'day',
    fabric: 'Mulberry Silk-Linen',
    desc: 'Tailored in luminous emerald silk-linen with an adjustable waist tie, softly pleated shoulder drape, and breathable cotton-silk lining.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    img: 'images/emerald-wrap.jpg'
  },
  {
    id: 'midnight-satin',
    name: 'Midnight Satin Gown',
    price: 5999,
    cat: 'evening',
    fabric: 'Liquid Silk Satin',
    desc: 'Cut on the bias for a fluid, sculptural fall. Features a soft cowl neckline and floor-skimming hem crafted for candlelit evenings.',
    sizes: ['XS', 'S', 'M', 'L'],
    img: 'images/midnight-satin.jpg'
  },
  {
    id: 'blush-chiffon',
    name: 'Blush Chiffon Maxi',
    price: 4299,
    cat: 'evening',
    fabric: 'Pleated Silk Chiffon',
    desc: 'An airy dusty-blush silhouette with delicate flutter sleeves, cinched waist, and hand-steamed sunray pleats that float as you move.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    img: 'images/blush-chiffon.jpg'
  },
  {
    id: 'linen-shirt',
    name: 'Linen Shirt Dress',
    price: 2799,
    cat: 'day',
    fabric: 'European Flax Linen',
    desc: 'Sun-washed oatmeal flax linen tailored with natural horn buttons, rolled cuffs, deep side pockets, and a removable waist sash.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    img: 'images/linen-shirt.jpg'
  },
  {
    id: 'gold-anarkali',
    name: 'Gold Thread Anarkali',
    price: 6499,
    cat: 'festive',
    fabric: 'Zari Silk & Organza',
    desc: 'Heirloom-inspired floor-length Anarkali adorned with antique gold zari florals along the bodice and hem, paired with an edged organza dupatta.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    img: 'images/gold-anarkali.jpg'
  },
  {
    id: 'ivory-kurta',
    name: 'Ivory Kurta Set',
    price: 3999,
    cat: 'festive',
    fabric: 'Chanderi Silk',
    desc: 'Crisp ivory Chanderi kurta with subtle zardozi scalloped borders, paired with relaxed wide-leg palazzos and a gossamer organza dupatta.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    img: 'images/ivory-kurta.jpg'
  },
  {
    id: 'wine-midi',
    name: 'Wine Pleated Midi',
    price: 3299,
    cat: 'day',
    fabric: 'Crepe de Chine Silk',
    desc: 'Deep burgundy crepe silk shaped with sculpted bishop sleeves, a flattering mock-wrap bodice, and crisp knife pleats.',
    sizes: ['XS', 'S', 'M', 'L'],
    img: 'images/wine-midi.jpg'
  },
  {
    id: 'pearl-set',
    name: 'Pearl Embroidered Set',
    price: 7299,
    cat: 'festive',
    fabric: 'Hand-Beaded Tissue Silk',
    desc: 'Champagne-ivory festive couture ensemble featuring hand-sewn freshwater pearl and crystal embroidery over a fluid draped skirt.',
    sizes: ['XS', 'S', 'M', 'L'],
    img: 'images/pearl-set.jpg'
  }
];

const FREE_SHIPPING_THRESHOLD = 1999;
const STORAGE_KEY = 'vellora_bag_v1';

const state = {
  filter: 'all',
  sort: 'featured',
  activeProduct: null,
  selectedSize: 'M',
  bag: loadBag()
};

const el = {
  grid: document.getElementById('grid'),
  visibleCount: document.getElementById('visibleCount'),
  filters: document.getElementById('filters'),
  sortSelect: document.getElementById('sortSelect'),
  cartBtn: document.getElementById('cartBtn'),
  cartCount: document.getElementById('cartCount'),
  drawerCountLabel: document.getElementById('drawerCountLabel'),
  bagDrawer: document.getElementById('bagDrawer'),
  bagBackdrop: document.getElementById('bagBackdrop'),
  bagClose: document.getElementById('bagClose'),
  bagItems: document.getElementById('bagItems'),
  bagFooter: document.getElementById('bagFooter'),
  bagSubtotal: document.getElementById('bagSubtotal'),
  shippingMsg: document.getElementById('shippingMsg'),
  shippingFill: document.getElementById('shippingFill'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  modal: document.getElementById('productModal'),
  modalClose: document.getElementById('modalClose'),
  modalImg: document.getElementById('modalImg'),
  modalMeta: document.getElementById('modalMeta'),
  modalTitle: document.getElementById('modalTitle'),
  modalPrice: document.getElementById('modalPrice'),
  modalDesc: document.getElementById('modalDesc'),
  modalSizes: document.getElementById('modalSizes'),
  modalAddBtn: document.getElementById('modalAddBtn'),
  sizeGuideBtn: document.getElementById('sizeGuideBtn'),
  sizeGuidePanel: document.getElementById('sizeGuidePanel'),
  menuToggle: document.getElementById('menuToggle'),
  mobileNav: document.getElementById('mobileNav'),
  mobileNavClose: document.getElementById('mobileNavClose'),
  newsForm: document.getElementById('newsForm'),
  toast: document.getElementById('toast')
};

const formatINR = n => '₹' + n.toLocaleString('en-IN');

function loadBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bag));
  } catch {
    // Storage unavailable in private mode
  }
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => el.toast.classList.remove('show'), 2400);
}

function getFilteredProducts() {
  const list = products.filter(p => state.filter === 'all' || p.cat === state.filter);
  if (state.sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
  if (state.sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
  return list;
}

function renderCollection() {
  const list = getFilteredProducts();
  el.visibleCount.textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;

  el.grid.innerHTML = list.map(p => `
    <article class="card" data-id="${p.id}">
      <div class="card-media">
        <img src="${p.img}" alt="Model wearing ${p.name}" loading="lazy">
        <span class="card-tag">${p.cat}</span>
        <div class="card-hover-bar">
          <button type="button" class="btn-qv" data-action="quick-view" data-id="${p.id}">Quick View</button>
          <button type="button" class="btn-quick-add" data-action="add" data-id="${p.id}">Add · M</button>
        </div>
      </div>
      <div class="card-info">
        <span class="card-fabric">${p.fabric}</span>
        <h3 data-action="quick-view" data-id="${p.id}">${p.name}</h3>
        <div class="row">
          <span class="price">${formatINR(p.price)}</span>
          <button type="button" class="text-add" data-action="quick-view" data-id="${p.id}">Select size</button>
        </div>
      </div>
    </article>
  `).join('');
}

function openQuickView(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  state.activeProduct = product;
  state.selectedSize = product.sizes.includes('M') ? 'M' : product.sizes[0];

  el.modalImg.src = product.img;
  el.modalImg.alt = `Model wearing ${product.name}`;
  el.modalMeta.textContent = `${product.cat} · ${product.fabric}`;
  el.modalTitle.textContent = product.name;
  el.modalPrice.textContent = `${formatINR(product.price)} · Inclusive of all taxes`;
  el.modalDesc.textContent = product.desc;
  el.sizeGuidePanel.hidden = true;

  renderSizePills();
  el.modal.classList.add('open');
  el.modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function renderSizePills() {
  if (!state.activeProduct) return;
  el.modalSizes.innerHTML = state.activeProduct.sizes.map(size => `
    <button type="button"
      class="${size === state.selectedSize ? 'active' : ''}"
      data-size="${size}"
      aria-checked="${size === state.selectedSize}"
      role="radio">${size}</button>
  `).join('');
}

function closeQuickView() {
  el.modal.classList.remove('open');
  el.modal.setAttribute('aria-hidden', 'true');
  if (!el.bagDrawer.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

function addToBag(id, size = 'M') {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = state.bag.find(item => item.id === id && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ id: product.id, size, qty: 1 });
  }
  saveBag();
  renderBag();
  showToast(`${product.name} (${size}) added to your bag`);
}

function updateQty(id, size, delta) {
  const item = state.bag.find(entry => entry.id === id && entry.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.bag = state.bag.filter(entry => !(entry.id === id && entry.size === size));
  }
  saveBag();
  renderBag();
}

function renderBag() {
  const totalCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.bag.reduce((sum, item) => {
    const prod = products.find(p => p.id === item.id);
    return sum + (prod ? prod.price * item.qty : 0);
  }, 0);

  el.cartCount.textContent = totalCount;
  el.drawerCountLabel.textContent = `(${totalCount})`;
  el.bagSubtotal.textContent = formatINR(subtotal);

  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  el.shippingFill.style.width = `${progress}%`;
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    el.shippingMsg.textContent = 'Complimentary express shipping unlocked.';
  } else if (subtotal === 0) {
    el.shippingMsg.textContent = `Complimentary express shipping on orders above ${formatINR(FREE_SHIPPING_THRESHOLD)}.`;
  } else {
    el.shippingMsg.textContent = `Add ${formatINR(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary express shipping.`;
  }

  if (state.bag.length === 0) {
    el.bagFooter.hidden = true;
    el.bagItems.innerHTML = `
      <div class="bag-empty">
        <p>Your bag is currently empty.</p>
        <button type="button" class="btn" id="browseEmptyBtn">Explore Collection</button>
      </div>
    `;
    document.getElementById('browseEmptyBtn')?.addEventListener('click', () => {
      closeBag();
      document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  el.bagFooter.hidden = false;
  el.bagItems.innerHTML = state.bag.map(item => {
    const p = products.find(prod => prod.id === item.id);
    if (!p) return '';
    return `
      <div class="bag-item">
        <img src="${p.img}" alt="${p.name}">
        <div class="bag-item-info">
          <div>
            <div class="bag-item-top">
              <h4>${p.name}</h4>
              <span>${formatINR(p.price * item.qty)}</span>
            </div>
            <p class="bag-meta">Size: ${item.size} · ${p.fabric}</p>
          </div>
          <div class="bag-item-bottom">
            <div class="qty-ctrl">
              <button type="button" aria-label="Decrease quantity" data-qty="-1" data-id="${p.id}" data-size="${item.size}">−</button>
              <span>${item.qty}</span>
              <button type="button" aria-label="Increase quantity" data-qty="1" data-id="${p.id}" data-size="${item.size}">+</button>
            </div>
            <button type="button" class="remove-item" data-remove="true" data-id="${p.id}" data-size="${item.size}">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openBag() {
  renderBag();
  el.bagDrawer.classList.add('open');
  el.bagBackdrop.classList.add('open');
  el.bagDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBag() {
  el.bagDrawer.classList.remove('open');
  el.bagBackdrop.classList.remove('open');
  el.bagDrawer.setAttribute('aria-hidden', 'true');
  if (!el.modal.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

function setFilter(cat) {
  state.filter = cat;
  el.filters.querySelectorAll('button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.f === cat);
  });
  renderCollection();
}

// Event listeners
el.filters.addEventListener('click', e => {
  const btn = e.target.closest('button[data-f]');
  if (!btn) return;
  setFilter(btn.dataset.f);
});

el.sortSelect.addEventListener('change', e => {
  state.sort = e.target.value;
  renderCollection();
});

document.querySelectorAll('[data-jump-cat]').forEach(tile => {
  tile.addEventListener('click', () => {
    setFilter(tile.dataset.jumpCat);
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
  });
});

el.grid.addEventListener('click', e => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const { action, id } = target.dataset;
  if (action === 'quick-view') openQuickView(id);
  if (action === 'add') addToBag(id, 'M');
});

el.modalSizes.addEventListener('click', e => {
  const btn = e.target.closest('button[data-size]');
  if (!btn) return;
  state.selectedSize = btn.dataset.size;
  renderSizePills();
});

el.sizeGuideBtn.addEventListener('click', () => {
  el.sizeGuidePanel.hidden = !el.sizeGuidePanel.hidden;
});

el.modalAddBtn.addEventListener('click', () => {
  if (!state.activeProduct) return;
  addToBag(state.activeProduct.id, state.selectedSize);
  closeQuickView();
  openBag();
});

el.modalClose.addEventListener('click', closeQuickView);
el.modal.addEventListener('click', e => {
  if (e.target === el.modal) closeQuickView();
});

el.cartBtn.addEventListener('click', openBag);
el.bagClose.addEventListener('click', closeBag);
el.bagBackdrop.addEventListener('click', closeBag);

el.bagItems.addEventListener('click', e => {
  const qtyBtn = e.target.closest('[data-qty]');
  if (qtyBtn) {
    updateQty(qtyBtn.dataset.id, qtyBtn.dataset.size, Number(qtyBtn.dataset.qty));
    return;
  }
  const remBtn = e.target.closest('[data-remove]');
  if (remBtn) {
    updateQty(remBtn.dataset.id, remBtn.dataset.size, -999);
  }
});

el.checkoutBtn.addEventListener('click', () => {
  if (state.bag.length === 0) return;
  const orderRef = 'VLR-' + Math.floor(100000 + Math.random() * 900000);
  state.bag = [];
  saveBag();
  el.cartCount.textContent = '0';
  el.drawerCountLabel.textContent = '(0)';
  el.bagFooter.hidden = true;
  el.shippingFill.style.width = '0%';
  el.shippingMsg.textContent = 'Thank you for choosing Vellora Atelier.';
  el.bagItems.innerHTML = `
    <div class="order-confirm">
      <span class="eyebrow">Order Received</span>
      <h3>Your atelier piece is reserved.</h3>
      <p class="order-ref">Reference: ${orderRef}</p>
      <p>Our concierge team will reach out shortly to confirm sizing notes and express dispatch.</p>
      <button type="button" class="btn" id="continueShopBtn">Continue Browsing</button>
    </div>
  `;
  document.getElementById('continueShopBtn')?.addEventListener('click', closeBag);
  showToast(`Order ${orderRef} confirmed`);
});

el.menuToggle.addEventListener('click', () => {
  el.mobileNav.classList.add('open');
  el.mobileNav.setAttribute('aria-hidden', 'false');
  el.menuToggle.setAttribute('aria-expanded', 'true');
});

function closeMobileNav() {
  el.mobileNav.classList.remove('open');
  el.mobileNav.setAttribute('aria-hidden', 'true');
  el.menuToggle.setAttribute('aria-expanded', 'false');
}

el.mobileNavClose.addEventListener('click', closeMobileNav);
document.querySelectorAll('[data-mobile-link]').forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeQuickView();
    closeBag();
    closeMobileNav();
  }
});

el.newsForm.addEventListener('submit', e => {
  e.preventDefault();
  e.target.reset();
  showToast('Welcome to the Vellora Private List');
});

renderCollection();
renderBag();

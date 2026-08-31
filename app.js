/* ==========================================================================
   MAGNET TIBEB SHOP — Interactive Application & Multi-Role Atelier Dashboards
   ========================================================================== */

// --- Global Data Store ---
window.state = {
  activeLang: 'EN',
  activeFilter: 'all',
  currentCardIndex: 0,
  currentUser: null,
  currentRole: null,
  activeTab: 'overview',

  // Mock Atelier Garments & Pipeline Orders
  orders: [
    {
      id: 'MT-9821',
      clientName: 'Abebech Tadesse',
      phone: '+251 91 102 9384',
      garment: 'Imperial Menesegene Kemis',
      category: 'women',
      price: 18500,
      stage: 'Embroidering',
      measurements: { bust: '94cm', waist: '76cm', shoulder: '40cm', length: '145cm' },
      pattern: 'Royal Gold Chevron Leaf',
      weaver: 'Master Kassahun',
      designer: 'Elena M.',
      tailorStatus: 'Cutting Completed',
      embroiderProgress: 75,
      fertStatus: 'Awaiting Pressing',
      qcStatus: 'Pending Final Audit',
      date: '2026-08-24'
    },
    {
      id: 'MT-4402',
      clientName: 'Yonas Gebremedhin',
      phone: '+251 92 445 1109',
      garment: 'Heavy Traditional Gabi',
      category: 'men',
      price: 11500,
      stage: 'Cutting',
      measurements: { chest: '108cm', shoulder: '48cm', armLength: '66cm', totalHeight: '182cm' },
      pattern: 'Axumite Geometric Border',
      weaver: 'Master Haile',
      designer: 'Tigist B.',
      tailorStatus: 'Fabric Pattern Marking',
      embroiderProgress: 20,
      fertStatus: 'Not Started',
      qcStatus: 'Pending',
      date: '2026-08-25'
    },
    {
      id: 'MT-7714',
      clientName: 'Helina Wolde',
      phone: '+251 94 882 3011',
      garment: 'Royal Gold Leaf Netela',
      category: 'women',
      price: 6800,
      stage: 'Quality Inspection',
      measurements: { width: '120cm', length: '220cm' },
      pattern: 'Pure Imperial Gold Weave',
      weaver: 'Master Solomon',
      designer: 'Elena M.',
      tailorStatus: 'Edging Complete',
      embroiderProgress: 100,
      fertStatus: 'Steam Pressed & Boxed',
      qcStatus: 'Audit In Progress',
      date: '2026-08-23'
    },
    {
      id: 'MT-5530',
      clientName: 'Bethlehem Alemu',
      phone: '+251 91 330 9942',
      garment: 'Velvet Trim Habesha Kemis',
      category: 'women',
      price: 22000,
      stage: 'Finishing',
      measurements: { bust: '88cm', waist: '70cm', length: '140cm' },
      pattern: 'Gonderian Diamond Lattice',
      weaver: 'Master Kassahun',
      designer: 'Tigist B.',
      tailorStatus: 'Stitching Completed',
      embroiderProgress: 100,
      fertStatus: 'Hemming & Steam Pressing',
      qcStatus: 'Pending',
      date: '2026-08-22'
    },
    {
      id: 'MT-8891',
      clientName: 'Dawit Kassa',
      phone: '+251 91 554 2210',
      garment: 'Bespoke Men\'s Tibeb Suit',
      category: 'men',
      price: 24500,
      stage: 'Ready for Dispatch',
      measurements: { chest: '102cm', waist: '84cm', inseam: '82cm' },
      pattern: 'Lalibela Cross Motif',
      weaver: 'Master Haile',
      designer: 'Elena M.',
      tailorStatus: 'Completed',
      embroiderProgress: 100,
      fertStatus: 'Luxury Box Sealed & Labelled',
      qcStatus: 'PASSED (Grade A+)',
      date: '2026-08-21'
    }
  ]
};

// --- Product Collection Dataset ---
window.products = [
  { id: 1, name: 'Imperial Menesegene Kemis', category: 'women', price: 18500, rating: 5.0, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-PyaAmnOAnH9vtnDmjDWupowURb9496MeyTy6H-IUNJz4ClxWHczuFuEbuBptghgqmuIlg1FtTxK0jpA8HwSBDMfCF5N5gE8OCIMbD2FzxISEX48W341tlnew3o9Q1R2smZKOeQhmc7-HGE4X5tgacUenybeAo9BO69xRbbAUs-YztkN7t5AZsNzTPBgPhesCo9Ppu0zq6pea-Cv-_lRXrXL8kKQC4uWYsaAj-APRlMINd7gH8shAkw' },
  { id: 2, name: 'Heavy Traditional Gabi', category: 'men', price: 11500, rating: 4.9, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9KxJQKC3rVBp4cPNUR-yT0Wd67DKXbecn7SCQbs3Fyecouoa7pROeR38ZaKho1VyXVsaq892_fRmpO3OvEsPN6psdOv-Lbg1SV-TDqX_6ApC99xH5nu1fdFB9_Po5E2AHJxqv_YibcjT29mdtyv_QJ31FtVFiZD8zPxXcRu0qL9K9cW_FD8zj9NXYECK93EUkcw7l3YRgrj4vqffEd1qb80DsONPkucSw-RuB05YNfn1JsoC1E06LoQ' },
  { id: 3, name: 'Royal Gold Leaf Netela', category: 'women', price: 6800, rating: 4.8, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD34UA0XtpoMmaPIUDsApe9Ns2e5m__mw1QvzCHchtvS91542kupYm6sHc8MK0TE1LdL8D9FRp5ZWKJPfwFTZZIIp37QIsNKm_SUCTz3YVnTl4awSnykX9JFhrfQliD1zGvHozXpFwai82By7a3FihW0BvGZJhyxa83Rt6tU2E0Q9KZ1XxNUr0JpvwO9LKZGxZ8Jsbj_iuK73RNJZ5KFt7aeLmkbFoUYNk0zb68LWZYFY2Q4CqrDFmqOQ' },
  { id: 4, name: 'Children\'s Heirloom Habesha Set', category: 'kids', price: 8200, rating: 5.0, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhwNLdZFNWORkWKRrIMhvygHTIi4VtcxfBJRcu9rVJ446AKyMGq4tbSxcIK41xfJgqLxorlmYfWurB2TbYMeih4uOKnURy5es9xM-GMi8KGQISix-4ICsNU8avw-Vldc-TQVPcLCBKCca76hoXFEXsnZaVC3yza3BdqIw4Z3ApiaXSxkxxTRH3oIMtxlECDXdGg8M9JOr5ScT_c2w7pHFNVnvW2pf25n2vywfD55cRrxDZPcxCGa44Dg' }
];

// --- Explicit Global Function Bindings ---
window.openAuthModal = function(e) {
  if (e && typeof e.preventDefault === 'function') {
    e.preventDefault();
    e.stopPropagation();
  }
  const modal = document.getElementById('authDialog');
  if (modal) modal.classList.add('active');
  return false;
};

window.closeAuthModal = function() {
  const modal = document.getElementById('authDialog');
  if (modal) modal.classList.remove('active');
};

window.openOrderModal = function(garmentName = 'Imperial Menesegene Kemis', price = 18500) {
  const modal = document.getElementById('orderDialog');
  const garmentElem = document.getElementById('orderGarmentName');
  const priceElem = document.getElementById('orderPriceDisplay');
  if (garmentElem) garmentElem.value = garmentName;
  if (priceElem) priceElem.innerText = `${price.toLocaleString()} ETB`;
  
  const formBox = document.getElementById('orderFormContainer');
  const receiptBox = document.getElementById('orderReceiptContainer');
  if (formBox) formBox.style.display = 'block';
  if (receiptBox) receiptBox.style.display = 'none';
  if (modal) modal.classList.add('active');
};

window.closeOrderModal = function() {
  const modal = document.getElementById('orderDialog');
  if (modal) modal.classList.remove('active');
};

window.openTrackModal = function() {
  const modal = document.getElementById('trackDialog');
  const box = document.getElementById('trackResultBox');
  if (box) box.innerHTML = '';
  if (modal) modal.classList.add('active');
};

window.closeTrackModal = function() {
  const modal = document.getElementById('trackDialog');
  if (modal) modal.classList.remove('active');
};

window.quickLogin = function(role, password) {
  const u = document.getElementById('authUsername');
  const p = document.getElementById('authPassword');
  const r = document.getElementById('authRoleSelect');
  if (u) u.value = role;
  if (p) p.value = password;
  if (r) r.value = role;
  window.loginRole(role);
};

window.handleAuthSubmit = function(e) {
  if (e) e.preventDefault();
  const r = document.getElementById('authRoleSelect');
  const role = r ? r.value : 'admin';
  window.loginRole(role);
};

window.loginRole = function(role) {
  window.state.currentUser = role.charAt(0).toUpperCase() + role.slice(1);
  window.state.currentRole = role;
  window.closeAuthModal();

  const roleTitles = {
    admin: '👑 ADMIN MASTER CONTROL DASHBOARD',
    tailor: '✂️ TAILOR CUTTING & STITCHING WORKSTATION',
    designer: '🎨 DESIGNER ATELIER & PATTERN STUDIO',
    embroider: '🪡 EMBROIDER & WEAVING STATION',
    fert: '📦 FERT (FINISHING & PACKAGING)',
    inspection: '🔍 QUALITY INSPECTION & AUDIT PORTAL'
  };

  const titleElem = document.getElementById('dashHeaderTitle');
  const roleElem = document.getElementById('dashHeaderRole');
  const userElem = document.getElementById('dashHeaderUser');

  if (titleElem) titleElem.innerText = roleTitles[role] || 'ATELIER DASHBOARD';
  if (roleElem) roleElem.innerText = `Role: ${role.toUpperCase()}`;
  if (userElem) userElem.innerText = `${window.state.currentUser} Staff`;

  const overlay = document.getElementById('atelierDashboardOverlay');
  if (overlay) overlay.classList.add('active');
  window.renderDashboardContent();
};

window.closeDashboard = function() {
  const overlay = document.getElementById('atelierDashboardOverlay');
  if (overlay) overlay.classList.remove('active');
};

window.switchDashboardTab = function(tab, btn) {
  window.state.activeTab = tab;
  document.querySelectorAll('.dash-nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  window.renderDashboardContent();
};

window.renderProducts = function() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const filtered = window.state.activeFilter === 'all' 
    ? window.products 
    : window.products.filter(p => p.category === window.state.activeFilter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}" class="product-img">
        <button class="wishlist-btn" title="Add to Wishlist">
          <span class="material-symbols-outlined" style="font-size:18px;">favorite</span>
        </button>
      </div>
      <div class="product-body">
        <span class="product-category">${p.category.toUpperCase()} • HAND-WOVEN</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <span class="material-symbols-outlined" style="font-size:16px;">star</span>
          <span>${p.rating} (Atelier Verified)</span>
        </div>
        <div class="product-price">${p.price.toLocaleString()} ETB</div>
        <button class="product-order-btn" onclick="openOrderModal('${p.name}', ${p.price})">
          Initiate Custom Bespoke Order
        </button>
      </div>
    </div>
  `).join('');
};

window.filterProducts = function(category, btn) {
  window.state.activeFilter = category;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  window.renderProducts();
};

window.setupCarousel = function() {
  const cards = document.querySelectorAll('.spotlight-card');
  const prevBtn = document.getElementById('heroPrevBtn');
  const nextBtn = document.getElementById('heroNextBtn');
  if (!cards.length) return;

  function updateCarousel() {
    cards.forEach((card, index) => {
      card.classList.remove('active', 'next', 'prev');
      if (index === window.state.currentCardIndex) {
        card.classList.add('active');
      } else if (index === (window.state.currentCardIndex + 1) % cards.length) {
        card.classList.add('next');
      } else {
        card.classList.add('prev');
      }
    });
  }

  if (prevBtn) prevBtn.onclick = () => {
    window.state.currentCardIndex = (window.state.currentCardIndex - 1 + cards.length) % cards.length;
    updateCarousel();
  };

  if (nextBtn) nextBtn.onclick = () => {
    window.state.currentCardIndex = (window.state.currentCardIndex + 1) % cards.length;
    updateCarousel();
  };
};

window.setupScrollEffects = function() {
  const header = document.getElementById('siteHeader');
  window.onscroll = () => {
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  };
};

window.handleOrderSubmit = function(e) {
  if (e) e.preventDefault();
  const name = document.getElementById('orderNameInput').value;
  const phone = document.getElementById('orderPhoneInput').value;
  const garment = document.getElementById('orderGarmentName').value;
  const newId = `MT-${Math.floor(1000 + Math.random() * 9000)}`;

  window.state.orders.unshift({
    id: newId,
    clientName: name,
    phone: phone,
    garment: garment,
    category: 'custom',
    price: 18500,
    stage: 'Cutting',
    measurements: { custom: 'Standard Tailoring' },
    pattern: 'Royal Chevron',
    weaver: 'Master Kassahun',
    designer: 'Elena M.',
    tailorStatus: 'Queue Assigned',
    embroiderProgress: 0,
    fertStatus: 'Pending',
    qcStatus: 'Pending',
    date: new Date().toISOString().split('T')[0]
  });

  const formBox = document.getElementById('orderFormContainer');
  if (formBox) formBox.style.display = 'none';

  const receipt = document.getElementById('orderReceiptContainer');
  if (receipt) {
    receipt.style.display = 'block';
    receipt.innerHTML = `
      <div style="text-align:center; padding: 1.5rem 0;">
        <span class="material-symbols-outlined" style="font-size:60px; color:#3B6B56;">check_circle</span>
        <h3 class="dialog-title" style="margin-top:0.5rem;">Royal Order Confirmed!</h3>
        <p style="color:#55685F; font-size:0.9rem;">Thank you ${name}. Your bespoke order has been sent to our master tailors.</p>
        
        <div style="background:#EAEFE9; border:1px solid #3B6B56; border-radius:12px; padding:1.2rem; margin:1.5rem 0; text-align:left;">
          <div style="font-size:0.75rem; color:#3B6B56; font-weight:800;">ORDER TRACKING NUMBER</div>
          <div style="font-family:var(--font-display); font-size:1.8rem; font-weight:800; color:#1F2D26;">${newId}</div>
          <div style="font-size:0.8rem; color:#55685F; margin-top:0.5rem;">Garment: ${garment}</div>
        </div>

        <button type="button" class="cta-btn-gold" style="width:100%; justify-content:center;" onclick="closeOrderModal()">
          Done & Track Status
        </button>
      </div>
    `;
  }
};

window.handleTrackSearch = function(e) {
  if (e) e.preventDefault();
  const query = document.getElementById('trackInput').value.trim().toUpperCase();
  const found = window.state.orders.find(o => o.id === query);
  const resultBox = document.getElementById('trackResultBox');

  if (!resultBox) return;

  if (found) {
    resultBox.innerHTML = `
      <div style="background:#F3F7F2; border:1px solid #3B6B56; border-radius:14px; padding:1.2rem; margin-top:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <span class="status-badge badge-${found.stage.toLowerCase().replace(/\s+/g, '')}">${found.stage}</span>
            <h4 style="font-family:var(--font-display); font-size:1.2rem; color:#1F2D26; margin-top:0.4rem;">${found.garment}</h4>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.7rem; color:#3B6B56; font-weight:800;">CLIENT</div>
            <div style="font-size:0.9rem; color:#1F2D26;">${found.clientName}</div>
          </div>
        </div>
        <div style="margin-top:1rem; border-top:1px dashed rgba(59,107,86,0.3); padding-top:0.8rem; font-size:0.8rem; color:#55685F;">
          <div>Weaver: ${found.weaver} | Designer: ${found.designer}</div>
          <div>Pattern: ${found.pattern}</div>
          <div>QC Status: <strong style="color:#3B6B56;">${found.qcStatus}</strong></div>
        </div>
      </div>
    `;
  } else {
    resultBox.innerHTML = `
      <div style="color:#3B6B56; font-size:0.85rem; text-align:center; padding:1rem; margin-top:1rem; background:rgba(59,107,86,0.1); border-radius:10px;">
        Order ID "${query}" not found. Try MT-9821 or MT-4402.
      </div>
    `;
  }
};

window.renderDashboardContent = function() {
  const area = document.getElementById('dashboardContentArea');
  if (!area) return;

  const role = window.state.currentRole;

  if (role === 'admin') {
    window.renderAdminDashboard(area);
  } else if (role === 'tailor') {
    window.renderTailorDashboard(area);
  } else if (role === 'designer') {
    window.renderDesignerDashboard(area);
  } else if (role === 'embroider') {
    window.renderEmbroiderDashboard(area);
  } else if (role === 'fert') {
    window.renderFertDashboard(area);
  } else if (role === 'inspection') {
    window.renderInspectionDashboard(area);
  }
};

window.renderAdminDashboard = function(container) {
  const totalRevenue = window.state.orders.reduce((acc, o) => acc + o.price, 0);
  const activeOrdersCount = window.state.orders.length;

  container.innerHTML = `
    <div class="dash-kpi-grid">
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Total Atelier Revenue</div>
        <div class="dash-kpi-val">${totalRevenue.toLocaleString()} ETB</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Active Garment Orders</div>
        <div class="dash-kpi-val">${activeOrdersCount} Pieces</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Master Weavers</div>
        <div class="dash-kpi-val">12 Weavers Active</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Quality Audit Pass Rate</div>
        <div class="dash-kpi-val">99.4% Pass</div>
      </div>
    </div>

    <div style="background:#F3F7F2; border:1px solid #3B6B56; border-radius:16px; padding:1.5rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
        <h3 style="font-family:var(--font-display); font-size:1.3rem; color:#1F2D26;">Master Garment Pipeline</h3>
        <button type="button" class="cta-btn-gold" style="padding:0.4rem 0.9rem; font-size:0.75rem;" onclick="openOrderModal()">
          + Add New Client Order
        </button>
      </div>

      <table class="dash-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Client</th>
            <th>Garment Piece</th>
            <th>Master Weaver</th>
            <th>Current Stage</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${window.state.orders.map(o => `
            <tr>
              <td><strong>${o.id}</strong></td>
              <td>${o.clientName}<br><span style="font-size:0.7rem; color:#55685F;">${o.phone}</span></td>
              <td>${o.garment}</td>
              <td>${o.weaver}</td>
              <td><span class="status-badge badge-${o.stage.toLowerCase().replace(/\s+/g, '')}">${o.stage}</span></td>
              <td>${o.price.toLocaleString()} ETB</td>
              <td>
                <select class="form-select" style="padding:0.3rem; font-size:0.75rem; margin:0;" onchange="updateOrderStage('${o.id}', this.value)">
                  <option value="Cutting" ${o.stage === 'Cutting' ? 'selected' : ''}>Cutting</option>
                  <option value="Weaving" ${o.stage === 'Weaving' ? 'selected' : ''}>Weaving</option>
                  <option value="Embroidering" ${o.stage === 'Embroidering' ? 'selected' : ''}>Embroidering</option>
                  <option value="Finishing" ${o.stage === 'Finishing' ? 'selected' : ''}>Finishing</option>
                  <option value="Quality Inspection" ${o.stage === 'Quality Inspection' ? 'selected' : ''}>Inspection</option>
                  <option value="Ready for Dispatch" ${o.stage === 'Ready for Dispatch' ? 'selected' : ''}>Dispatch Ready</option>
                </select>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
};

window.renderTailorDashboard = function(container) {
  container.innerHTML = `
    <div class="dash-kpi-grid">
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Cutting Workstation</div>
        <div class="dash-kpi-val">3 Garments Waiting</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Stitching Accuracy</div>
        <div class="dash-kpi-val">100% Precision</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">High-Altitude Cotton</div>
        <div class="dash-kpi-val">45 Bolts Ready</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Daily Completed</div>
        <div class="dash-kpi-val">4 Pieces Done</div>
      </div>
    </div>

    <div style="background:#F3F7F2; border:1px solid #3B6B56; border-radius:16px; padding:1.5rem;">
      <h3 style="font-family:var(--font-display); font-size:1.3rem; color:#1F2D26; margin-bottom:1rem;">
        ✂️ Tailor Cutting Specs & Body Measurements
      </h3>

      <table class="dash-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Client</th>
            <th>Garment</th>
            <th>Body Measurements</th>
            <th>Tailor Cutting Status</th>
            <th>Action Toggle</th>
          </tr>
        </thead>
        <tbody>
          ${window.state.orders.map(o => `
            <tr>
              <td><strong>${o.id}</strong></td>
              <td>${o.clientName}</td>
              <td>${o.garment}</td>
              <td>
                <span style="font-size:0.75rem; color:#3B6B56;">
                  ${Object.entries(o.measurements).map(([k, v]) => `${k.toUpperCase()}: ${v}`).join(' | ')}
                </span>
              </td>
              <td><span style="color:#55685F;">${o.tailorStatus}</span></td>
              <td>
                <button type="button" class="cta-btn-gold" style="padding:0.35rem 0.8rem; font-size:0.7rem;" onclick="markTailorDone('${o.id}')">
                  Mark Cutting/Stitching Done
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
};

window.renderDesignerDashboard = function(container) {
  container.innerHTML = `
    <div class="dash-kpi-grid">
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Custom Sketches</div>
        <div class="dash-kpi-val">8 Sketches Active</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Gold Leaf Threads</div>
        <div class="dash-kpi-val">24K Pure Imperial</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Client Approvals</div>
        <div class="dash-kpi-val">95% Approved</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Silk Palette</div>
        <div class="dash-kpi-val">16 Shaded Spools</div>
      </div>
    </div>

    <div style="background:#F3F7F2; border:1px solid #3B6B56; border-radius:16px; padding:1.5rem;">
      <h3 style="font-family:var(--font-display); font-size:1.3rem; color:#1F2D26; margin-bottom:1rem;">
        🎨 Designer Atelier Pattern & Motif Approvals
      </h3>

      <table class="dash-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Client</th>
            <th>Requested Garment</th>
            <th>Woven Tibeb Motif Pattern</th>
            <th>Designer</th>
            <th>Design Status</th>
          </tr>
        </thead>
        <tbody>
          ${window.state.orders.map(o => `
            <tr>
              <td><strong>${o.id}</strong></td>
              <td>${o.clientName}</td>
              <td>${o.garment}</td>
              <td><span style="color:#3B6B56; font-weight:700;">${o.pattern}</span></td>
              <td>${o.designer}</td>
              <td>
                <button type="button" class="pill-btn-outline" style="padding:0.3rem 0.7rem; font-size:0.7rem;" onclick="alert('Motif pattern sketch approved by Designer!')">
                  Approve Motif Sketch
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
};

window.renderEmbroiderDashboard = function(container) {
  container.innerHTML = `
    <div class="dash-kpi-grid">
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Hand Loom Station</div>
        <div class="dash-kpi-val">5 Looms Active</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Thread Density</div>
        <div class="dash-kpi-val">400 Threads/inch</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Gold Leaf Spools</div>
        <div class="dash-kpi-val">18 Spools Loaded</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Master Weavers</div>
        <div class="dash-kpi-val">Haile & Kassahun</div>
      </div>
    </div>

    <div style="background:#F3F7F2; border:1px solid #3B6B56; border-radius:16px; padding:1.5rem;">
      <h3 style="font-family:var(--font-display); font-size:1.3rem; color:#1F2D26; margin-bottom:1rem;">
        🪡 Hand-Woven Tibeb Embroidery & Gold Thread Station
      </h3>

      <table class="dash-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Garment</th>
            <th>Woven Pattern</th>
            <th>Embroidery Progress</th>
            <th>Weaver</th>
            <th>Update Progress</th>
          </tr>
        </thead>
        <tbody>
          ${window.state.orders.map(o => `
            <tr>
              <td><strong>${o.id}</strong></td>
              <td>${o.garment}</td>
              <td><span style="color:#3B6B56;">${o.pattern}</span></td>
              <td>
                <div style="background:#EAEFE9; border:1px solid #3B6B56; border-radius:99px; height:12px; width:120px; overflow:hidden; display:inline-block; vertical-align:middle;">
                  <div style="background:var(--mint-btn-gradient); height:100%; width:${o.embroiderProgress}%;"></div>
                </div>
                <span style="font-size:0.75rem; margin-left:6px; color:#1F2D26;">${o.embroiderProgress}%</span>
              </td>
              <td>${o.weaver}</td>
              <td>
                <button type="button" class="cta-btn-gold" style="padding:0.35rem 0.8rem; font-size:0.7rem;" onclick="advanceEmbroidery('${o.id}')">
                  + 25% Embroidery Progress
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
};

window.renderFertDashboard = function(container) {
  container.innerHTML = `
    <div class="dash-kpi-grid">
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Steam Press Unit</div>
        <div class="dash-kpi-val">2 Units Ready</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Luxury Boxes</div>
        <div class="dash-kpi-val">60 Boxes Stocked</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Daily Packaged</div>
        <div class="dash-kpi-val">6 Garments Sealed</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Dispatch Station</div>
        <div class="dash-kpi-val">DHL / Local Express</div>
      </div>
    </div>

    <div style="background:#F3F7F2; border:1px solid #3B6B56; border-radius:16px; padding:1.5rem;">
      <h3 style="font-family:var(--font-display); font-size:1.3rem; color:#1F2D26; margin-bottom:1rem;">
        📦 Fert (Finishing, Ironing & Luxury Packaging Station)
      </h3>

      <table class="dash-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Client Name</th>
            <th>Garment</th>
            <th>Finishing Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${window.state.orders.map(o => `
            <tr>
              <td><strong>${o.id}</strong></td>
              <td>${o.clientName}</td>
              <td>${o.garment}</td>
              <td><span style="color:#1976D2; font-weight:700;">${o.fertStatus}</span></td>
              <td>
                <button type="button" class="cta-btn-gold" style="padding:0.35rem 0.8rem; font-size:0.7rem;" onclick="markFertComplete('${o.id}')">
                  Mark Steam Pressed & Boxed
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
};

window.renderInspectionDashboard = function(container) {
  container.innerHTML = `
    <div class="dash-kpi-grid">
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">QC Audit Queue</div>
        <div class="dash-kpi-val">2 Pieces Waiting</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Pass Tolerance</div>
        <div class="dash-kpi-val">±0.5 cm Strict</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Passed Today</div>
        <div class="dash-kpi-val">5 Garments Audit PASSED</div>
      </div>
      <div class="dash-kpi-card">
        <div class="dash-kpi-lbl">Defect Rate</div>
        <div class="dash-kpi-val">0.0% Zero Defect</div>
      </div>
    </div>

    <div style="background:#F3F7F2; border:1px solid #3B6B56; border-radius:16px; padding:1.5rem;">
      <h3 style="font-family:var(--font-display); font-size:1.3rem; color:#1F2D26; margin-bottom:1rem;">
        🔍 Quality Assurance & Master Inspection Audit
      </h3>

      <table class="dash-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Garment</th>
            <th>Tailor</th>
            <th>QC Status Audit</th>
            <th>Quality Stamp</th>
          </tr>
        </thead>
        <tbody>
          ${window.state.orders.map(o => `
            <tr>
              <td><strong>${o.id}</strong></td>
              <td>${o.garment}</td>
              <td>Master Kassahun / Haile</td>
              <td><span style="color:#8E24AA; font-weight:700;">${o.qcStatus}</span></td>
              <td>
                <button type="button" class="cta-btn-gold" style="padding:0.35rem 0.8rem; font-size:0.7rem; background:linear-gradient(135deg, #4CAF50, #2E7D32);" onclick="approveQC('${o.id}')">
                  ✓ Stamp PASSED (Grade A+)
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
};

window.updateOrderStage = function(id, newStage) {
  const order = window.state.orders.find(o => o.id === id);
  if (order) {
    order.stage = newStage;
    window.renderDashboardContent();
  }
};

window.markTailorDone = function(id) {
  const order = window.state.orders.find(o => o.id === id);
  if (order) {
    order.tailorStatus = 'Stitching & Edging Completed';
    order.stage = 'Weaving';
    window.renderDashboardContent();
  }
};

window.advanceEmbroidery = function(id) {
  const order = window.state.orders.find(o => o.id === id);
  if (order) {
    order.embroiderProgress = Math.min(100, order.embroiderProgress + 25);
    if (order.embroiderProgress === 100) order.stage = 'Finishing';
    window.renderDashboardContent();
  }
};

window.markFertComplete = function(id) {
  const order = window.state.orders.find(o => o.id === id);
  if (order) {
    order.fertStatus = 'Luxury Box Sealed & Labelled';
    order.stage = 'Quality Inspection';
    window.renderDashboardContent();
  }
};

window.approveQC = function(id) {
  const order = window.state.orders.find(o => o.id === id);
  if (order) {
    order.qcStatus = 'PASSED (Grade A+ Certified)';
    order.stage = 'Ready for Dispatch';
    window.renderDashboardContent();
  }
};

// --- DOM Init Event ---
document.addEventListener('DOMContentLoaded', () => {
  window.renderProducts();
  window.setupCarousel();
  window.setupScrollEffects();

  const signInBtn = document.getElementById('signInBtn');
  if (signInBtn) {
    signInBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      window.openAuthModal(e);
    });
  }
});

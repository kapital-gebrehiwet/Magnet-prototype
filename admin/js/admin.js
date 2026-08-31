/* Magnet Tibeb Admin SPA — UI only (mock data) */
(function () {
  const M = () => window.AdminMock;
  const L = () => window.MtLocations;

  const state = {
    view: 'dashboard',
    activeLocation: 'all',
    ordersFilter: 'all',
    ordersSearch: '',
    staffTab: 'members',
    reportType: 'orders',
    collectionCategory: 'all',
    collectionSearch: '',
    storePanel: null,
    showStaffForm: false,
    showCollectionForm: false,
    collectionStatus: 'available',
    showOrderId: null,
    lang: 'EN',
    notifOpen: false,
    createMode: null, // 'walkin' | 'informal' | null
    walkInSource: 'collection',
    walkInGender: 'female',
    walkInCollectionId: 1,
    walkInWorkflow: 'full',
    confirm: null
  };

  function activeLocation() { return state.activeLocation || L().ALL; }

  function filterByLoc(items) {
    const loc = activeLocation();
    if (loc === L().ALL) return items;
    return items.filter((i) => i.location_id === loc || i.location_id === 'all');
  }

  function locBadge(id) {
    if (!id || id === 'all') return '';
    return `<span class="loc-badge">${L().label(id)}</span>`;
  }

  function locScopeLabel() {
    const loc = activeLocation();
    if (loc === L().ALL) return 'All locations';
    const g = L().get(loc);
    return g ? g.name : loc;
  }

  function ordersForScope() { return filterByLoc(M().orders); }

  function staffForScope() { return filterByLoc(M().staff); }

  function computePipeline(orders) {
    return {
      pending: orders.filter((o) => o.status === 'pending').length,
      quoted: orders.filter((o) => o.status === 'quoted').length,
      approved: orders.filter((o) => o.status === 'approved').length,
      in_production: orders.filter((o) => o.status === 'in_production').length,
      completed: orders.filter((o) => o.status === 'completed').length
    };
  }

  function computeAttention(orders, items) {
    return {
      pending_payments: orders.filter((o) => o.status === 'pending' && !o.is_remaining_paid).length,
      zero_stock: items.filter((i) => i.status === 'out_of_stock').length,
      unassigned_production: orders.filter((o) => o.status === 'in_production' && !o.all_assignments_accepted).length
    };
  }

  function computeStaffCounts(staff) {
    const active = staff.filter((s) => s.status === 'active');
    const byRole = {};
    staff.forEach((s) => { byRole[s.role] = (byRole[s.role] || 0) + 1; });
    return {
      total: staff.length,
      active: active.length,
      inactive: staff.filter((s) => s.status === 'inactive').length,
      by_role: byRole
    };
  }

  function etb(n) {
    const v = Number(n);
    if (Number.isNaN(v) || v === 0 && n === 0) return v === 0 ? '0 ETB' : '—';
    return v.toLocaleString('en-ET') + ' ETB';
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function setView(view, opts) {
    state.view = view;
    state.createMode = null;
    if (opts && opts.orderId != null) state.showOrderId = opts.orderId;
    if (opts && opts.filter) state.ordersFilter = opts.filter;
    if (view !== 'order-show') state.showOrderId = null;
    closeSidebar();
    render();
  }

  function openSidebar() {
    $('#adminSidebar').classList.add('open');
    $('#sidebarOverlay').classList.add('open');
  }
  function closeSidebar() {
    $('#adminSidebar').classList.remove('open');
    $('#sidebarOverlay').classList.remove('open');
  }

  function navActive(key) {
    const map = {
      dashboard: 'dashboard',
      orders: 'orders',
      'order-show': 'orders',
      'order-create': 'orders',
      reports: 'reports',
      collections: 'collections',
      store: 'store',
      staff: 'staff',
      settings: 'settings'
    };
    return map[state.view] === key;
  }

  /* —— Shell —— */
  function renderShellChrome() {
    $all('.admin-nav-link[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', navActive(btn.dataset.nav));
    });
    const titles = {
      dashboard: 'Dashboard',
      orders: 'Orders',
      'order-show': 'Order detail',
      'order-create': state.createMode === 'informal' ? 'Informal order' : 'Walk-in fitting',
      reports: 'Reports',
      collections: 'Collections',
      store: 'Store',
      staff: 'Staff',
      settings: 'Settings'
    };
    const t = $('#headerTitle');
    if (t) t.textContent = titles[state.view] || 'Admin';
    $('#langPillLabel').textContent = state.lang;
    const panel = $('#notifPanel');
    if (panel) panel.classList.toggle('open', state.notifOpen);

    const locSel = $('#adminLocationSelect');
    if (locSel && locSel.options.length === 0) {
      locSel.innerHTML = L().optionsHtml(activeLocation(), true);
    } else if (locSel) {
      locSel.value = activeLocation();
    }
  }

  function render() {
    renderShellChrome();
    const root = $('#viewRoot');
    if (!root) return;

    if (state.view === 'dashboard') root.innerHTML = viewDashboard();
    else if (state.view === 'orders') root.innerHTML = viewOrders();
    else if (state.view === 'order-show') root.innerHTML = viewOrderShow();
    else if (state.view === 'order-create') root.innerHTML = viewOrderCreate();
    else if (state.view === 'reports') root.innerHTML = viewReports();
    else if (state.view === 'collections') root.innerHTML = viewCollections();
    else if (state.view === 'store') root.innerHTML = viewStore();
    else if (state.view === 'staff') root.innerHTML = viewStaff();
    else if (state.view === 'settings') root.innerHTML = viewSettings();
    else root.innerHTML = viewDashboard();

    bindViewEvents(root);
  }

  function pageHeader(title, subtitle, actionsHtml) {
    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">${title}</h2>
          ${subtitle ? `<div class="page-subtitle">${subtitle}</div>` : ''}
        </div>
        ${actionsHtml ? `<div class="flex gap-2 wrap">${actionsHtml}</div>` : ''}
      </div>`;
  }

  function emptyState(icon, title, desc) {
    return `
      <div class="empty-state">
        <span class="material-symbols-outlined">${icon}</span>
        <h4>${title}</h4>
        ${desc ? `<p>${desc}</p>` : ''}
      </div>`;
  }

  function badgeStatus(status, label) {
    return `<span class="badge badge-${status}">${label || status}</span>`;
  }
  function badgeType(type, label) {
    return `<span class="badge badge-type-${type}">${label || type}</span>`;
  }

  /* —— Dashboard —— */
  function viewDashboard() {
    const m = M();
    const orders = ordersForScope();
    const items = filterByLoc(m.itemTypes);
    const att = computeAttention(orders, items);
    const pipe = computePipeline(orders);
    const sc = computeStaffCounts(staffForScope());

    const upcomingFittings = m.upcomingFittings.filter((f) => orders.some((o) => o.id === f.id));
    const recentOrders = m.recentOrders.filter((ro) => orders.some((o) => o.id === ro.id));

    const pipeSteps = [
      { key: 'pending', label: 'Pending', value: pipe.pending, warn: true },
      { key: 'quoted', label: 'Quoted', value: pipe.quoted },
      { key: 'approved', label: 'Approved', value: pipe.approved },
      { key: 'in_production', label: 'In production', value: pipe.in_production },
      { key: 'completed', label: 'Completed', value: pipe.completed }
    ];

    return `
      <div class="space-y">
        ${pageHeader('Admin Dashboard', locScopeLabel() + ' — orders, payments, fittings, and stock that need attention today',
          `<button type="button" class="btn-primary" data-go="orders"><span class="material-symbols-outlined">shopping_bag</span> View Orders</button>`)}

        <section>
          <h3 class="section-title">Needs attention</h3>
          <div class="stat-grid cols-3">
            <button type="button" class="stat-card tone-warning ${att.pending_payments > 0 ? 'is-active' : ''}" data-go="orders" data-filter="pending">
              <span class="material-symbols-outlined stat-icon">payments</span>
              <div class="stat-label">Pending payments<div class="stat-hint">Awaiting review</div></div>
              <span class="stat-value">${att.pending_payments}</span>
            </button>
            <button type="button" class="stat-card tone-danger ${att.zero_stock > 0 ? 'is-active' : ''}" data-go="store">
              <span class="material-symbols-outlined stat-icon">inventory_2</span>
              <div class="stat-label">Out of stock<div class="stat-hint">Restock needed</div></div>
              <span class="stat-value">${att.zero_stock}</span>
            </button>
            <button type="button" class="stat-card tone-warning ${att.unassigned_production > 0 ? 'is-active' : ''}" data-go="orders" data-filter="in_production">
              <span class="material-symbols-outlined stat-icon">engineering</span>
              <div class="stat-label">Unassigned production<div class="stat-hint">Needs staff</div></div>
              <span class="stat-value">${att.unassigned_production}</span>
            </button>
          </div>
        </section>

        <section>
          <h3 class="section-title">Order pipeline</h3>
          <div class="pipeline-strip">
            <div class="pipeline-strip-inner">
              ${pipeSteps.map((s) => `
                <button type="button" class="pipeline-step" data-go="orders" data-filter="${s.key}">
                  <span class="lbl">${s.label}</span>
                  <span class="val ${s.warn ? 'warn' : ''}">${s.value}</span>
                </button>`).join('')}
            </div>
          </div>
        </section>

        <div class="grid-2">
          <section class="panel">
            <div class="panel-head"><h3>Upcoming fittings</h3></div>
            ${upcomingFittings.length === 0 ? emptyState('event_available', 'No upcoming fittings') :
              upcomingFittings.map((f) => `
                <button type="button" class="list-row" data-show-order="${f.id}">
                  <div>
                    <div class="title truncate">${f.customer_name}</div>
                    <div class="meta">${f.order_code} · ${f.status_label}</div>
                  </div>
                  <div class="side">${f.scheduled_at}</div>
                </button>`).join('')}
          </section>
          <section class="panel">
            <div class="panel-head"><h3>Needs action</h3></div>
            ${recentOrders.map((o) => `
              <button type="button" class="list-row" data-show-order="${o.id}">
                <div>
                  <div class="title truncate">${o.customer_name}</div>
                  <div class="meta">${o.order_code} · ${o.type_label}</div>
                </div>
                <div class="side warn">${o.status_label}</div>
              </button>`).join('')}
          </section>
        </div>

        <section>
          <div class="flex-between wrap gap-2 mb-3">
            <h3 class="section-title" style="margin:0">Staff overview</h3>
            <button type="button" class="btn-ghost" data-go="staff">Manage staff</button>
          </div>
          <div class="stat-grid cols-3 mb-3">
            <div class="stat-card" style="cursor:default">
              <span class="material-symbols-outlined stat-icon">groups</span>
              <div class="stat-label">Total staff</div>
              <span class="stat-value">${sc.total}</span>
            </div>
            <div class="stat-card tone-success" style="cursor:default">
              <span class="material-symbols-outlined stat-icon">check_circle</span>
              <div class="stat-label">Active</div>
              <span class="stat-value">${sc.active}</span>
            </div>
            <div class="stat-card" style="cursor:default">
              <span class="material-symbols-outlined stat-icon">pause_circle</span>
              <div class="stat-label">Inactive</div>
              <span class="stat-value">${sc.inactive}</span>
            </div>
          </div>
          <p class="text-xs muted mb-2" style="letter-spacing:0.14em;text-transform:uppercase;font-weight:700">By role</p>
          <div class="role-cards">
            ${[
              ['admin', 'Admins'], ['tailor', 'Tailors'], ['embroider', 'Embroiderers'], ['fert', 'Ferts']
            ].map(([k, label]) => `
              <button type="button" class="role-card" data-go="staff">
                <span class="lbl">${label}</span>
                <span class="val">${sc.by_role[k] || 0}</span>
              </button>`).join('')}
          </div>
        </section>
      </div>`;
  }

  /* —— Orders —— */
  function orderCounts(orders) {
    return {
      total: orders.length,
      pending: orders.filter((o) => o.status === 'pending').length,
      quoted: orders.filter((o) => o.status === 'quoted').length,
      approved: orders.filter((o) => o.status === 'approved').length,
      in_production: orders.filter((o) => o.status === 'in_production').length,
      inspection_completed: orders.filter((o) => o.status === 'inspection_completed').length,
      completed: orders.filter((o) => o.status === 'completed').length,
      rejected: orders.filter((o) => o.status === 'rejected').length
    };
  }

  function viewOrders() {
    const orders = ordersForScope();
    const c = orderCounts(orders);
    const filter = state.ordersFilter;
    const search = (state.ordersSearch || '').toLowerCase();
    const filtered = orders.filter((o) => {
      const okStatus = filter === 'all' || o.status === filter;
      const okSearch = !search ||
        o.order_code.toLowerCase().includes(search) ||
        o.customer_name.toLowerCase().includes(search) ||
        o.garment.toLowerCase().includes(search) ||
        o.customer_phone.includes(search);
      return okStatus && okSearch;
    });

    const cards = [
      ['all', 'Total orders', c.total, 'shopping_bag', ''],
      ['pending', 'Pending', c.pending, 'schedule', 'tone-warning'],
      ['quoted', 'Quoted', c.quoted, 'request_quote', ''],
      ['approved', 'Approved', c.approved, 'check_circle', 'tone-success'],
      ['in_production', 'In production', c.in_production, 'engineering', ''],
      ['inspection_completed', 'Inspection done', c.inspection_completed, 'fact_check', ''],
      ['completed', 'Completed', c.completed, 'task_alt', 'tone-success'],
      ['rejected', 'Rejected', c.rejected, 'cancel', 'tone-danger']
    ];

    return `
      <div>
        ${pageHeader('Order Management', locScopeLabel() + ' — track inquiries, production steps, and completed outfits',
          `<button type="button" class="btn-outline" data-create="informal"><span class="material-symbols-outlined">edit_note</span> Informal</button>
           <button type="button" class="btn-primary" data-create="walkin"><span class="material-symbols-outlined">person_add</span> Walk-in fitting</button>`)}

        <div class="stat-grid cols-8 mb-4">
          ${cards.map(([key, label, val, icon, tone]) => `
            <button type="button" class="stat-card ${tone} ${filter === key ? 'is-active' : ''}" data-orders-filter="${key}">
              <span class="material-symbols-outlined stat-icon">${icon}</span>
              <div class="stat-label">${label}</div>
              <span class="stat-value">${val}</span>
            </button>`).join('')}
        </div>

        <div class="filter-bar">
          <div class="filter-search">
            <span class="material-symbols-outlined">search</span>
            <input type="search" id="ordersSearchInput" placeholder="Search order code, customer, phone, garment…" value="${state.ordersSearch || ''}">
          </div>
          <span class="text-xs muted">Showing ${filtered.length} of ${orders.length}</span>
        </div>

        <div class="panel">
          <div class="panel-head flex-between">
            <h3>Orders directory</h3>
            <span class="text-xs muted" style="letter-spacing:0.12em;text-transform:uppercase;font-weight:800">${filtered.length} orders</span>
          </div>
          ${filtered.length === 0 ? emptyState('receipt_long', 'No orders found', 'Try another filter or search.') :
            filtered.map((o) => `
              <div class="order-row" data-show-order="${o.id}">
                <div class="order-row-main">
                  <img class="order-thumb" src="${o.image_url}" alt="">
                  <div style="min-width:0">
                    <div class="order-meta-line">
                      <span class="order-code">${o.order_code}</span>
                      ${locBadge(o.location_id)}
                      ${badgeType(o.type, o.type_label)}
                      ${badgeStatus(o.status, o.status_label)}
                    </div>
                    <div class="order-client">${o.customer_name} <span>· ${o.garment}</span></div>
                    <div class="order-sub"><strong>${etb(o.total_price)}</strong> · ${o.customer_phone} · ${o.created_at}</div>
                  </div>
                </div>
                <div class="order-actions">
                  <span class="step-pill ${o.step_kind}">
                    <span class="material-symbols-outlined" style="font-size:14px">${o.step_kind === 'completed' ? 'check_circle' : o.step_kind === 'payment' ? 'payments' : o.step_kind === 'acceptance' ? 'handshake' : 'progress_activity'}</span>
                    ${o.current_step_label}
                  </span>
                  <button type="button" class="btn-outline btn-sm" data-show-order="${o.id}">View</button>
                </div>
              </div>`).join('')}
        </div>
      </div>`;
  }

  /* —— Order show —— */
  function viewOrderShow() {
    const o = ordersForScope().find((x) => x.id === state.showOrderId) || ordersForScope()[0];
    if (!o) return viewOrders();
    const gender = o.gender || 'female';
    const measures = M().measurementsDemo[gender] || {};
    const workshop = o.type !== 'ready_made';
    const steps = workshop
      ? ['Pending', 'Quoted', 'Approved', 'In production', 'Inspection', 'Completed']
      : ['Pending', 'Approved', 'Completed'];
    const statusIndex = {
      pending: 0, quoted: 1, approved: workshop ? 2 : 1,
      in_production: 3, inspection_completed: 4, completed: workshop ? 5 : 2, rejected: -1
    };
    const cur = statusIndex[o.status] ?? 0;

    return `
      <div>
        <button type="button" class="back-link" data-go="orders"><span class="material-symbols-outlined">arrow_back</span> Back to orders</button>
        <div class="page-header">
          <div>
            <div class="flex gap-2 wrap mb-2">
              ${locBadge(o.location_id)}
              ${badgeType(o.type, o.type_label)}
              ${badgeStatus(o.status, o.status_label)}
            </div>
            <h2 class="page-title">${o.order_code}</h2>
            <div class="page-subtitle">Placed ${o.created_at}</div>
          </div>
          <div class="flex gap-2 wrap">
            <button type="button" class="btn-outline" data-toast="PDF preview only (UI mock)"><span class="material-symbols-outlined">picture_as_pdf</span> PDF</button>
            ${o.status === 'pending' && o.type === 'custom' ? `<button type="button" class="btn-primary" data-toast="Quote sent (UI mock)">Send quote</button>` : ''}
            ${o.status === 'pending' && o.type === 'ready_made' ? `<button type="button" class="btn-primary" data-toast="Order approved (UI mock)">Approve</button>` : ''}
            ${o.step_kind === 'payment' ? `<button type="button" class="btn-primary" data-toast="Remaining payment collected (UI mock)">Collect remaining</button>` : ''}
          </div>
        </div>

        <div class="status-strip">
          ${steps.map((label, i) => `
            <div class="status-step ${i < cur ? 'done' : ''} ${i === cur ? 'current' : ''}">
              <div class="num">${i + 1}. ${label}</div>
            </div>`).join('')}
        </div>

        <div class="show-layout">
          <div>
            <div class="panel mb-4" style="padding:1rem">
              <div class="flex gap-3 wrap">
                <img src="${o.image_url}" alt="" style="width:120px;height:120px;object-fit:cover;border:1px solid var(--outline-variant)">
                <div>
                  <h3 style="font-family:var(--font-display);font-size:1.25rem">${o.garment}</h3>
                  <p class="text-sm muted mt-1">${o.category_label} · Qty ${o.quantity}</p>
                  <p class="text-sm mt-2">${o.customer_name} · <span class="mono">${o.customer_phone}</span></p>
                </div>
              </div>
            </div>

            <div class="collapsible open" data-collapsible>
              <button type="button" class="collapsible-head">Customer details <span class="material-symbols-outlined">expand_more</span></button>
              <div class="collapsible-body">
                <div class="form-grid cols-2">
                  <div class="field"><label class="field-label">Name</label><input class="input" value="${o.customer_name}"></div>
                  <div class="field"><label class="field-label">Phone</label><input class="input mono" value="${o.customer_phone}"></div>
                  <div class="field"><label class="field-label">Gender</label><input class="input" value="${gender}" readonly></div>
                  <div class="field"><label class="field-label">Notes</label><textarea class="textarea" placeholder="Admin notes…">Preferred Saturday fitting.</textarea></div>
                </div>
              </div>
            </div>

            ${workshop ? `
            <div class="collapsible open" data-collapsible>
              <button type="button" class="collapsible-head">Measurements <span class="material-symbols-outlined">expand_more</span></button>
              <div class="collapsible-body">
                <div class="measure-grid">
                  ${Object.keys(measures).map((k) => `
                    <div class="measure-chip"><span class="k">${k.replace(/_/g, ' ')}</span><span class="v">${measures[k]}</span></div>`).join('')}
                </div>
              </div>
            </div>` : ''}

            <div class="collapsible open" data-collapsible>
              <button type="button" class="collapsible-head">Team notes <span class="material-symbols-outlined">expand_more</span></button>
              <div class="collapsible-body">
                <p class="text-sm muted mb-2">UI mock — notes stay local only.</p>
                <textarea class="textarea" placeholder="Write a note for workshop staff…"></textarea>
                <div class="form-actions"><button type="button" class="btn-primary btn-sm" data-toast="Note saved (UI mock)">Add note</button></div>
              </div>
            </div>
          </div>

          <aside>
            <div class="panel mb-4" style="padding:1rem">
              <h3 class="section-title">Payment</h3>
              <dl class="text-sm" style="display:grid;gap:0.5rem">
                <div class="flex-between"><dt class="muted">Total</dt><dd><strong>${etb(o.total_price)}</strong></dd></div>
                <div class="flex-between"><dt class="muted">Down payment</dt><dd>${etb(o.deposit)}</dd></div>
                <div class="flex-between"><dt class="muted">Remaining</dt><dd><strong style="color:var(--ochre-deep)">${etb(Math.max(0, o.total_price - o.deposit))}</strong></dd></div>
                <div class="flex-between"><dt class="muted">Remaining paid</dt><dd>${o.is_remaining_paid ? 'Yes' : 'No'}</dd></div>
              </dl>
              ${o.receipt_url ? `<button type="button" class="btn-outline btn-sm mt-3" data-toast="Receipt lightbox (UI mock)">View receipt</button>` : ''}
            </div>

            ${workshop ? `
            <div class="collapsible open" data-collapsible>
              <button type="button" class="collapsible-head">Assignment <span class="material-symbols-outlined">expand_more</span></button>
              <div class="collapsible-body">
                <div class="field"><label class="field-label">Tailor</label>
                  <select class="select"><option>${o.tailor}</option>${M().tailorOptions.map((x) => `<option>${x.label}</option>`).join('')}</select>
                </div>
                <div class="field"><label class="field-label">Embroiderer</label>
                  <select class="select"><option>${o.embroider}</option>${M().embroiderOptions.map((x) => `<option>${x.label}</option>`).join('')}</select>
                </div>
                <div class="field"><label class="field-label">Fert</label>
                  <select class="select"><option>${o.fert}</option>${M().fertOptions.map((x) => `<option>${x.label}</option>`).join('')}</select>
                </div>
                <p class="text-xs muted">Assignments accepted: ${o.all_assignments_accepted ? 'Yes' : 'Pending'}</p>
              </div>
            </div>

            <div class="collapsible open" data-collapsible>
              <button type="button" class="collapsible-head">Production <span class="material-symbols-outlined">expand_more</span></button>
              <div class="collapsible-body">
                <ul class="text-sm" style="display:grid;gap:0.4rem">
                  <li>${o.is_tailor_done ? '✓' : '○'} Tailor prep</li>
                  <li>${o.is_embroider_done ? '✓' : '○'} Embroider assembling</li>
                  <li>${o.is_fert_done ? '✓' : '○'} Fert finishing</li>
                  <li>${o.is_final_tailor_done ? '✓' : '○'} Final fitting</li>
                  <li>${o.is_inspector_confirmed ? '✓' : '○'} Inspection</li>
                </ul>
                <p class="mt-2"><span class="step-pill ${o.step_kind}">${o.current_step_label}</span></p>
              </div>
            </div>` : `
            <div class="panel" style="padding:1rem">
              <h3 class="section-title">Ready-made</h3>
              <p class="text-sm muted">Update status from the list or approve / reject from the header actions.</p>
              <div class="field mt-3"><label class="field-label">Status</label>
                <select class="select" data-toast-change="Status updated (UI mock)">
                  <option ${o.status==='pending'?'selected':''}>pending</option>
                  <option ${o.status==='approved'?'selected':''}>approved</option>
                  <option ${o.status==='completed'?'selected':''}>completed</option>
                  <option ${o.status==='rejected'?'selected':''}>rejected</option>
                </select>
              </div>
            </div>`}
          </aside>
        </div>

        <div class="sticky-actions">
          <button type="button" class="btn-outline" data-go="orders">Cancel</button>
          <button type="button" class="btn-primary" data-toast="Changes saved (UI mock — no backend)">Save changes</button>
        </div>
      </div>`;
  }

  /* —— Create walk-in / informal —— */
  function viewOrderCreate() {
    const informal = state.createMode === 'informal';
    const cols = M().collections.filter((c) => c.status === 'available');
    const gender = state.walkInGender;
    const schema = M().measurementSchemas[gender] || [];
    const price = (cols.find((c) => c.id === state.walkInCollectionId) || cols[0] || {}).price || 18500;

    return `
      <div>
        <button type="button" class="back-link" data-go="orders"><span class="material-symbols-outlined">arrow_back</span> Back to orders</button>
        ${pageHeader(informal ? 'Create Informal Order' : 'Walk-In Fitting', informal ? 'Quick workshop order without full inquiry flow' : 'Schedule fitting, assign staff, capture measurements')}

        <form id="createOrderForm" class="space-y" onsubmit="return false;">
          <div class="inline-panel">
            <div class="field-label mb-3">Location</div>
            <div class="field" style="max-width:320px">
              <label class="field-label">Boutique *</label>
              <select class="select" id="coLocation" required>
                ${M().locationOptions.map((loc) => `<option value="${loc.value}"${loc.value === (activeLocation() === L().ALL ? 'addis' : activeLocation()) ? ' selected' : ''}>${loc.label}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="inline-panel">
            <div class="field-label mb-2">Garment source</div>
            <div class="segment mb-3" style="max-width:320px">
              <button type="button" class="${state.walkInSource === 'collection' ? 'active' : ''}" data-source="collection">Existing collection</button>
              <button type="button" class="${state.walkInSource === 'design' ? 'active' : ''}" data-source="design">Custom design</button>
            </div>
            ${state.walkInSource === 'collection' ? `
              <div class="collection-pick-grid">
                ${cols.map((c) => `
                  <button type="button" class="collection-pick ${state.walkInCollectionId === c.id ? 'selected' : ''}" data-pick-collection="${c.id}" data-pick-price="${c.price}">
                    <img src="${c.image_url}" alt="">
                    <span>${c.name}</span>
                  </button>`).join('')}
              </div>` : `
              <div class="upload-zone">
                <span class="material-symbols-outlined">cloud_upload</span>
                <div class="text-sm" style="font-weight:700;margin-top:0.35rem">Choose design images</div>
                <div class="text-xs muted">UI mock — files are not uploaded</div>
                <input type="file" accept="image/*" multiple style="margin-top:0.75rem;font-size:0.75rem">
              </div>`}
          </div>

          <div class="form-grid" style="grid-template-columns:1fr;gap:1rem">
            <div class="inline-panel">
              <div class="field-label mb-3">Customer</div>
              <div class="form-grid cols-2">
                <div class="field"><label class="field-label">Full name *</label><input class="input" id="coName" required placeholder="Full name"></div>
                <div class="field"><label class="field-label">Phone *</label><input class="input mono" id="coPhone" required placeholder="+251 …"></div>
                <div class="field">
                  <label class="field-label">Gender *</label>
                  <div class="segment">
                    <button type="button" class="${gender==='female'?'active':''}" data-gender="female">Female</button>
                    <button type="button" class="${gender==='male'?'active':''}" data-gender="male">Male</button>
                  </div>
                </div>
                ${!informal ? `<div class="field"><label class="field-label">Fitting schedule *</label><input class="input" type="datetime-local" id="coSchedule"></div>` : `
                <div class="field"><label class="field-label">Schedule (optional)</label><input class="input" type="datetime-local" id="coSchedule"></div>`}
              </div>
            </div>

            <div class="inline-panel">
              <div class="field-label mb-3">Pricing</div>
              <div class="form-grid cols-3">
                <div class="field"><label class="field-label">Price ${informal ? '*' : ''}</label><input class="input mono" type="number" id="coPrice" value="${price}" min="0"></div>
                <div class="field"><label class="field-label">Down payment</label><input class="input mono" type="number" id="coDeposit" value="${Math.round(price/2)}" min="0"></div>
                <div class="field"><label class="field-label">Remaining</label><input class="input mono" id="coRemaining" value="${etb(Math.round(price/2))}" readonly></div>
              </div>
            </div>
          </div>

          ${informal ? `
          <div class="inline-panel">
            <div class="field-label mb-2">Workflow</div>
            <div class="filter-chips">
              ${M().workflowOptions.map((w) => `
                <button type="button" class="filter-chip ${state.walkInWorkflow === w.value ? 'active' : ''}" data-workflow="${w.value}">${w.label}</button>`).join('')}
            </div>
          </div>` : ''}

          <div class="inline-panel">
            <div class="field-label mb-3">Staff assignment</div>
            <div class="form-grid cols-3">
              <div class="field"><label class="field-label">Tailor</label>
                <select class="select"><option value="">— Optional —</option>${M().tailorOptions.map((x) => `<option>${x.label}</option>`).join('')}</select>
              </div>
              <div class="field"><label class="field-label">Embroiderer</label>
                <select class="select"><option value="">— Optional —</option>${M().embroiderOptions.map((x) => `<option>${x.label}</option>`).join('')}</select>
              </div>
              <div class="field"><label class="field-label">Fert</label>
                <select class="select"><option value="">— Optional —</option>${M().fertOptions.map((x) => `<option>${x.label}</option>`).join('')}</select>
              </div>
            </div>
          </div>

          <div class="inline-panel">
            <div class="field-label mb-3">Measurements ${informal ? '(optional)' : ''}</div>
            <div class="measure-grid">
              ${schema.map((f) => `
                <div class="field" style="margin:0">
                  <label class="field-label">${f.label}</label>
                  <input class="input" placeholder="cm" name="m_${f.key}">
                </div>`).join('')}
            </div>
          </div>

          <div class="inline-panel">
            <div class="field"><label class="field-label">Description & notes</label><textarea class="textarea" placeholder="Fabric, pattern, or staff notes…"></textarea></div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-outline" data-go="orders">Cancel</button>
            <button type="submit" class="btn-primary" id="coSubmit">${informal ? 'Create informal order' : 'Create walk-in'}</button>
          </div>
        </form>
      </div>`;
  }

  /* —— Reports —— */
  function viewReports() {
    const type = state.reportType;
    const data = M().reportData[type];
    const scopedOrders = ordersForScope();
    const scopedItems = filterByLoc(M().itemTypes);

    const summary = { ...data.summary };
    if (type === 'orders') {
      summary.total_orders = scopedOrders.length;
      summary.total_value = scopedOrders.reduce((a, o) => a + (Number(o.total_price) || 0), 0);
      summary.total_remaining = scopedOrders.reduce((a, o) => a + Math.max(0, (Number(o.total_price) || 0) - (Number(o.deposit) || 0)), 0);
    }
    if (type === 'inventory') {
      summary.item_types = scopedItems.length;
      summary.zero_stock = scopedItems.filter((i) => i.status === 'out_of_stock').length;
    }

    const statusCounts = type === 'orders' ? [
      { label: 'Pending', count: scopedOrders.filter((o) => o.status === 'pending').length },
      { label: 'Quoted', count: scopedOrders.filter((o) => o.status === 'quoted').length },
      { label: 'Approved', count: scopedOrders.filter((o) => o.status === 'approved').length },
      { label: 'In Production', count: scopedOrders.filter((o) => o.status === 'in_production').length },
      { label: 'Completed', count: scopedOrders.filter((o) => o.status === 'completed').length },
      { label: 'Rejected', count: scopedOrders.filter((o) => o.status === 'rejected').length }
    ].filter((s) => s.count > 0) : data.statusCounts;

    const moneyKeys = new Set(['total_value', 'total_remaining', 'ready_made_revenue', 'custom_revenue', 'total_revenue', 'total_remaining_outstanding', 'catalog_value']);
    const labels = {
      total_orders: 'Total orders', total_value: 'Total value', total_remaining: 'Remaining',
      total_revenue: 'Total revenue', ready_made_revenue: 'Ready-made revenue', custom_revenue: 'Custom revenue',
      total_remaining_outstanding: 'Outstanding', item_types: 'Item types', zero_stock: 'Zero stock',
      low_stock: 'Low stock', total_collections: 'Collections', listed: 'Listed', catalog_value: 'Catalog value'
    };

    return `
      <div>
        ${pageHeader('Reports', locScopeLabel() + ' — export atelier performance summaries',
          `<button type="button" class="btn-outline" data-toast="PDF download is UI-only"><span class="material-symbols-outlined">picture_as_pdf</span> PDF</button>
           <button type="button" class="btn-primary" data-toast="CSV download is UI-only"><span class="material-symbols-outlined">download</span> CSV</button>`)}

        <div class="tabs">
          ${M().reportTypes.map((t) => `
            <button type="button" class="tab ${type === t.value ? 'active' : ''}" data-report-type="${t.value}">${t.label}</button>`).join('')}
        </div>

        <div class="filter-bar wrap">
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-toast="Date filter (UI mock)">Today</button>
            <button type="button" class="filter-chip active" data-toast="Date filter (UI mock)">Last 7 days</button>
            <button type="button" class="filter-chip" data-toast="Date filter (UI mock)">This month</button>
          </div>
          <div class="flex gap-2 wrap">
            <input class="input" type="date" style="width:auto" data-toast-change="From date (UI mock)">
            <input class="input" type="date" style="width:auto" data-toast-change="To date (UI mock)">
          </div>
        </div>

        <div class="panel mb-4">
          <div class="panel-head"><h3>Summary</h3></div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Metric</th><th>Value</th></tr></thead>
              <tbody>
                ${Object.keys(summary).map((k) => `
                  <tr><td>${labels[k] || k}</td><td><strong>${moneyKeys.has(k) ? etb(summary[k]) : summary[k]}</strong></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        ${statusCounts.length ? `
        <div class="panel mb-4">
          <div class="panel-head"><h3>Status breakdown</h3></div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Status</th><th>Count</th><th>%</th></tr></thead>
              <tbody>
                ${statusCounts.map((s) => {
                  const total = statusCounts.reduce((a, b) => a + b.count, 0) || 1;
                  return `<tr><td>${s.label}</td><td>${s.count}</td><td>${Math.round(s.count / total * 100)}%</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>` : ''}

        <div class="panel">
          <div class="panel-head flex-between">
            <h3>Preview</h3>
            <span class="text-xs muted">${data.preview.length} rows</span>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr>${data.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>
                ${data.preview.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;
  }

  /* —— Collections —— */
  function viewCollections() {
    const cat = state.collectionCategory;
    const q = (state.collectionSearch || '').toLowerCase();
    const list = M().collections.filter((c) => {
      const okCat = cat === 'all' || c.category === cat;
      const okQ = !q || c.name.toLowerCase().includes(q) || (c.name_am && c.name_am.includes(q));
      return okCat && okQ;
    });
    const catOpts = M().categoryOptions.filter((c) => c.value !== 'all');

    return `
      <div>
        ${pageHeader('Collections', 'Atelier catalogue & ready-made pieces',
          state.showCollectionForm
            ? `<button type="button" class="btn-outline" data-collection-form="0">Close form</button>`
            : `<button type="button" class="btn-primary" data-collection-form="1"><span class="material-symbols-outlined">add</span> Add collection</button>`)}

        ${state.showCollectionForm ? `
        <div class="inline-panel mb-4">
          <h3 class="section-title">New collection</h3>
          <form id="addCollectionForm" onsubmit="return false;">
            <div class="form-grid cols-2">
              <div class="field"><label class="field-label">Name *</label><input class="input" id="colName" required placeholder="e.g. Imperial Kemis"></div>
              <div class="field"><label class="field-label">Name (Amharic)</label><input class="input" id="colNameAm" placeholder="ስም በአማርኛ"></div>
              <div class="field"><label class="field-label">Category *</label>
                <select class="select" id="colCategory" required>
                  ${catOpts.map((c) => `<option value="${c.value}">${c.label}</option>`).join('')}
                </select>
              </div>
              <div class="field"><label class="field-label">Price (ETB) *</label><input class="input mono" type="number" id="colPrice" required min="0" value="10000"></div>
            </div>
            <div class="field"><label class="field-label">Description</label><textarea class="textarea" id="colDesc" placeholder="Short catalogue description…"></textarea></div>
            <div class="field"><label class="field-label">Description (Amharic)</label><textarea class="textarea" id="colDescAm" placeholder="መግለጫ…"></textarea></div>
            <div class="field">
              <label class="field-label">Status *</label>
              <div class="segment" style="max-width:280px">
                <button type="button" class="${state.collectionStatus === 'available' ? 'active' : ''}" data-col-status="available">Available</button>
                <button type="button" class="${state.collectionStatus === 'unavailable' ? 'active' : ''}" data-col-status="unavailable">Unavailable</button>
              </div>
            </div>
            <div class="field">
              <label class="field-label">Images</label>
              <div class="upload-zone">
                <span class="material-symbols-outlined">cloud_upload</span>
                <div class="text-sm" style="font-weight:700;margin-top:0.35rem">Choose images</div>
                <div class="text-xs muted">UI mock — files stay local; preview uses atelier placeholder</div>
                <input type="file" id="colImages" accept="image/*" multiple style="margin-top:0.75rem;font-size:0.75rem">
              </div>
            </div>
            <div class="form-actions">
              <button type="button" class="btn-outline" data-collection-form="0">Cancel</button>
              <button type="submit" class="btn-primary">Create collection</button>
            </div>
          </form>
        </div>` : ''}

        <div class="filter-bar">
          <div class="filter-chips">
            ${M().categoryOptions.map((c) => `
              <button type="button" class="filter-chip ${cat === c.value ? 'active' : ''}" data-col-cat="${c.value}">${c.label}</button>`).join('')}
          </div>
          <div class="filter-search">
            <span class="material-symbols-outlined">search</span>
            <input type="search" id="colSearchInput" placeholder="Search collections…" value="${state.collectionSearch || ''}">
          </div>
        </div>

        <div class="collection-grid">
          ${list.length === 0 ? emptyState('apparel', 'No collections found') : list.map((c) => `
            <article class="collection-card">
              <div class="cover">
                <img src="${c.image_url}" alt="${c.name}">
                <div class="actions">
                  <button type="button" class="btn-outline btn-sm" style="background:#fff" data-toast="Edit collection (UI mock)">Edit</button>
                  <button type="button" class="btn-danger btn-sm" style="background:#fff" data-delete-collection="${c.id}">Del</button>
                </div>
              </div>
              <div class="body">
                <div class="flex gap-2 wrap mb-2">
                  ${badgeStatus(c.status === 'available' ? 'approved' : 'rejected', c.status)}
                  <span class="badge badge-type-ready_made">${c.category_label}</span>
                  <span class="text-xs muted">+${c.images_count}</span>
                </div>
                <h3 style="font-family:var(--font-display);font-size:1.1rem">${c.name}</h3>
                <p class="text-xs muted mt-1">${c.description || ''}</p>
                <div class="flex-between mt-3">
                  <strong style="color:var(--primary)">${etb(c.price)}</strong>
                </div>
              </div>
            </article>`).join('')}
        </div>
      </div>`;
  }

  /* —— Store —— */
  function viewStore() {
    const items = filterByLoc(M().itemTypes);
    const dists = filterByLoc(M().distributions);
    const recipients = filterByLoc(M().staffRecipients);
    const out = items.filter((i) => i.status === 'out_of_stock').length;

    return `
      <div>
        ${pageHeader('Store inventory', locScopeLabel() + ' — materials, stock receipts, and staff distributions',
          `<button type="button" class="btn-outline" data-store-panel="item"><span class="material-symbols-outlined">category</span> Item type</button>
           <button type="button" class="btn-outline" data-store-panel="stock"><span class="material-symbols-outlined">add_box</span> Add stock</button>
           <button type="button" class="btn-primary" data-store-panel="dist"><span class="material-symbols-outlined">local_shipping</span> Distribute</button>`)}

        <div class="summary-chips mb-4">
          <div class="summary-chip">Item types <strong>${items.length}</strong></div>
          <div class="summary-chip">Out of stock <strong>${out}</strong></div>
          <div class="summary-chip">Distributions <strong>${dists.length}</strong></div>
          <div class="summary-chip">Staff recipients <strong>${recipients.length}</strong></div>
        </div>

        ${state.storePanel === 'item' ? `
        <div class="inline-panel">
          <h3 class="section-title">New item type</h3>
          <div class="form-grid cols-2">
            <div class="field"><label class="field-label">Name *</label><input class="input" placeholder="e.g. Silk thread"></div>
            <div class="field"><label class="field-label">Unit *</label><input class="input" placeholder="spools / meters / pcs"></div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn-outline" data-store-panel="">Cancel</button>
            <button type="button" class="btn-primary" data-toast="Item type saved (UI mock)">Save</button>
          </div>
        </div>` : ''}
        ${state.storePanel === 'stock' ? `
        <div class="inline-panel">
          <h3 class="section-title">Add stock</h3>
          <div class="form-grid cols-3">
            <div class="field"><label class="field-label">Item *</label>
              <select class="select">${items.map((i) => `<option>${i.name}</option>`).join('')}</select>
            </div>
            <div class="field"><label class="field-label">Quantity *</label><input class="input" type="number" min="1" value="1"></div>
            <div class="field"><label class="field-label">Notes</label><input class="input" placeholder="Optional"></div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn-outline" data-store-panel="">Cancel</button>
            <button type="button" class="btn-primary" data-toast="Stock receipt recorded (UI mock)">Save</button>
          </div>
        </div>` : ''}
        ${state.storePanel === 'dist' ? `
        <div class="inline-panel">
          <h3 class="section-title">Distribute materials</h3>
          <div class="form-grid cols-2">
            <div class="field"><label class="field-label">Item *</label>
              <select class="select">${items.map((i) => `<option>${i.name}</option>`).join('')}</select>
            </div>
            <div class="field"><label class="field-label">Recipient *</label>
              <select class="select">${recipients.map((r) => `<option>${r.name} (${r.role_label})</option>`).join('')}</select>
            </div>
            <div class="field"><label class="field-label">Quantity *</label><input class="input" type="number" min="1" value="1"></div>
            <div class="field"><label class="field-label">Notes</label><input class="input" placeholder="Order code / reason"></div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn-outline" data-store-panel="">Cancel</button>
            <button type="button" class="btn-primary" data-toast="Distribution saved (UI mock)">Distribute</button>
          </div>
        </div>` : ''}

        <div class="panel mb-4">
          <div class="panel-head"><h3>Stock overview</h3></div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Item</th><th>Unit</th><th>On hand</th><th>Location</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${items.map((i) => `
                  <tr>
                    <td><strong>${i.name}</strong></td>
                    <td>${i.unit}</td>
                    <td>${i.on_hand}</td>
                    <td>${locBadge(i.location_id)}</td>
                    <td>${i.status === 'in_stock'
                      ? '<span class="badge badge-approved">In stock</span>'
                      : '<span class="badge badge-rejected">Out of stock</span>'}</td>
                    <td>
                      <button type="button" class="btn-ghost btn-sm" data-toast="Edit item (UI mock)">Edit</button>
                      <button type="button" class="btn-ghost btn-sm" style="color:var(--error)" data-toast="Delete item (UI mock)">Delete</button>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><h3>Recent distributions</h3></div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Date</th><th>Item</th><th>Qty</th><th>Recipient</th><th>Notes</th><th>By</th><th></th></tr></thead>
              <tbody>
                ${dists.map((d) => `
                  <tr>
                    <td>${d.date}</td>
                    <td>${d.item_name}</td>
                    <td>${d.quantity}</td>
                    <td>${d.recipient_name}</td>
                    <td class="muted">${d.notes || '—'}</td>
                    <td>${d.by}</td>
                    <td><button type="button" class="btn-ghost btn-sm" data-toast="Edit distribution (UI mock)">Edit</button></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;
  }

  /* —— Staff —— */
  function viewStaff() {
    const tab = state.staffTab;
    const staff = staffForScope();
    const payments = M().payments;
    const totalPaid = payments.reduce((a, p) => a + p.amount, 0);

    return `
      <div>
        ${pageHeader('Staff', locScopeLabel() + ' — members, roles, and workshop payments')}
        <div class="tabs">
          <button type="button" class="tab ${tab === 'members' ? 'active' : ''}" data-staff-tab="members">Members</button>
          <button type="button" class="tab ${tab === 'payments' ? 'active' : ''}" data-staff-tab="payments">Payments</button>
        </div>

        ${tab === 'members' ? `
          <div class="flex-between wrap gap-2 mb-3">
            <div class="filter-bar" style="flex:1;margin:0">
              <select class="select" style="width:auto" data-toast-change="Role filter (UI mock)">
                <option value="">All roles</option>
                ${M().roleOptions.map((r) => `<option value="${r.value}">${r.label}</option>`).join('')}
              </select>
              <select class="select" style="width:auto" data-toast-change="Status filter (UI mock)">
                <option>All statuses</option><option>Active</option><option>Inactive</option>
              </select>
              <div class="filter-search">
                <span class="material-symbols-outlined">search</span>
                <input type="search" placeholder="Search staff…" data-toast-change="Search (UI mock)">
              </div>
            </div>
            <button type="button" class="btn-primary" data-staff-form="${state.showStaffForm ? '0' : '1'}">
              <span class="material-symbols-outlined">${state.showStaffForm ? 'close' : 'person_add'}</span>
              ${state.showStaffForm ? 'Close form' : 'Add staff'}
            </button>
          </div>

          ${state.showStaffForm ? `
          <div class="inline-panel mb-4">
            <h3 class="section-title">Add staff member</h3>
            <form id="addStaffForm" onsubmit="return false;">
              <div class="form-grid cols-2">
                <div class="field"><label class="field-label">Name *</label><input class="input" id="stName" required placeholder="Full name"></div>
                <div class="field"><label class="field-label">Email *</label><input class="input" id="stEmail" type="email" required placeholder="name@magnettibeb.com"></div>
                <div class="field"><label class="field-label">Password *</label><input class="input" id="stPassword" type="password" required placeholder="••••••••" autocomplete="new-password"></div>
                <div class="field"><label class="field-label">Confirm password *</label><input class="input" id="stPasswordConfirm" type="password" required placeholder="••••••••" autocomplete="new-password"></div>
                <div class="field"><label class="field-label">Role *</label>
                  <select class="select" id="stRole" required>
                    ${M().roleOptions.map((r) => `<option value="${r.value}">${r.label}</option>`).join('')}
                  </select>
                </div>
                <div class="field"><label class="field-label">Status *</label>
                  <select class="select" id="stStatus" required>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div class="field"><label class="field-label">Location *</label>
                  <select class="select" id="stLocation" required>
                    ${M().locationOptions.map((loc) => `<option value="${loc.value}"${loc.value === (activeLocation() === L().ALL ? 'addis' : activeLocation()) ? ' selected' : ''}>${loc.label}</option>`).join('')}
                  </select>
                </div>
                <div class="field"><label class="field-label">Phone</label><input class="input mono" id="stPhone" placeholder="+251 …"></div>
                <div class="field"><label class="field-label">Notes</label><input class="input" id="stNotes" placeholder="Optional notes"></div>
              </div>
              <div class="form-actions">
                <button type="button" class="btn-outline" data-staff-form="0">Cancel</button>
                <button type="submit" class="btn-primary">Create staff</button>
              </div>
            </form>
          </div>` : ''}

          <div class="panel">
            <div class="admin-table-wrap">
              <table class="admin-table">
                <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Location</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  ${staff.map((s) => `
                    <tr>
                      <td><strong>${s.code}</strong></td>
                      <td>${s.name}</td>
                      <td class="muted text-sm">${s.email}</td>
                      <td><span class="badge badge-type-ready_made">${s.role_label}</span></td>
                      <td>${s.location_id === 'all' ? 'All' : locBadge(s.location_id)}</td>
                      <td><span class="badge ${s.status === 'active' ? 'badge-active' : 'badge-inactive'}">${s.status}</span></td>
                      <td>
                        ${s.role !== 'admin' ? `<button type="button" class="btn-ghost btn-sm" data-staff-tab="payments"><span class="material-symbols-outlined" style="font-size:16px">account_balance_wallet</span></button>` : ''}
                        <button type="button" class="btn-ghost btn-sm" data-toast="Edit staff (UI mock)">Edit</button>
                        <button type="button" class="btn-ghost btn-sm" data-toggle-staff="${s.id}">${s.status === 'active' ? 'Deactivate' : 'Activate'}</button>
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
          <div class="summary-chips">
            <div class="summary-chip">Total <strong>${staff.length}</strong></div>
            <div class="summary-chip">Active <strong>${staff.filter((s) => s.status === 'active').length}</strong></div>
            <div class="summary-chip">Tailors <strong>${staff.filter((s) => s.role === 'tailor').length}</strong></div>
            <div class="summary-chip">Embroiderers <strong>${staff.filter((s) => s.role === 'embroider').length}</strong></div>
            <div class="summary-chip">Ferts <strong>${staff.filter((s) => s.role === 'fert').length}</strong></div>
          </div>` : `

          <div class="flex-between wrap gap-2 mb-3">
            <p class="text-sm muted"><strong style="color:var(--primary)">${etb(totalPaid)}</strong> paid across ${payments.length} payments</p>
            <button type="button" class="btn-primary" data-toast="Give payment form (UI mock)"><span class="material-symbols-outlined">payments</span> Give payment</button>
          </div>
          <div class="filter-bar">
            <select class="select" style="width:auto"><option>All staff</option>${M().staffRecipients.map((r) => `<option>${r.name}</option>`).join('')}</select>
            <input class="input" type="date" style="width:auto">
            <input class="input" type="date" style="width:auto">
            <button type="button" class="btn-outline btn-sm" data-toast="Filters cleared (UI mock)">Clear</button>
          </div>
          <div class="panel">
            ${payments.map((p) => `
              <div class="list-row" style="cursor:default">
                <div>
                  <div class="title">${p.staff_name} ${p.edited ? '<span class="badge badge-quoted">Edited</span>' : ''}</div>
                  <div class="meta">${p.role_label} · ${p.paid_at} · by ${p.recorded_by}${p.notes ? ' · ' + p.notes : ''}</div>
                </div>
                <div class="flex gap-2" style="align-items:center">
                  <strong style="color:var(--primary)">${etb(p.amount)}</strong>
                  <button type="button" class="btn-ghost btn-sm" data-toast="Edit payment (UI mock)">Edit</button>
                  <button type="button" class="btn-ghost btn-sm" style="color:var(--error)" data-toast="Delete payment (UI mock)">Delete</button>
                </div>
              </div>`).join('')}
          </div>`}
      </div>`;
  }

  /* —— Settings —— */
  function viewSettings() {
    const u = M().user;
    const locCards = L().locations.map((loc) => `
      <div class="loc-settings-card">
        <h4>${loc.name}</h4>
        <div class="form-grid cols-2">
          <div class="field"><label class="field-label">Shop name *</label><input class="input" value="${loc.name}"></div>
          <div class="field"><label class="field-label">City</label><input class="input" value="${loc.city}"></div>
          <div class="field" style="grid-column:1/-1"><label class="field-label">Address *</label><input class="input" value="${loc.address}"></div>
          <div class="field"><label class="field-label">Phone *</label><input class="input mono" value="${loc.phone}"></div>
          <div class="field"><label class="field-label">Email</label><input class="input" type="email" value="${loc.email}"></div>
          <div class="field" style="grid-column:1/-1"><label class="field-label">Hours</label><input class="input" value="${loc.hours}"></div>
        </div>
      </div>`).join('');

    return `
      <div>
        ${pageHeader('Settings', 'Boutique locations, homepage images, payment accounts, and admin profile')}

        <div class="inline-panel mb-4">
          <div class="flex-between wrap gap-2 mb-3">
            <h3 class="section-title" style="margin:0">Boutique locations</h3>
            <button type="button" class="btn-primary btn-sm" data-toast="Location settings saved (UI mock)">Save locations</button>
          </div>
          ${locCards}
        </div>

        <div class="inline-panel mb-4">
          <div class="flex-between wrap gap-2 mb-3">
            <h3 class="section-title" style="margin:0">Homepage images</h3>
            <button type="button" class="btn-primary btn-sm" data-toast="Homepage images saved (UI mock)">Save</button>
          </div>
          <div class="form-grid cols-2">
            ${['Hero', 'Our story', 'Weddings', 'Holidays', 'Everyday'].map((slot) => `
              <div class="field">
                <label class="field-label">${slot}</label>
                <div class="upload-zone" style="padding:1rem">
                  <span class="material-symbols-outlined">image</span>
                  <div class="text-xs muted mt-1">Replace ${slot.toLowerCase()} image (UI mock)</div>
                  <input type="file" accept="image/*" style="margin-top:0.5rem;font-size:0.7rem">
                </div>
              </div>`).join('')}
          </div>
        </div>

        <div class="inline-panel mb-4">
          <div class="flex-between wrap gap-2 mb-3">
            <h3 class="section-title" style="margin:0">Payment accounts</h3>
            <button type="button" class="btn-primary btn-sm" data-toast="Payment methods saved (UI mock)">Save</button>
          </div>
          <div class="panel" style="padding:1rem;margin-bottom:0.75rem;background:var(--surface-container-low)">
            <div class="form-grid cols-3">
              <div class="field"><label class="field-label">Method *</label><input class="input" value="Telebirr"></div>
              <div class="field"><label class="field-label">Account holder *</label><input class="input" value="Magnet Tibeb Shop"></div>
              <div class="field"><label class="field-label">Number *</label><input class="input mono" value="0911 234 567"></div>
            </div>
          </div>
          <div class="panel" style="padding:1rem;background:var(--surface-container-low)">
            <div class="form-grid cols-3">
              <div class="field"><label class="field-label">Method *</label><input class="input" value="CBE Birr"></div>
              <div class="field"><label class="field-label">Account holder *</label><input class="input" value="Magnet Tibeb PLC"></div>
              <div class="field"><label class="field-label">Number *</label><input class="input mono" value="1000 1234 5678"></div>
            </div>
          </div>
          <button type="button" class="btn-outline btn-sm mt-3" data-toast="Add payment method (UI mock)">+ Add method</button>
        </div>

        <div class="inline-panel">
          <div class="flex-between wrap gap-2 mb-3">
            <h3 class="section-title" style="margin:0">Account settings</h3>
            <button type="button" class="btn-primary btn-sm" data-toast="Account saved (UI mock)">Save changes</button>
          </div>
          <div class="form-grid cols-2">
            <div class="field"><label class="field-label">Email *</label><input class="input" type="email" value="${u.email}"></div>
            <div class="field"><label class="field-label">Name *</label><input class="input" value="${u.name}"></div>
            <div class="field"><label class="field-label">Language</label>
              <select class="select"><option>English</option><option>አማርኛ</option></select>
            </div>
            <div class="field"><label class="field-label">Current password</label><input class="input" type="password" placeholder="••••••••"></div>
            <div class="field"><label class="field-label">New password</label><input class="input" type="password" placeholder="••••••••"></div>
            <div class="field"><label class="field-label">Confirm password</label><input class="input" type="password" placeholder="••••••••"></div>
          </div>
        </div>
      </div>`;
  }

  /* —— Events —— */
  function bindViewEvents(root) {
    root.addEventListener('click', (e) => {
      const t = e.target.closest('[data-go],[data-show-order],[data-orders-filter],[data-create],[data-source],[data-gender],[data-pick-collection],[data-workflow],[data-report-type],[data-col-cat],[data-col-status],[data-store-panel],[data-staff-tab],[data-staff-form],[data-collection-form],[data-delete-collection],[data-toggle-staff],[data-toast],[data-collapsible] .collapsible-head');
      if (!t) return;

      if (t.hasAttribute('data-toast')) {
        e.preventDefault();
        toast(t.getAttribute('data-toast'));
        return;
      }
      if (t.classList.contains('collapsible-head')) {
        e.preventDefault();
        t.closest('[data-collapsible]').classList.toggle('open');
        return;
      }
      if (t.hasAttribute('data-go')) {
        e.preventDefault();
        const opts = {};
        if (t.dataset.filter) opts.filter = t.dataset.filter;
        setView(t.dataset.go, opts);
        return;
      }
      if (t.hasAttribute('data-show-order')) {
        e.preventDefault();
        e.stopPropagation();
        setView('order-show', { orderId: Number(t.dataset.showOrder) });
        return;
      }
      if (t.hasAttribute('data-orders-filter')) {
        state.ordersFilter = t.dataset.ordersFilter;
        render();
        return;
      }
      if (t.hasAttribute('data-create')) {
        state.createMode = t.dataset.create;
        state.view = 'order-create';
        render();
        return;
      }
      if (t.hasAttribute('data-source')) {
        state.walkInSource = t.dataset.source;
        render();
        return;
      }
      if (t.hasAttribute('data-gender')) {
        state.walkInGender = t.dataset.gender;
        render();
        return;
      }
      if (t.hasAttribute('data-pick-collection')) {
        state.walkInCollectionId = Number(t.dataset.pickCollection);
        render();
        return;
      }
      if (t.hasAttribute('data-workflow')) {
        state.walkInWorkflow = t.dataset.workflow;
        render();
        return;
      }
      if (t.hasAttribute('data-report-type')) {
        state.reportType = t.dataset.reportType;
        render();
        return;
      }
      if (t.hasAttribute('data-col-cat')) {
        state.collectionCategory = t.dataset.colCat;
        render();
        return;
      }
      if (t.hasAttribute('data-col-status')) {
        state.collectionStatus = t.dataset.colStatus;
        render();
        return;
      }
      if (t.hasAttribute('data-store-panel')) {
        state.storePanel = t.dataset.storePanel || null;
        render();
        return;
      }
      if (t.hasAttribute('data-staff-form')) {
        e.preventDefault();
        state.showStaffForm = t.dataset.staffForm === '1';
        if (state.showStaffForm) state.staffTab = 'members';
        render();
        return;
      }
      if (t.hasAttribute('data-collection-form')) {
        e.preventDefault();
        state.showCollectionForm = t.dataset.collectionForm === '1';
        if (state.showCollectionForm) state.collectionStatus = 'available';
        render();
        return;
      }
      if (t.hasAttribute('data-delete-collection')) {
        e.preventDefault();
        e.stopPropagation();
        const id = Number(t.dataset.deleteCollection);
        const idx = M().collections.findIndex((c) => c.id === id);
        if (idx >= 0) {
          M().collections.splice(idx, 1);
          toast('Collection removed (UI mock)');
          render();
        }
        return;
      }
      if (t.hasAttribute('data-toggle-staff')) {
        e.preventDefault();
        const id = Number(t.dataset.toggleStaff);
        const member = M().staff.find((s) => s.id === id);
        if (member) {
          member.status = member.status === 'active' ? 'inactive' : 'active';
          toast(member.name + ' marked ' + member.status);
          render();
        }
        return;
      }
      if (t.hasAttribute('data-staff-tab')) {
        state.staffTab = t.dataset.staffTab;
        if (t.dataset.staffTab === 'payments') state.showStaffForm = false;
        render();
        return;
      }
    });

    const search = $('#ordersSearchInput', root);
    if (search) {
      search.addEventListener('input', () => {
        state.ordersSearch = search.value;
        clearTimeout(search._t);
        search._t = setTimeout(() => render(), 200);
      });
    }
    const colSearch = $('#colSearchInput', root);
    if (colSearch) {
      colSearch.addEventListener('input', () => {
        state.collectionSearch = colSearch.value;
        clearTimeout(colSearch._t);
        colSearch._t = setTimeout(() => render(), 200);
      });
    }

    $all('[data-toast-change]', root).forEach((el) => {
      el.addEventListener('change', () => toast(el.getAttribute('data-toast-change')));
    });

    const staffForm = $('#addStaffForm', root);
    if (staffForm) {
      staffForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = ($('#stName', staffForm) || {}).value.trim();
        const email = ($('#stEmail', staffForm) || {}).value.trim();
        const password = ($('#stPassword', staffForm) || {}).value;
        const confirm = ($('#stPasswordConfirm', staffForm) || {}).value;
        const role = ($('#stRole', staffForm) || {}).value || 'tailor';
        const status = ($('#stStatus', staffForm) || {}).value || 'active';
        const locationId = ($('#stLocation', staffForm) || {}).value || 'addis';
        const phone = (($('#stPhone', staffForm) || {}).value || '').trim();
        const notes = (($('#stNotes', staffForm) || {}).value || '').trim();

        if (!name || !email || !password) {
          toast('Please fill required fields');
          return;
        }
        if (password !== confirm) {
          toast('Passwords do not match');
          return;
        }
        if (M().staff.some((s) => s.email.toLowerCase() === email.toLowerCase())) {
          toast('Email already exists');
          return;
        }

        const roleOpt = M().roleOptions.find((r) => r.value === role);
        const nextId = Math.max.apply(null, M().staff.map((s) => s.id)) + 1;
        const code = 'STF-' + String(nextId).padStart(3, '0');
        M().staff.push({
          id: nextId,
          code: code,
          name: name,
          email: email,
          role: role,
          role_label: roleOpt ? roleOpt.label : role,
          status: status,
          phone: phone,
          notes: notes,
          location_id: role === 'admin' ? 'all' : locationId
        });

        if (role !== 'admin' && !M().staffRecipients.some((r) => r.name === name)) {
          M().staffRecipients.push({ id: nextId, name: name, role_label: roleOpt ? roleOpt.label : role, location_id: locationId });
        }

        const counts = M().staffCounts;
        counts.total = M().staff.length;
        counts.active = M().staff.filter((s) => s.status === 'active').length;
        counts.inactive = M().staff.filter((s) => s.status === 'inactive').length;
        counts.by_role = counts.by_role || {};
        counts.by_role[role] = (counts.by_role[role] || 0) + 1;

        state.showStaffForm = false;
        toast(name + ' added to staff');
        render();
      });
    }

    const colForm = $('#addCollectionForm', root);
    if (colForm) {
      colForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = ($('#colName', colForm) || {}).value.trim();
        const nameAm = (($('#colNameAm', colForm) || {}).value || '').trim();
        const category = ($('#colCategory', colForm) || {}).value || 'women';
        const price = Number(($('#colPrice', colForm) || {}).value || 0);
        const description = (($('#colDesc', colForm) || {}).value || '').trim();
        const fileInput = $('#colImages', colForm);
        const fileCount = fileInput && fileInput.files ? fileInput.files.length : 0;

        if (!name) {
          toast('Name is required');
          return;
        }
        if (!(price >= 0)) {
          toast('Enter a valid price');
          return;
        }

        const catLabel = (M().categoryOptions.find((c) => c.value === category) || {}).label || category;
        const nextId = Math.max.apply(null, M().collections.map((c) => c.id).concat([0])) + 1;
        const placeholder = (M().collections[0] && M().collections[0].image_url) || '';

        M().collections.unshift({
          id: nextId,
          name: name,
          name_am: nameAm,
          category: category,
          category_label: catLabel,
          price: price,
          status: state.collectionStatus || 'available',
          image_url: placeholder,
          description: description || 'New atelier piece',
          images_count: Math.max(1, fileCount)
        });

        state.showCollectionForm = false;
        toast('Collection "' + name + '" created');
        render();
      });
    }

    const form = $('#createOrderForm', root);
    if (form) {
      const price = $('#coPrice', form);
      const deposit = $('#coDeposit', form);
      const rem = $('#coRemaining', form);
      function syncRem() {
        if (!price || !deposit || !rem) return;
        rem.value = etb(Math.max(0, Number(price.value || 0) - Number(deposit.value || 0)));
      }
      if (price) price.addEventListener('input', syncRem);
      if (deposit) deposit.addEventListener('input', syncRem);

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = ($('#coName', form) || {}).value || 'Walk-in client';
        const phone = ($('#coPhone', form) || {}).value || '';
        const newId = 300 + M().orders.length;
        const code = 'MAG-' + String(newId).padStart(5, '0');
        const col = M().collections.find((c) => c.id === state.walkInCollectionId) || M().collections[0];
        const locEl = $('#coLocation', form);
        const locationId = (locEl && locEl.value) || (activeLocation() === L().ALL ? 'addis' : activeLocation());
        M().orders.unshift({
          id: newId,
          order_code: code,
          type: state.createMode === 'informal' ? 'informal' : 'custom',
          type_label: state.createMode === 'informal' ? 'Informal' : 'Custom',
          customer_name: name,
          customer_phone: phone,
          quantity: 1,
          total_price: Number(price && price.value) || col.price,
          deposit: Number(deposit && deposit.value) || 0,
          receipt_url: null,
          status: 'approved',
          status_label: 'Approved',
          created_at: 'Just now',
          garment: state.walkInSource === 'collection' ? col.name : 'Custom design',
          category_label: col.category_label || 'Custom',
          image_url: col.image_url,
          is_tailor_done: false, is_embroider_done: false, is_fert_done: false, is_final_tailor_done: false,
          is_inspector_confirmed: false, is_remaining_paid: false, all_assignments_accepted: false,
          required_staff_roles: ['tailor', 'embroider', 'fert'],
          allowed_production_steps: ['tailor', 'embroider', 'fert', 'final_tailor'],
          current_step_label: 'Awaiting acceptance',
          step_kind: 'acceptance',
          tailor: 'Tigist B.', embroider: 'Solomon T.', fert: 'Master Kassahun',
          gender: state.walkInGender,
          location_id: locationId
        });
        toast((state.createMode === 'informal' ? 'Informal' : 'Walk-in') + ' order created (UI mock)');
        setView('orders');
      });
    }
  }

  function bindShell() {
    $('#menuBtn').addEventListener('click', openSidebar);
    $('#sidebarOverlay').addEventListener('click', closeSidebar);
    $all('.admin-nav-link[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.nav));
    });
    $('#signOutBtn').addEventListener('click', () => {
      try { sessionStorage.removeItem('mt_session'); } catch (e) {}
      window.location.href = '../index.html?signin=1';
    });
    $('#brandHome').addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = '../index.html?signin=1';
    });
    $('#langPill').addEventListener('click', () => {
      state.lang = state.lang === 'EN' ? 'አማ' : 'EN';
      toast(state.lang === 'EN' ? 'Language: English (UI mock)' : 'ቋንቋ: አማርኛ (UI mock)');
      renderShellChrome();
    });
    $('#notifBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      state.notifOpen = !state.notifOpen;
      renderShellChrome();
    });
    document.addEventListener('click', () => {
      if (state.notifOpen) {
        state.notifOpen = false;
        renderShellChrome();
      }
    });
    $('#notifPanel').addEventListener('click', (e) => e.stopPropagation());

    const locSel = $('#adminLocationSelect');
    if (locSel) {
      locSel.addEventListener('change', () => {
        state.activeLocation = locSel.value;
        try { sessionStorage.setItem('mt_admin_location', locSel.value); } catch (e) {}
        render();
      });
    }
  }

  function fillNotifications() {
    const list = $('#notifList');
    if (!list) return;
    list.innerHTML = M().notifications.map((n) => `
      <div class="notif-item ${n.urgent ? 'urgent' : ''}">
        <div class="notif-title">${n.title}</div>
        <div class="notif-body">${n.body}</div>
        <div class="notif-time">${n.time}</div>
      </div>`).join('');
    const badge = $('#notifBadge');
    if (badge) badge.textContent = String(M().notifications.length);
  }

  document.addEventListener('DOMContentLoaded', () => {
    let session = null;
    try {
      const raw = sessionStorage.getItem('mt_session');
      if (raw) session = JSON.parse(raw);
    } catch (e) { /* ignore */ }
    if (!session || session.role !== 'admin') {
      window.location.href = '../index.html?signin=1';
      return;
    }

    try {
      state.activeLocation = sessionStorage.getItem('mt_admin_location') || L().ALL;
    } catch (e) {
      state.activeLocation = L().ALL;
    }
    if (session.displayName) {
      M().user.name = session.displayName;
      const parts = session.displayName.split(/\s+/).filter(Boolean);
      M().user.initials = parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('') || 'AU';
    }
    const u = M().user;
    $('#userName').textContent = u.name;
    $('#userAvatar').textContent = u.initials;
    fillNotifications();
    bindShell();
    render();
  });
})();

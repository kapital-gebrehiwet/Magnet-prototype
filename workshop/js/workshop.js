/* Magnet Tibeb Workshop Portals — UI only */
(function () {
  const M = () => window.WorkshopMock;
  const L = () => window.MtLocations;

  /* Pipeline: tailor → designer → embroider → fert → tailor → inspection */
  const PIPELINE = ['tailor_prep', 'designer', 'embroider', 'fert', 'tailor_final', 'inspection', 'completed'];
  const STEP_LABELS = {
    tailor_prep: 'Tailor — Cutting & Prep',
    designer: 'Designer — Pattern & Motif',
    embroider: 'Embroider — Tibeb Assembly',
    fert: 'Fert — Finishing & Packaging',
    tailor_final: 'Tailor — Final Fitting',
    inspection: 'Quality Inspection',
    completed: 'Completed'
  };
  const ROLE_STEPS = {
    tailor: ['tailor_prep', 'tailor_final'],
    designer: ['designer'],
    embroider: ['embroider'],
    fert: ['fert'],
    inspector: ['inspection']
  };
  const NEXT_STEP = {
    tailor_prep: 'designer',
    designer: 'embroider',
    embroider: 'fert',
    fert: 'tailor_final',
    tailor_final: 'inspection',
    inspection: 'completed'
  };
  const COMPLETE_ACTION = {
    tailor_prep: 'complete-tailor-prep',
    designer: 'complete-designer',
    embroider: 'complete-embroider',
    fert: 'complete-fert',
    tailor_final: 'complete-tailor-final',
    inspection: 'complete-inspection'
  };
  const COMPLETE_LABEL = {
    tailor_prep: 'Complete cutting & prep',
    designer: 'Complete design & release to embroider',
    embroider: 'Complete embroidering',
    fert: 'Complete finishing & packaging',
    tailor_final: 'Complete final fitting',
    inspection: 'Approve inspection & mark ready'
  };

  const PORTALS = {
    tailor: {
      accent: 'amber', label: 'Tailor Portal', title: 'Cutting, Prep & Final Fitting',
      emoji: '✂️', defaultFilter: 'active',
      filters: [
        { key: 'active', label: 'My tailor steps', countKey: 'active' },
        { key: 'prep', label: 'Cutting & prep', countKey: 'prep' },
        { key: 'final', label: 'Final fitting', countKey: 'final' },
        { key: 'mine', label: 'Assigned to me', countKey: 'mine' }
      ]
    },
    designer: {
      accent: 'sage', label: 'Designer Atelier', title: 'Pattern Studio & Motif Design',
      emoji: '🎨', defaultFilter: 'active', hideStaffLinks: true,
      filters: [
        { key: 'active', label: 'At design step', countKey: 'active' },
        { key: 'mine', label: 'Assigned to me', countKey: 'mine' }
      ]
    },
    embroider: {
      accent: 'blue', label: 'Embroider Portal', title: 'Embroidering Queue',
      emoji: '🧵', defaultFilter: 'active',
      filters: [
        { key: 'active', label: 'At embroider step', countKey: 'active' },
        { key: 'mine', label: 'Assigned to me', countKey: 'mine' }
      ]
    },
    fert: {
      accent: 'purple', label: 'Fert Portal', title: 'Finishing & Packaging Queue',
      emoji: '✨', defaultFilter: 'active',
      filters: [
        { key: 'active', label: 'At fert step', countKey: 'active' },
        { key: 'mine', label: 'Assigned to me', countKey: 'mine' }
      ]
    },
    inspector: {
      accent: 'teal', label: 'Inspector Portal', title: 'Quality & Delivery Inspection',
      emoji: '🔍', defaultFilter: 'active',
      filters: [
        { key: 'active', label: 'Awaiting inspection', countKey: 'active' },
        { key: 'mine', label: 'Assigned to me', countKey: 'mine' }
      ]
    }
  };

  const state = {
    role: 'tailor',
    locationId: 'addis',
    view: 'queue',
    filter: null,
    search: '',
    selectedId: null,
    drawerOpen: false
  };

  function $(sel, root) { return (root || document).querySelector(sel); }

  function toast(msg) {
    const el = $('#wsToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function etb(n) {
    const v = Number(n);
    if (!v && n !== 0) return '—';
    return v.toLocaleString('en-ET') + ' ETB';
  }

  function portal() { return PORTALS[state.role] || PORTALS.tailor; }

  function roleSteps() { return ROLE_STEPS[state.role] || []; }

  function isVisibleToRole(order) {
    return roleSteps().includes(order.current_step) && order.location_id === state.locationId;
  }

  function isMine(order) {
    const user = M().users[state.role];
    if (!user) return false;
    const assignee = order[state.role];
    return assignee && assignee.name === user.name;
  }

  function ordersForRole() {
    return M().orders.filter(isVisibleToRole);
  }

  function normalizeRole(role) {
    if (!role) return null;
    let r = String(role).toLowerCase();
    if (r === 'inspection') r = 'inspector';
    return PORTALS[r] ? r : null;
  }

  function resolveRole() {
    let sessionRole = null;
    let sessionLocation = 'addis';
    try {
      const raw = sessionStorage.getItem('mt_session');
      if (raw) {
        const session = JSON.parse(raw);
        sessionRole = normalizeRole(session.role);
        sessionLocation = session.locationId || 'addis';
      }
    } catch (e) { /* ignore */ }

    if (!sessionRole) {
      window.location.href = '../index.html?signin=1';
      return;
    }

    const urlRole = normalizeRole(new URLSearchParams(window.location.search).get('role'));
    if (urlRole && urlRole !== sessionRole) {
      window.location.replace('../index.html?signin=1');
      return;
    }

    state.role = sessionRole;
    state.locationId = sessionLocation;
    state.filter = PORTALS[sessionRole].defaultFilter;
    state.view = 'queue';
    state.selectedId = null;
    state.search = '';
  }

  function orderCounts() {
    const pool = ordersForRole();
    const counts = { active: pool.length, mine: pool.filter(isMine).length };
    if (state.role === 'tailor') {
      counts.prep = pool.filter((o) => o.current_step === 'tailor_prep').length;
      counts.final = pool.filter((o) => o.current_step === 'tailor_final').length;
    }
    return counts;
  }

  function stepLabel(order) {
    return STEP_LABELS[order.current_step] || order.current_step;
  }

  function filterOrder(order) {
    if (!isVisibleToRole(order)) return false;
    const q = state.search.toLowerCase().trim();
    if (q) {
      const hay = [order.order_code, order.customer_name, order.customer_phone, order.collection.name, order.pattern_name || ''].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    const f = state.filter;
    if (f === 'active') return true;
    if (f === 'mine') return isMine(order);
    if (f === 'prep') return order.current_step === 'tailor_prep';
    if (f === 'final') return order.current_step === 'tailor_final';
    return true;
  }

  function canComplete(order) {
    return isVisibleToRole(order) && isMine(order);
  }

  function advanceStep(order) {
    const next = NEXT_STEP[order.current_step];
    if (!next) return;
    order.current_step = next;
    if (next === 'completed') {
      order.status = 'completed';
      order.status_label = 'Completed';
    }
  }

  function pipelineStrip(order) {
    const idx = PIPELINE.indexOf(order.current_step);
    const steps = PIPELINE.filter((s) => s !== 'completed');
    return `
      <div class="ws-pipeline">
        ${steps.map((step, i) => {
          const done = i < idx;
          const current = step === order.current_step;
          const cls = done ? 'done' : current ? 'current' : '';
          return `<div class="ws-pipeline-step ${cls}"><span class="dot"></span><span class="lbl">${STEP_LABELS[step].split(' — ')[0]}</span></div>`;
        }).join('<span class="ws-pipeline-line"></span>')}
      </div>`;
  }

  function renderTaskRow(item) {
    const img = item.collection.image_url;
    return `
    <button type="button" class="ws-task-row ${isMine(item) ? 'assigned' : ''}" data-order-id="${item.id}">
      <div class="ws-task-inner">
        ${img ? `<img class="ws-task-thumb" src="${img}" alt="">` : `<div class="ws-task-thumb placeholder">${item.collection.name[0]}</div>`}
        <div class="ws-task-body">
          <div class="ws-task-meta">
            <span class="ws-task-code">${item.order_code}</span>
            ${isMine(item) ? '<span class="ws-task-badge mine">Mine</span>' : ''}
            <span class="ws-task-badge status">${stepLabel(item)}</span>
          </div>
          <div class="ws-task-title">${item.customer_name} · ${item.collection.name}</div>
          <div class="ws-task-sub">${item.pattern_name || ''} · ${item.scheduled_at_formatted || '—'}</div>
        </div>
        <span class="material-symbols-outlined ws-task-chevron">chevron_right</span>
      </div>
    </button>`;
  }

  function heroStats() {
    const p = portal();
    const counts = orderCounts();
    const keys = p.filters.slice(0, 2).map((f) => f.countKey);
    return keys.map((key, i) => {
      const lbl = p.filters.find((f) => f.countKey === key);
      return `
        <div class="ws-hero-stat ${i === 1 ? 'highlight' : ''}">
          <div class="lbl">${lbl ? lbl.label : key}</div>
          <div class="val">${counts[key] ?? 0}</div>
        </div>`;
    }).join('');
  }

  function viewQueue() {
    const p = portal();
    const counts = orderCounts();
    const items = ordersForRole().filter(filterOrder);

    return `
      <div class="ws-hero">
        <div>
          <span class="ws-hero-badge">${p.emoji} ${p.label}</span>
          <h1>${p.title}</h1>
          <p class="ws-task-sub" style="margin-top:0.35rem">Showing only tasks at your step · ${L().get(state.locationId) ? L().get(state.locationId).shortName : 'Your shop'}</p>
        </div>
        <div class="ws-hero-stats">${heroStats()}</div>
      </div>

      <div class="ws-filter-grid cols-${Math.min(p.filters.length, 4)}">
        ${p.filters.map((f) => `
          <button type="button" class="ws-filter-card ${state.filter === f.key ? 'active' : ''}" data-filter="${f.key}">
            <div class="lbl">${f.label}</div>
            <div class="val">${counts[f.countKey] ?? 0}</div>
          </button>`).join('')}
      </div>

      <div class="ws-search">
        <span class="material-symbols-outlined">search</span>
        <input type="search" id="wsSearch" placeholder="Search order code, customer, garment…" value="${state.search}">
      </div>

      <div class="ws-task-list">
        ${items.length === 0
          ? `<div class="ws-empty"><span class="material-symbols-outlined">inventory_2</span><h3>No tasks at your step</h3><p>Orders appear here only when they reach your role in the pipeline.</p></div>`
          : items.map((item) => renderTaskRow(item)).join('')}
      </div>`;
  }

  function viewOrderDetail() {
    const order = M().orders.find((o) => o.id === state.selectedId);
    if (!order || !isVisibleToRole(order)) return viewQueue();

    let actions = '';
    if (canComplete(order)) {
      const act = COMPLETE_ACTION[order.current_step];
      const lbl = COMPLETE_LABEL[order.current_step];
      if (act && lbl) {
        actions += `<button type="button" class="ws-btn ws-btn-success" data-action="${act}">${lbl}</button>`;
      }
    }
    if (state.role === 'designer') {
      actions += `<button type="button" class="ws-btn ws-btn-outline" data-action="upload-design"><span class="material-symbols-outlined">cloud_upload</span> Upload design revision (UI mock)</button>`;
    }

    const measures = (order.measurements || []).map((m) =>
      `<div class="ws-measure-chip"><span class="k">${m.label}</span>${m.value}</div>`
    ).join('');

    const designs = (order.design_image_urls || []).map((url) =>
      `<img src="${url}" alt="Design">`
    ).join('');

    return `
      <button type="button" class="ws-back" data-view="queue"><span class="material-symbols-outlined">arrow_back</span> Back to queue</button>
      <h2 style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:0.5rem">${order.order_code}</h2>
      ${pipelineStrip(order)}

      <div class="ws-detail-grid">
        <div class="ws-panel">
          <h3>Garment & client</h3>
          <p><strong>${order.collection.name}</strong> (${order.collection.category_label})</p>
          <p class="ws-task-sub" style="margin-top:0.5rem">${order.customer_name} · ${order.customer_phone}</p>
          <p class="ws-task-sub">${order.customer_gender_label} · Qty ${order.quantity}</p>
          ${order.pattern_name ? `<p class="ws-task-sub"><strong>Pattern:</strong> ${order.pattern_name}</p>` : ''}
          ${order.scheduled_at_formatted ? `<p class="ws-task-sub">Fitting: ${order.scheduled_at_formatted}</p>` : ''}
          ${order.notes ? `<p style="margin-top:0.75rem;font-size:0.875rem">${order.notes}</p>` : ''}
          ${designs ? `<div class="ws-design-grid" style="margin-top:1rem">${designs}</div>` : ''}
        </div>

        <div class="ws-panel">
          <h3>Payment</h3>
          <p>Total: <strong>${etb(order.total_price)}</strong></p>
          <p>Down: ${etb(order.down_payment)}</p>
          <p>Remaining: <strong>${etb(order.remaining_payment)}</strong></p>
          <p style="margin-top:0.5rem">Status: <span class="ws-task-badge status">${order.status_label}</span></p>
          <p style="margin-top:0.5rem">Current step: <span class="ws-task-badge status">${stepLabel(order)}</span></p>
        </div>

        ${measures ? `
        <div class="ws-panel" style="grid-column:1/-1">
          <h3>Measurements</h3>
          <div class="ws-measure-grid">${measures}</div>
        </div>` : ''}

        ${state.role === 'designer' ? `
        <div class="ws-panel" style="grid-column:1/-1">
          <h3>Motif library (reference)</h3>
          <div class="ws-table-wrap">
            <table class="ws-table">
              <thead><tr><th>Motif</th><th>Category</th></tr></thead>
              <tbody>${M().motifs.map((m) => `<tr><td>${m.name}</td><td>${m.category}</td></tr>`).join('')}</tbody>
            </table>
          </div>
        </div>` : ''}

        <div class="ws-panel" style="grid-column:1/-1">
          <h3>Production team</h3>
          <p>Tailor: ${order.tailor ? order.tailor.name : '—'}</p>
          <p>Designer: ${order.designer ? order.designer.name : '—'}</p>
          <p>Embroider: ${order.embroider ? order.embroider.name : '—'}</p>
          <p>Fert: ${order.fert ? order.fert.name : '—'}</p>
          <p>Inspector: ${order.inspector ? order.inspector.name : '—'}</p>
          <div class="ws-actions">${actions || '<span class="ws-task-sub">No actions available — assignee only can complete this step.</span>'}</div>
        </div>
      </div>`;
  }

  function viewDistributions() {
    return `
      <button type="button" class="ws-back" data-view="queue"><span class="material-symbols-outlined">arrow_back</span> Back</button>
      <h2 style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:1rem">Received items</h2>
      <div class="ws-panel">
        <div class="ws-table-wrap">
          <table class="ws-table">
            <thead><tr><th>Date</th><th>Item</th><th>Qty</th><th>Notes</th></tr></thead>
            <tbody>${M().distributions.map((d) => `<tr><td>${d.date}</td><td>${d.item}</td><td>${d.quantity}</td><td>${d.notes || '—'}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>`;
  }

  function viewPayments() {
    return `
      <button type="button" class="ws-back" data-view="queue"><span class="material-symbols-outlined">arrow_back</span> Back</button>
      <h2 style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:1rem">Payments received</h2>
      <div class="ws-panel">
        ${M().payments.map((p) => `
          <div style="display:flex;justify-content:space-between;padding:0.75rem 0;border-bottom:1px solid #e7e5e4">
            <div><strong>${etb(p.amount)}</strong><div class="ws-task-sub">${p.paid_at} · ${p.notes}</div></div>
            <span class="ws-task-sub">by ${p.recorded_by}</span>
          </div>`).join('')}
      </div>`;
  }

  function render() {
    const p = portal();
    const user = M().users[state.role] || { name: 'Staff', role: state.role };
    document.body.className = 'accent-' + p.accent;
    document.title = p.label + ' | Magnet Tibeb';
    $('#wsBrandSub').textContent = p.label + (L().get(state.locationId) ? ' · ' + L().get(state.locationId).shortName : '');
    $('#wsUserName').textContent = user.name;
    $('#wsUserRole').textContent = user.role;

    const hideStaff = !!p.hideStaffLinks;
    document.querySelectorAll('[data-nav="distributions"],[data-nav="payments"]').forEach((el) => {
      el.style.display = hideStaff ? 'none' : '';
    });

    const root = $('#wsRoot');
    if (state.view === 'queue') root.innerHTML = viewQueue();
    else if (state.view === 'detail') root.innerHTML = viewOrderDetail();
    else if (state.view === 'distributions') root.innerHTML = viewDistributions();
    else if (state.view === 'payments') root.innerHTML = viewPayments();
    else root.innerHTML = viewQueue();

    bindEvents(root);
  }

  function bindEvents(root) {
    root.addEventListener('click', (e) => {
      const t = e.target.closest('[data-filter],[data-order-id],[data-view],[data-action]');
      if (!t) return;

      if (t.hasAttribute('data-filter')) {
        state.filter = t.dataset.filter;
        render();
        return;
      }
      if (t.hasAttribute('data-order-id')) {
        state.selectedId = Number(t.dataset.orderId);
        state.view = 'detail';
        render();
        return;
      }
      if (t.hasAttribute('data-view')) {
        state.view = t.dataset.view;
        if (t.dataset.view === 'queue') state.selectedId = null;
        render();
        return;
      }
      if (t.hasAttribute('data-action')) {
        const order = M().orders.find((o) => o.id === state.selectedId);
        if (!order) return;
        const act = t.dataset.action;
        if (act === 'upload-design') {
          toast('Image upload is UI-only (no backend)');
          return;
        }
        if (!canComplete(order)) return;
        const step = order.current_step;
        if (act === COMPLETE_ACTION[step]) {
          advanceStep(order);
          toast('Step completed — order moved to ' + (STEP_LABELS[order.current_step] || 'next stage'));
          state.view = 'queue';
          state.selectedId = null;
        }
        render();
      }
    });

    const search = $('#wsSearch', root);
    if (search) {
      search.addEventListener('input', () => {
        state.search = search.value;
        clearTimeout(search._t);
        search._t = setTimeout(render, 180);
      });
    }
  }

  function applySession() {
    try {
      const raw = sessionStorage.getItem('mt_session');
      if (!raw) return;
      const session = JSON.parse(raw);
      if (session.locationId) state.locationId = session.locationId;
      if (session.displayName && M().users[state.role]) {
        M().users[state.role].name = session.displayName;
      }
    } catch (e) { /* ignore */ }
  }

  function signOut() {
    try { sessionStorage.removeItem('mt_session'); } catch (e) {}
    window.location.href = '../index.html?signin=1';
  }

  function bindShell() {
    function closeDrawer() {
      state.drawerOpen = false;
      $('#wsDrawer').classList.remove('open');
      $('#wsDrawerOverlay').classList.remove('open');
    }

    $('#wsMenuBtn').addEventListener('click', () => {
      $('#wsDrawer').classList.add('open');
      $('#wsDrawerOverlay').classList.add('open');
    });
    $('#wsDrawerOverlay').addEventListener('click', closeDrawer);
    $('#wsDrawerClose').addEventListener('click', closeDrawer);

    $('#wsSignOut').addEventListener('click', signOut);
    $('#wsBrandLink').addEventListener('click', (e) => { e.preventDefault(); signOut(); });

    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        const nav = el.getAttribute('data-nav');
        if (nav === 'signout') { signOut(); return; }
        if (nav === 'distributions') state.view = 'distributions';
        else if (nav === 'payments') state.view = 'payments';
        else if (nav === 'queue') { state.view = 'queue'; state.selectedId = null; }
        closeDrawer();
        render();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    resolveRole();
    applySession();
    bindShell();
    render();
  });
})();

/**
 * Field Sales Mobile & Desktop View (Field Sales Operations)
 * FMCG Route Distribution Engine
 * - Compact mobile card layout
 * - Dynamic price adjustments with sales rep discount tracking
 * - Immediate in-place order editing and complete deletion/rollback
 * - Live GPS outlet registration
 * - Direct PDF invoice download
 */

window.renderFieldView = function() {
  const container = document.getElementById("mainContent");
  const state = window.appState;
  const user = state.currentUser;

  let selectedRouteId = window.fieldSelectedRouteId || (state.routes.length > 0 ? state.routes[0].id : null);
  let activeShop = window.fieldActiveShop || null;
  let cart = window.fieldCart || []; // [{productId, quantity, originalPrice, unitPrice, isShortage}]
  let activeTab = window.fieldActiveTab || "route"; // 'route', 'order', 'orders', 'summary'
  let isMobileSidebarOpen = window.fieldMobileSidebarOpen || false;
  let editingOrderId = window.editingOrderId || null;

  const today = new Date().toISOString().split("T")[0];
  const isOrderToday = (o) => {
    const dStr = o.invoiceDate || (o.createdAt ? o.createdAt.split("T")[0] : "");
    return dStr === today;
  };
  const myTodayOrders = state.orders.filter(o => {
    return o.agentId === (user ? user.id : '') &&
           isOrderToday(o) &&
           o.status !== "CANCELLED";
  });
  const totalTodaySales = myTodayOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const distinctShopsCount = new Set(myTodayOrders.map(o => o.shopId)).size;
  const newShopsToday = state.shops.filter(s => s.createdBy === (user ? user.id : '') && s.createdAt === today).length;

  container.innerHTML = `
    <div class="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row antialiased">
      
      <!-- Mobile Sidebar Backdrop -->
      <div id="fieldSidebarBackdrop" onclick="window.toggleFieldSidebar(false)"
        class="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm transition-opacity md:hidden ${isMobileSidebarOpen ? 'block' : 'hidden'}"></div>

      <!-- ================= LEFT SIDEBAR NAVIGATION ================= -->
      <aside id="fieldSidebar"
        class="fixed md:sticky top-0 left-0 z-50 h-screen w-72 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800/80 transition-transform duration-300 ease-in-out shrink-0 ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}">
        
        <!-- App Logo & Branding -->
        <div class="px-6 py-5 border-b border-slate-800/80 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/25">
              <i data-lucide="truck" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="text-sm font-black text-white tracking-tight">Spanish Trading</div>
              <p class="text-[11px] text-blue-300 font-medium">Field Orders & Route Sales</p>
            </div>
          </div>
          <button onclick="window.toggleFieldSidebar(false)" class="md:hidden text-slate-400 hover:text-white p-1">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Current User Profile Card in Sidebar -->
        <div class="p-4 mx-3 my-3 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-black text-sm shrink-0">
            ${user && user.fullName ? user.fullName.charAt(0).toUpperCase() : "S"}
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-white truncate">${user ? user.fullName : "Sales Agent"}</div>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span class="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Field Sales Rep</span>
            </div>
          </div>
        </div>

        <!-- Sidebar Navigation Menu -->
        <div class="px-3 py-2 flex-1 overflow-y-auto space-y-6">
          <div>
            <div class="px-3 mb-2 text-[10px] font-black tracking-wider text-slate-400 uppercase">Field Workflow</div>
            <nav class="space-y-1">
              <button data-field-tab="route" onclick="window.switchFieldTab('route')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'route' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="store" class="w-4 h-4"></i>
                  <span>Route & Stores</span>
                </div>
              </button>

              <button data-field-tab="order" onclick="window.switchFieldTab('order')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'order' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="shopping-cart" class="w-4 h-4"></i>
                  <span>Order Taking</span>
                </div>
                <span id="fieldCartBadge" class="px-2 py-0.5 rounded-md text-[10px] font-black bg-blue-500 text-white ${cart.length > 0 ? '' : 'hidden'}">
                  ${cart.length}
                </span>
              </button>

              <button data-field-tab="orders" onclick="window.switchFieldTab('orders')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'orders' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="file-text" class="w-4 h-4"></i>
                  <span>Today's Orders</span>
                </div>
                <span id="fieldTodayOrdersBadge" class="px-2 py-0.5 rounded-md text-[10px] font-black ${activeTab === 'orders' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}">
                  ${myTodayOrders.length}
                </span>
              </button>

              <button data-field-tab="summary" onclick="window.switchFieldTab('summary')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'summary' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="calendar-check" class="w-4 h-4"></i>
                  <span>Daily Sales Log</span>
                </div>
              </button>
            </nav>
          </div>
        </div>

        <!-- Sidebar Bottom Footer -->
        <div class="p-3 border-t border-slate-800/80 space-y-1.5">
          <button onclick="window.openAddShopModal()"
            class="w-full px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/20">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Add Store (Live GPS)</span>
          </button>

          <button onclick="window.confirmLogout()" 
            class="w-full px-3.5 py-2 rounded-xl text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-500/10 flex items-center gap-2.5 transition-all">
            <i data-lucide="log-out" class="w-4 h-4"></i>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <!-- ================= MAIN FULL-SPACE CONTENT AREA ================= -->
      <div class="flex-1 min-w-0 flex flex-col min-h-screen">
        
        <!-- Top App Bar -->
        <header class="bg-white border-b border-slate-200/80 sticky top-0 z-30 shadow-xs">
          <div class="w-full px-4 sm:px-6 py-3 flex justify-between items-center gap-4">
            
            <div class="flex items-center gap-3">
              <button onclick="window.toggleFieldSidebar(true)" 
                class="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
                <i data-lucide="menu" class="w-5 h-5"></i>
              </button>

              <div class="flex items-center gap-2 text-xs text-slate-500">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200/60">
                  <span class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                  <span>Field Agent Active</span>
                </span>
                <span class="text-slate-300 hidden sm:inline">•</span>
                <span class="font-medium hidden sm:inline">${new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>

            <!-- Top Right Action Controls -->
            <div class="flex items-center gap-3">
              <div class="text-right">
                <span class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Today's Sales</span>
                <div class="text-xs sm:text-sm font-black text-slate-900 font-mono">₹${totalTodaySales.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
              </div>

              <button onclick="window.openAddShopModal()"
                class="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span class="hidden sm:inline">Add Store</span>
              </button>
            </div>

          </div>
        </header>

        <!-- Main Full Width Content Canvas -->
        <main class="w-full px-4 sm:px-8 py-5 pb-24 md:pb-6 flex-1 min-w-0" id="fieldContentArea">
          <!-- Rendered dynamically -->
        </main>

      </div>

      <!-- ================= MOBILE BOTTOM NAVIGATION ================= -->
      <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-3 py-2 flex justify-around items-center text-slate-400 shadow-2xl">
        <button data-field-mobile-tab="route" onclick="window.switchFieldTab('route')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'route' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="store" class="w-4 h-4"></i>
          <span class="text-[10px]">Routes</span>
        </button>

        <button data-field-mobile-tab="order" onclick="window.switchFieldTab('order')" class="relative flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'order' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="shopping-cart" class="w-4 h-4"></i>
          <span class="text-[10px]">Order Taking</span>
          ${cart.length > 0 ? `<span class="absolute top-0 right-1 w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>` : ''}
        </button>

        <button data-field-mobile-tab="orders" onclick="window.switchFieldTab('orders')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'orders' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="file-text" class="w-4 h-4"></i>
          <span class="text-[10px]">Today's Orders</span>
        </button>

        <button data-field-mobile-tab="summary" onclick="window.switchFieldTab('summary')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'summary' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="calendar-check" class="w-4 h-4"></i>
          <span class="text-[10px]">Summary</span>
        </button>
      </nav>

    </div>
  `;

  window.toggleFieldSidebar = function(open) {
    window.fieldMobileSidebarOpen = open;
    const sidebar = document.getElementById("fieldSidebar");
    const backdrop = document.getElementById("fieldSidebarBackdrop");
    if (!sidebar || !backdrop) return;
    if (open) {
      sidebar.classList.remove("-translate-x-full");
      backdrop.classList.remove("hidden");
    } else {
      sidebar.classList.add("-translate-x-full");
      backdrop.classList.add("hidden");
    }
  };

  function syncFieldNavHighlight(tab) {
    document.querySelectorAll("[data-field-tab]").forEach(btn => {
      const isAct = btn.getAttribute("data-field-tab") === tab;
      btn.className = `w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${isAct ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`;
    });
    const todayBadge = document.getElementById("fieldTodayOrdersBadge");
    if (todayBadge) {
      todayBadge.className = `px-2 py-0.5 rounded-md text-[10px] font-black ${tab === 'orders' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}`;
      todayBadge.textContent = state.orders.filter(o => o.agentId === (user ? user.id : '') && isOrderToday(o) && o.status !== "CANCELLED").length;
    }
    const cartBadge = document.getElementById("fieldCartBadge");
    if (cartBadge) {
      cartBadge.textContent = cart.length;
      cartBadge.classList.toggle("hidden", cart.length === 0);
    }
    document.querySelectorAll("[data-field-mobile-tab]").forEach(btn => {
      const isAct = btn.getAttribute("data-field-mobile-tab") === tab;
      btn.className = `relative flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${isAct ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}`;
    });
  }

  window.switchFieldTab = function(tab, opts = {}) {
    window.fieldActiveTab = tab;
    activeTab = tab;
    if (!opts.fromHistory && window.pushNavState) {
      window.pushNavState("field", tab);
    }
    window.toggleFieldSidebar(false);
    syncFieldNavHighlight(tab);
    renderFieldScreen();
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  function renderFieldScreen() {
    const area = document.getElementById("fieldContentArea");
    if (!area) return;

    if (activeTab === "route") {
      renderRouteAndShops(area);
    } else if (activeTab === "order") {
      renderOrderTaking(area);
    } else if (activeTab === "orders") {
      renderMyOrders(area);
    } else if (activeTab === "summary") {
      renderDailySummary(area);
    }

    if (window.lucide) lucide.createIcons();
  }

  // ==========================================
  // 1. ROUTE & STORES LIST (Compact cards)
  // ==========================================
  function renderRouteAndShops(container) {
    const shopsInRoute = state.shops.filter(s => s.routeId === selectedRouteId);
    const selectedRoute = state.routes.find(r => r.id === selectedRouteId);

    // Check ALL non-cancelled orders for TODAY across ALL agents (so every agent sees covered shops!)
    const todayOrdersAllAgents = state.orders.filter(o => o.status !== "CANCELLED" && isOrderToday(o));
    const shopTodayMap = {};
    todayOrdersAllAgents.forEach(o => {
      if (!shopTodayMap[o.shopId]) shopTodayMap[o.shopId] = [];
      shopTodayMap[o.shopId].push(o);
    });

    const billedTodayShops = shopsInRoute.filter(s => (shopTodayMap[s.id] || []).some(o => o.status === "BILLED"));
    const orderedPendingShops = shopsInRoute.filter(s => {
      const list = shopTodayMap[s.id] || [];
      return list.length > 0 && !list.some(o => o.status === "BILLED");
    });
    const coveredCount = billedTodayShops.length + orderedPendingShops.length;
    const remainingCount = Math.max(0, shopsInRoute.length - coveredCount);
    const coveragePct = shopsInRoute.length > 0 ? Math.round((coveredCount / shopsInRoute.length) * 100) : 0;

    container.innerHTML = `
      <div class="space-y-4">
        
        <!-- Header & Route Dropdown -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 class="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Territory Route Outlets</h2>
            <p class="text-xs text-slate-500 mt-0.5">Select a store to book an order • Stores ordered/billed today by any agent are highlighted</p>
          </div>

          <div class="flex items-center gap-2 bg-white p-1.5 sm:p-2 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-500 px-2 flex items-center gap-1">
              <i data-lucide="map" class="w-4 h-4 text-blue-600"></i>
              <span>Route:</span>
            </span>
            <select id="routeSelectField"
              class="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50 cursor-pointer">
              ${state.routes.map(r => `
                <option value="${r.id}" ${r.id === selectedRouteId ? 'selected' : ''}>${r.name}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <!-- Route Coverage Dashboard (Today - Across All Agents) -->
        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Today's Route Coverage Dashboard (${today})</div>
              <h3 class="text-sm sm:text-base font-black text-slate-900 mt-0.5">${selectedRoute ? selectedRoute.name : 'Route'}</h3>
              <p class="text-xs text-slate-500">${selectedRoute ? (selectedRoute.area || 'All commercial centers') : ''}</p>
            </div>
            <span class="px-3 py-1 rounded-xl bg-blue-50 text-blue-700 font-black text-xs border border-blue-200/60 font-mono">
              ${coveragePct}% Covered (${coveredCount}/${shopsInRoute.length})
            </span>
          </div>

          <div class="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden flex">
            <div class="bg-emerald-500 h-full transition-all" style="width:${shopsInRoute.length ? (billedTodayShops.length / shopsInRoute.length * 100) : 0}%"></div>
            <div class="bg-amber-400 h-full transition-all" style="width:${shopsInRoute.length ? (orderedPendingShops.length / shopsInRoute.length * 100) : 0}%"></div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-bold text-slate-500 uppercase">Total Stores</div>
              <div class="text-lg font-black text-slate-900 font-mono">${shopsInRoute.length}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <div class="text-[10px] font-bold text-emerald-700 uppercase">Billed Today</div>
              <div class="text-lg font-black text-emerald-700 font-mono">${billedTodayShops.length}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
              <div class="text-[10px] font-bold text-amber-700 uppercase">Ordered (Pending)</div>
              <div class="text-lg font-black text-amber-700 font-mono">${orderedPendingShops.length}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-rose-50 border border-rose-200">
              <div class="text-[10px] font-bold text-rose-700 uppercase">Remaining</div>
              <div class="text-lg font-black text-rose-700 font-mono">${remainingCount}</div>
            </div>
          </div>
        </div>

        <!-- Stores Grid in Compact Responsive Cards (Color Highlighted for Covered Today!) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${shopsInRoute.length > 0 ? shopsInRoute.map(shop => {
            const isSelected = activeShop && activeShop.id === shop.id;
            const todayOrders = shopTodayMap[shop.id] || [];
            const isBilledToday = todayOrders.some(o => o.status === "BILLED");
            const isOrderedToday = todayOrders.length > 0;
            const latestToday = todayOrders[0] || null;
            const todayAmt = todayOrders.reduce((s, o) => s + (parseFloat(o.totalAmount) || 0), 0);

            const cardClass = isBilledToday
              ? "bg-emerald-50/80 border-emerald-500 ring-1 ring-emerald-400/40"
              : isOrderedToday
                ? "bg-amber-50/80 border-amber-400 ring-1 ring-amber-300/40"
                : (isSelected ? "bg-white border-blue-600 ring-2 ring-blue-500/20" : "bg-white border-slate-200/80");

            return `
              <div onclick="window.selectShopForOrder('${shop.id}')"
                class="p-4 rounded-2xl border ${cardClass} shadow-xs hover:shadow-md cursor-pointer transition-all flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-start gap-2 mb-1.5">
                    <div class="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2 min-w-0">
                      <div class="w-7 h-7 rounded-lg ${isBilledToday ? 'bg-emerald-600 text-white' : isOrderedToday ? 'bg-amber-500 text-white' : 'bg-blue-50 text-blue-600'} flex items-center justify-center shrink-0">
                        <i data-lucide="${isBilledToday ? 'check-circle-2' : isOrderedToday ? 'clock' : 'store'}" class="w-3.5 h-3.5"></i>
                      </div>
                      <span class="leading-tight truncate">${shop.name}</span>
                    </div>
                    ${isBilledToday ? `<span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-black uppercase shrink-0">Billed</span>`
                      : isOrderedToday ? `<span class="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-black uppercase shrink-0">Ordered</span>`
                      : `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[9px] font-bold uppercase shrink-0">Pending</span>`}
                  </div>

                  ${isOrderedToday ? `
                    <div class="text-[11px] font-bold ${isBilledToday ? 'text-emerald-800 bg-emerald-100/70' : 'text-amber-800 bg-amber-100/70'} px-2.5 py-1 rounded-lg mb-2 flex items-center justify-between gap-2">
                      <span class="truncate">By: ${latestToday.agentName || 'Agent'}</span>
                      <span class="font-mono shrink-0">₹${todayAmt.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                    </div>
                  ` : ''}

                  <div class="text-xs text-slate-600 mt-1 space-y-0.5">
                    <div>Mgr: <b>${shop.ownerName || 'N/A'}</b> • Ph: ${shop.phone || 'N/A'}</div>
                    <div class="text-slate-500 flex items-center gap-1">
                      <i data-lucide="map-pin" class="w-3 h-3 text-red-500 shrink-0"></i>
                      <span class="truncate">${shop.address || 'Local Market'}</span>
                    </div>
                    ${shop.latitude ? `
                      <div class="text-[10px] text-emerald-700 font-mono flex items-center gap-1 pt-0.5 font-bold">
                        <i data-lucide="crosshair" class="w-3 h-3"></i>
                        <span>GPS: ${shop.latitude.toFixed(4)}, ${shop.longitude.toFixed(4)}</span>
                      </div>
                    ` : ''}
                  </div>
                </div>

                <div class="pt-3 mt-3 border-t ${isBilledToday ? 'border-emerald-200' : isOrderedToday ? 'border-amber-200' : 'border-slate-100'} flex items-center justify-between">
                  <span class="text-[11px] font-semibold ${isBilledToday ? 'text-emerald-700' : isOrderedToday ? 'text-amber-700' : 'text-slate-400'}">
                    ${isOrderedToday ? `${todayOrders.length} order(s) today` : 'Tap to book order'}
                  </span>
                  <button class="px-3 py-1 rounded-xl ${isBilledToday ? 'bg-emerald-600 hover:bg-emerald-700' : isOrderedToday ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-600 hover:bg-blue-700'} text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all">
                    <span>${isOrderedToday ? 'New Order' : 'Book Order'}</span>
                    <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
            `;
          }).join('') : `
            <div class="col-span-full bg-white p-10 rounded-2xl border border-slate-200/80 text-center text-slate-400 text-xs">
              <i data-lucide="store" class="w-8 h-8 mx-auto mb-2 text-slate-300"></i>
              <p class="font-bold text-slate-700">No stores found in this route</p>
              <p class="text-slate-400 mt-1">Use the <b>'Add Store'</b> button to register outlets with live GPS.</p>
            </div>
          `}
        </div>

      </div>
    `;

    document.getElementById("routeSelectField").addEventListener("change", (e) => {
      selectedRouteId = e.target.value;
      window.fieldSelectedRouteId = selectedRouteId;
      renderRouteAndShops(container);
      if (window.lucide) lucide.createIcons();
    });

    // Clear any stale previous cart/editing order whenever opening a store from Route & Stores
    window.selectShopForOrder = function(shopId) {
      activeShop = state.shops.find(s => s.id === shopId);
      window.fieldActiveShop = activeShop;
      editingOrderId = null;
      window.editingOrderId = null;
      window.editingInvoiceNumber = null;
      cart = [];
      window.fieldCart = [];
      window.fieldRefNo = "";
      window.fieldRemarks = "";
      window.productSearchQuery = "";
      window.switchFieldTab("order");
    };
  }

  // ==========================================
  // 2. ORDER TAKING & CATALOG (With Dynamic Price Overrides)
  // ==========================================
  function renderOrderTaking(container) {
    if (!activeShop) {
      container.innerHTML = `
        <div class="bg-white p-10 rounded-2xl border border-slate-200/80 text-center max-w-md mx-auto my-8 shadow-xs">
          <i data-lucide="store" class="w-10 h-10 text-slate-300 mx-auto mb-2"></i>
          <h4 class="font-bold text-slate-900 text-base">No Client Store Selected</h4>
          <p class="text-xs text-slate-500 mt-1 mb-4">Please pick a store from your assigned route before opening the product catalog.</p>
          <button onclick="window.switchFieldTab('route')"
            class="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all">
            Browse Route Stores
          </button>
        </div>
      `;
      return;
    }

    let searchQuery = window.productSearchQuery || "";
    const filteredProducts = state.products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    let subtotalAmount = 0;
    let totalDiscountAmount = 0;
    let totalGstAmount = 0;

    // Order-level ERP metadata defaults
    window.fieldGstMode = window.fieldGstMode || "EXCLUDED"; // INCLUDED / EXCLUDED
    window.fieldGstType = window.fieldGstType || "B2C"; // B2C / B2B
    window.fieldBillType = window.fieldBillType || "TVM B2C";
    window.fieldPaymentMode = window.fieldPaymentMode || "Cash";
    window.fieldVehicle = window.fieldVehicle || "KL21V2875";
    window.fieldGodown = window.fieldGodown || "Main Location";
    window.fieldSaleRateType = window.fieldSaleRateType || "Sale Rate";
    window.fieldBankName = window.fieldBankName || "";
    window.fieldRefNo = window.fieldRefNo || "";
    window.fieldRemarks = window.fieldRemarks || "";
    window.fieldPackedBy = window.fieldPackedBy || "";
    window.fieldPrintSize = window.fieldPrintSize || "FULL";
    window.isGstBill = window.isGstBill || window.fieldGstType === "B2B" || window.fieldGstMode === "INCLUDED";
    window.fieldGstRate = window.fieldGstRate !== undefined ? window.fieldGstRate : 18;

    cart.forEach(item => {
      const origPrice = item.originalPrice || 0;
      const unitPrice = item.unitPrice !== undefined ? item.unitPrice : origPrice;
      const qty = parseFloat(item.quantity) || 1;
      const gross = unitPrice * qty;
      const disAmt = parseFloat(item.disAmt) || 0;
      const afterDisc = Math.max(0, gross - disAmt);
      const itemGst = window.isGstBill ? (parseFloat(item.gstRate) || window.fieldGstRate || 0) : 0;
      let lineTaxable = afterDisc;
      let lineGst = 0;
      if (itemGst > 0) {
        if (window.fieldGstMode === "INCLUDED") {
          lineTaxable = afterDisc / (1 + itemGst / 100);
          lineGst = afterDisc - lineTaxable;
        } else {
          lineTaxable = afterDisc;
          lineGst = afterDisc * (itemGst / 100);
        }
      }
      subtotalAmount += lineTaxable;
      totalGstAmount += lineGst;
      totalDiscountAmount += disAmt + Math.max(0, (origPrice - unitPrice) * qty);
    });
    const rawOrderTotal = subtotalAmount + totalGstAmount;
    const roundedOrderTotal = Math.round(rawOrderTotal);
    const orderRoundOff = Math.round((roundedOrderTotal - rawOrderTotal) * 100) / 100;

    const shopTodayOrders = state.orders.filter(o => o.shopId === activeShop.id && o.status !== "CANCELLED" && isOrderToday(o));

    container.innerHTML = `
      <div class="space-y-4">
        
        <!-- Today's Order Notice (shown ONLY if this store already has an order TODAY) -->
        ${shopTodayOrders.length > 0 && !editingOrderId ? `
          <div class="bg-emerald-50 border border-emerald-300 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2 text-emerald-900">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0"></i>
              <span><b>Already Ordered Today:</b> ${shopTodayOrders[0].invoiceNumber} by <b>${shopTodayOrders[0].agentName}</b> — ₹${(shopTodayOrders[0].totalAmount || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })} (${shopTodayOrders[0].status})</span>
            </div>
            <button onclick="window.startEditFieldOrder('${shopTodayOrders[0].id}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]">Load Today's Order</button>
          </div>
        ` : ''}

        <!-- Active Store Banner & Search -->
        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                ${editingOrderId ? '✏️ Editing Existing Order:' : 'Booking Order For:'}
              </span>
              ${editingOrderId ? `<span class="px-2 py-0.5 rounded text-[10px] bg-amber-100 text-amber-800 font-mono font-bold">${window.editingInvoiceNumber || editingOrderId}</span>` : ''}
            </div>
            <h3 class="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2 mt-0.5">
              <i data-lucide="store" class="w-4 h-4 text-blue-600"></i>
              <span>${activeShop.name}</span>
            </h3>
            <p class="text-xs text-slate-500">${activeShop.address || 'Local Market'} • Ph: ${activeShop.phone || 'N/A'}</p>
          </div>

          <div class="flex items-center gap-2 w-full sm:w-auto">
            <div class="relative flex-1 sm:w-64">
              <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3 pointer-events-none"></i>
              <input type="text" id="productSearchInput" value="${searchQuery}" placeholder="Search Food & Cleaning..."
                class="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20">
            </div>
            <button onclick="window.switchFieldTab('route')" class="text-xs text-slate-500 hover:text-slate-800 font-bold underline shrink-0">
              Switch
            </button>
          </div>
        </div>

        <!-- Products Catalog Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${filteredProducts.map(prod => {
            const isOutOfStock = prod.currentStock <= 0;
            const inCartItem = cart.find(c => c.productId === prod.id);

            return `
              <div class="bg-white p-4 rounded-2xl border ${isOutOfStock ? 'border-red-200 bg-red-50/15' : 'border-slate-200/80'} shadow-xs flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-start gap-2">
                    <div>
                      <h4 class="font-bold text-slate-900 text-xs sm:text-sm leading-snug">${prod.name}</h4>
                      <p class="text-[11px] text-slate-400 mt-0.5">${prod.category} • ${prod.unit}</p>
                    </div>
                    <div class="text-right shrink-0">
                      <div class="text-xs sm:text-sm font-black text-slate-900 font-mono">₹${prod.price}</div>
                      <div class="text-[10px] text-slate-400 font-bold">${prod.gstRate || 5}% GST</div>
                    </div>
                  </div>

                  <div class="mt-2.5">
                    ${isOutOfStock ? `
                      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold ring-1 ring-red-600/20">
                        <i data-lucide="alert-triangle" class="w-3 h-3"></i>
                        <span>Depleted (Shortage Pre-Order)</span>
                      </span>
                    ` : `
                      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold ring-1 ring-emerald-600/20">
                        <i data-lucide="check" class="w-3 h-3"></i>
                        <span>${prod.currentStock} ${prod.unit} Available</span>
                      </span>
                    `}
                  </div>
                </div>

                <!-- Add / Quantity Controls -->
                <div class="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                  <span class="text-[11px] font-mono text-slate-400 font-semibold">${prod.sku || prod.id}</span>

                  <div>
                    ${inCartItem ? `
                      <div class="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                        <button onclick="window.updateCartQty('${prod.id}', -1)"
                          class="w-6 h-6 rounded-lg bg-white text-slate-700 font-bold flex items-center justify-center shadow-xs text-xs">-</button>
                        <span class="text-xs font-black px-1.5">${inCartItem.quantity}</span>
                        <button onclick="window.updateCartQty('${prod.id}', 1)"
                          class="w-6 h-6 rounded-lg bg-white text-slate-700 font-bold flex items-center justify-center shadow-xs text-xs">+</button>
                      </div>
                    ` : `
                      ${isOutOfStock ? `
                        <button onclick="window.addToCartAsShortage('${prod.id}')"
                          class="px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all">
                          <i data-lucide="alert-circle" class="w-3 h-3"></i>
                          <span>Pre-Order</span>
                        </button>
                      ` : `
                        <button onclick="window.addToCart('${prod.id}')"
                          class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all">
                          <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                          <span>Add to Order</span>
                        </button>
                      `}
                    `}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Sticky Cart & Dynamic Price Negotiation Bar -->
        ${cart.length > 0 ? `
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xl space-y-3 sticky bottom-4 z-20">
            
            <div class="flex flex-wrap justify-between items-center gap-2 pb-2 border-b border-slate-100 text-xs">
              <span class="font-bold text-slate-700 flex items-center gap-1.5 min-w-0">
                <i data-lucide="shopping-bag" class="w-4 h-4 text-blue-600 shrink-0"></i>
                <span class="truncate">Order Summary (${cart.length} Products) - Negotiated Rates:</span>
              </span>
              <button onclick="window.clearFieldCart()" class="px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px] shrink-0 transition-all">Clear All</button>
            </div>

            <!-- Cart Items with Price Overrides & Delete Button -->
            <div class="space-y-2 max-h-48 overflow-y-auto pr-1">
              ${cart.map(it => {
                const prod = state.products.find(p => p.id === it.productId);
                const stdPrice = it.originalPrice || (prod ? prod.price : 0);
                const curPrice = it.unitPrice !== undefined ? it.unitPrice : stdPrice;
                const isDiscounted = curPrice < stdPrice;

                return `
                  <div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-2 text-xs">
                    <div class="min-w-0 flex-1">
                      <div class="font-bold text-slate-900 truncate">${it.productName || (prod ? prod.name : 'Item')}</div>
                      <div class="text-[11px] text-slate-500 flex flex-wrap items-center gap-2">
                        <span>Wholesale Std: ₹${stdPrice}</span>
                        ${isDiscounted ? `
                          <span class="text-red-600 font-bold bg-red-100/80 px-1.5 py-0.2 rounded text-[10px]">
                            ₹${stdPrice - curPrice} Discount Applied
                          </span>
                        ` : ''}
                      </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-between lg:justify-end">
                      <div class="flex items-center gap-1">
                        <label class="text-[11px] text-slate-500 font-bold">Qty:</label>
                        <input type="number" min="1" value="${it.quantity}"
                          onchange="window.setCartItemQuantity('${it.productId}', this.value)"
                          class="w-12 px-1.5 py-1 text-center font-bold font-mono bg-white border border-slate-300 rounded-lg text-xs">
                      </div>

                      <div class="flex items-center gap-1">
                        <label class="text-[10px] text-emerald-700 font-bold">Free:</label>
                        <input type="number" min="0" value="${it.freeQty || 0}"
                          onchange="window.setCartItemField('${it.productId}', 'freeQty', this.value)"
                          class="w-11 px-1 py-1 text-center font-bold font-mono bg-emerald-50 border border-emerald-200 rounded-lg text-xs">
                      </div>

                      <div class="flex items-center gap-1">
                        <label class="text-[10px] text-amber-700 font-bold">Dis₹:</label>
                        <input type="number" step="0.5" min="0" value="${it.disAmt || 0}"
                          onchange="window.setCartItemField('${it.productId}', 'disAmt', this.value)"
                          class="w-14 px-1 py-1 text-right font-bold font-mono bg-amber-50 border border-amber-200 rounded-lg text-xs">
                      </div>

                      <div class="flex items-center gap-1">
                        <label class="text-[11px] text-slate-500 font-bold">Rate (₹):</label>
                        <input type="number" step="0.5" value="${curPrice}"
                          onchange="window.setCartItemPrice('${it.productId}', this.value)"
                          title="Modify rate for customer discount"
                          class="w-16 px-1.5 py-1 text-right font-black font-mono ${isDiscounted ? 'text-red-700 bg-red-50 border-red-300' : 'text-slate-900 bg-white border-slate-300'} border rounded-lg text-xs">
                      </div>

                      <div class="text-right min-w-[66px]">
                        <span class="font-mono font-black text-slate-900">₹${(Math.max(0, curPrice * it.quantity - (parseFloat(it.disAmt) || 0))).toFixed(2)}</span>
                      </div>

                      <button type="button" onclick="window.removeCartItem('${it.productId}')"
                        class="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition-all shrink-0"
                        title="Remove item from order">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- ERP Billing Options: GST Mode, B2B/B2C, Bill Type, Payment Mode, Vehicle, Godown -->
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <label class="block text-[10px] font-bold text-slate-500 mb-0.5">GST Mode</label>
                <select onchange="window.setFieldMeta('fieldGstMode', this.value)" class="w-full text-[11px] font-bold bg-white border border-slate-300 rounded-lg px-2 py-1">
                  <option value="EXCLUDED" ${window.fieldGstMode === 'EXCLUDED' ? 'selected' : ''}>GST Excluded</option>
                  <option value="INCLUDED" ${window.fieldGstMode === 'INCLUDED' ? 'selected' : ''}>GST Included</option>
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 mb-0.5">B2B / B2C</label>
                <select onchange="window.setFieldGstType(this.value)" class="w-full text-[11px] font-bold bg-white border border-slate-300 rounded-lg px-2 py-1">
                  <option value="B2C" ${window.fieldGstType === 'B2C' ? 'selected' : ''}>B2C</option>
                  <option value="B2B" ${window.fieldGstType === 'B2B' ? 'selected' : ''}>B2B</option>
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Bill Type</label>
                <select onchange="window.setFieldMeta('fieldBillType', this.value, false)" class="w-full text-[11px] font-bold bg-white border border-slate-300 rounded-lg px-2 py-1">
                  ${(window.ERP_MASTERS ? window.ERP_MASTERS.billTypes : ["TVM B2C", "TVM B2B"]).map(bt => `<option value="${bt}" ${window.fieldBillType === bt ? 'selected' : ''}>${bt}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Cash / Credit</label>
                <select onchange="window.setFieldMeta('fieldPaymentMode', this.value)" class="w-full text-[11px] font-bold bg-white border border-slate-300 rounded-lg px-2 py-1">
                  <option value="Cash" ${window.fieldPaymentMode === 'Cash' ? 'selected' : ''}>Cash</option>
                  <option value="Credit" ${window.fieldPaymentMode === 'Credit' ? 'selected' : ''}>Credit</option>
                  <option value="Bank" ${window.fieldPaymentMode === 'Bank' ? 'selected' : ''}>Bank / UPI</option>
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Vehicle</label>
                <select onchange="window.setFieldMeta('fieldVehicle', this.value, false)" class="w-full text-[11px] font-bold bg-white border border-slate-300 rounded-lg px-2 py-1">
                  ${(window.ERP_MASTERS ? window.ERP_MASTERS.vehicles : ["KL21V2875"]).map(v => `<option value="${v}" ${window.fieldVehicle === v ? 'selected' : ''}>${v}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Godown</label>
                <select onchange="window.setFieldMeta('fieldGodown', this.value, false)" class="w-full text-[11px] font-bold bg-white border border-slate-300 rounded-lg px-2 py-1">
                  ${(window.ERP_MASTERS ? window.ERP_MASTERS.godowns : ["Main Location"]).map(g => `<option value="${g}" ${window.fieldGodown === g ? 'selected' : ''}>${g}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <input type="text" value="${window.fieldRefNo}" oninput="window.setFieldMeta('fieldRefNo', this.value, false)" placeholder="Ref No (optional)" class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px]">
              <select onchange="window.setFieldMeta('fieldPackedBy', this.value, false)" class="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px]">
                <option value="">Packed By</option>
                ${(window.ERP_MASTERS ? window.ERP_MASTERS.packedByList : []).map(p => `<option value="${p}" ${window.fieldPackedBy === p ? 'selected' : ''}>${p}</option>`).join('')}
              </select>
              <select onchange="window.setFieldMeta('fieldPrintSize', this.value, false)" class="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px]">
                ${(window.ERP_MASTERS ? window.ERP_MASTERS.printSizes : ["FULL", "THERMAL"]).map(ps => `<option value="${ps}" ${window.fieldPrintSize === ps ? 'selected' : ''}>Print: ${ps}</option>`).join('')}
              </select>
              <input type="text" value="${window.fieldRemarks}" oninput="window.setFieldMeta('fieldRemarks', this.value, false)" placeholder="Remarks" class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px]">
            </div>

            <!-- Totals & Submit -->
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-1">
              <div class="flex flex-wrap items-center gap-4">
                <div>
                  <span class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Final Order Total</span>
                  <div class="text-xl sm:text-2xl font-black text-slate-900 font-mono">
                    ₹${roundedOrderTotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                  </div>
                </div>
                <div class="text-[11px] text-slate-500 font-mono space-y-0.5">
                  <div>Taxable: ₹${subtotalAmount.toFixed(2)} | GST: ₹${totalGstAmount.toFixed(2)}</div>
                  <div>Disc: -₹${totalDiscountAmount.toFixed(2)} | Round: ${orderRoundOff >= 0 ? '+' : ''}${orderRoundOff.toFixed(2)}</div>
                </div>
              </div>

              <div class="flex items-center gap-2 w-full sm:w-auto">
                <button type="button" onclick="window.cancelCurrentFieldOrder()"
                  class="px-4 py-2.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-1.5 transition-all">
                  <i data-lucide="x-circle" class="w-4 h-4"></i>
                  <span>${editingOrderId ? 'Cancel Edit' : 'Cancel Order'}</span>
                </button>

                <button onclick="window.submitFieldOrder()"
                  class="flex-1 sm:flex-initial px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/25 text-xs flex items-center justify-center gap-2 transition-all">
                  <i data-lucide="check-circle" class="w-4 h-4"></i>
                  <span>${editingOrderId ? 'Save Updated Order' : 'Confirm & Submit Order'}</span>
                </button>
              </div>
            </div>

          </div>
        ` : ''}

      </div>
    `;

    document.getElementById("productSearchInput").addEventListener("input", (e) => {
      const pos = e.target.selectionStart;
      window.productSearchQuery = e.target.value;
      searchQuery = e.target.value;
      renderOrderTaking(container);
      if (window.restoreInputFocus) window.restoreInputFocus("productSearchInput", pos);
    });

    window.removeCartItem = function(productId) {
      cart = cart.filter(c => c.productId !== productId);
      window.fieldCart = cart;
      syncFieldNavHighlight(activeTab);
      renderOrderTaking(container);
      if (window.lucide) lucide.createIcons();
      window.showToast("Item removed from order.");
    };

    window.cancelCurrentFieldOrder = function() {
      if (confirm(editingOrderId ? "Cancel editing this order and discard unsaved changes?" : "Cancel this order and clear all items from the cart?")) {
        window.editingOrderId = null;
        window.editingInvoiceNumber = null;
        editingOrderId = null;
        cart = [];
        window.fieldCart = [];
        window.fieldRefNo = "";
        window.fieldRemarks = "";
        syncFieldNavHighlight(activeTab);
        renderOrderTaking(container);
        if (window.lucide) lucide.createIcons();
        window.showToast("Order cancelled and cart cleared.");
      }
    };

    window.addToCart = function(productId) {
      const prod = state.products.find(p => p.id === productId);
      const origPrice = prod ? prod.price : 0;
      cart.push({
        productId,
        productName: prod ? prod.name : 'Item',
        barcode: prod ? prod.barcode : '',
        godown: window.fieldGodown || (prod ? prod.godown : 'Main Location'),
        unit: prod ? prod.unit : 'Pcs',
        gstRate: prod ? (parseFloat(prod.gstRate) || 0) : 18,
        quantity: 1,
        freeQty: 0,
        disAmt: 0,
        disPct: 0,
        originalPrice: origPrice,
        unitPrice: origPrice,
        isShortage: false
      });
      window.fieldCart = cart;
      renderOrderTaking(container);
    };

    window.addToCartAsShortage = function(productId) {
      const prod = state.products.find(p => p.id === productId);
      const qtyStr = prompt(`'${prod ? prod.name : 'Product'}' is currently out of stock.\nEnter requested pre-order quantity:`, "1");
      if (qtyStr) {
        const q = parseInt(qtyStr, 10);
        if (!isNaN(q) && q > 0) {
          const origPrice = prod ? prod.price : 0;
          cart.push({
            productId,
            productName: prod ? prod.name : 'Item',
            quantity: q,
            originalPrice: origPrice,
            unitPrice: origPrice,
            isShortage: true
          });
          window.fieldCart = cart;
          renderOrderTaking(container);
          window.showToast("Added as shortage pre-order!");
        }
      }
    };

    window.setCartItemField = function(productId, field, val) {
      const item = cart.find(c => c.productId === productId);
      if (!item) return;
      item[field] = parseFloat(val) || 0;
      window.fieldCart = cart;
      renderOrderTaking(container);
    };

    window.setFieldMeta = function(key, val, rerender = true) {
      window[key] = val;
      if (key === "fieldGstMode" && val === "INCLUDED") window.isGstBill = true;
      if (rerender) renderOrderTaking(container);
    };

    window.setFieldGstType = function(val) {
      window.fieldGstType = val;
      window.fieldBillType = val === "B2B" ? "TVM B2B" : "TVM B2C";
      window.isGstBill = val === "B2B" || window.fieldGstMode === "INCLUDED";
      renderOrderTaking(container);
    };

    window.setCartItemPrice = function(productId, priceVal) {
      const item = cart.find(c => c.productId === productId);
      if (!item) return;
      const p = parseFloat(priceVal);
      if (!isNaN(p) && p >= 0) {
        item.unitPrice = p;
        window.fieldCart = cart;
        renderOrderTaking(container);
      }
    };

    window.setCartItemQuantity = function(productId, qtyVal) {
      const item = cart.find(c => c.productId === productId);
      if (!item) return;
      const q = parseInt(qtyVal, 10);
      if (!isNaN(q) && q > 0) {
        item.quantity = q;
      } else {
        cart = cart.filter(c => c.productId !== productId);
      }
      window.fieldCart = cart;
      renderOrderTaking(container);
    };

    window.updateCartQty = function(productId, delta) {
      const item = cart.find(c => c.productId === productId);
      if (!item) return;
      item.quantity += delta;
      if (item.quantity <= 0) {
        cart = cart.filter(c => c.productId !== productId);
      }
      window.fieldCart = cart;
      renderOrderTaking(container);
    };

    window.clearFieldCart = function() {
      cart = [];
      window.fieldCart = [];
      syncFieldNavHighlight(activeTab);
      renderOrderTaking(container);
      if (window.lucide) lucide.createIcons();
    };

    window.isGstBill = window.isGstBill || false;
    window.fieldGstRate = window.fieldGstRate || 5;

    window.toggleGstMode = function(enabled) {
      window.isGstBill = enabled;
      renderOrderTaking(container);
    };

    window.setGstRate = function(rate) {
      window.fieldGstRate = parseInt(rate, 10);
      renderOrderTaking(container);
    };

    window.cancelEditingMode = function() {
      window.editingOrderId = null;
      window.editingInvoiceNumber = null;
      editingOrderId = null;
      window.fieldCart = [];
      cart = [];
      window.showToast("Edit mode cancelled.");
      renderOrderTaking(container);
    };

    window.submitFieldOrder = async function() {
      if (cart.length === 0 || !activeShop) return;
      try {
        const meta = {
          items: cart.map(it => ({ ...it, godown: window.fieldGodown || it.godown || "Main Location" })),
          isGst: window.isGstBill || window.fieldGstType === "B2B" || window.fieldGstMode === "INCLUDED",
          gstRate: window.fieldGstRate,
          gstType: (window.fieldGstType || "B2C").toLowerCase(),
          gstMode: window.fieldGstMode || "EXCLUDED",
          billType: window.fieldBillType || "TVM B2C",
          paymentMode: window.fieldPaymentMode || "Cash",
          vehicle: window.fieldVehicle || "KL21V2875",
          refNo: window.fieldRefNo || "",
          packedBy: window.fieldPackedBy || "",
          printSize: window.fieldPrintSize || "FULL",
          remarks: window.fieldRemarks || ""
        };
        if (editingOrderId) {
          await state.updateOrder(editingOrderId, meta);
          window.showToast(`Order ${window.editingInvoiceNumber || ''} updated successfully!`);
          window.editingOrderId = null;
          window.editingInvoiceNumber = null;
          editingOrderId = null;
        } else {
          await state.createOrder({
            shopId: activeShop.id,
            ...meta
          });
          window.showToast("Order booked successfully! Warehouse inventory updated.");
        }

        window.fieldCart = [];
        cart = [];
        window.fieldRefNo = "";
        window.fieldRemarks = "";
        window.switchFieldTab("orders");
      } catch (err) {
        alert("Failed to submit order: " + err.message);
      }
    };
  }

  // ==========================================
  // 3. TODAY'S PLACED ORDERS (Today ONLY, This Staff ONLY, Route-wise filter)
  // ==========================================
  function renderMyOrders(container) {
    const selectedOrderRoute = window.fieldTodayOrdersRouteFilter || "ALL";
    const allMyTodayOrders = state.orders.filter(o =>
      o.agentId === (user ? user.id : '') &&
      isOrderToday(o) &&
      o.status !== "CANCELLED"
    );

    // Route-wise counts for today's orders
    const routeCountMap = {};
    allMyTodayOrders.forEach(o => {
      const rId = o.routeId || "UNASSIGNED";
      routeCountMap[rId] = (routeCountMap[rId] || 0) + 1;
    });

    const myOrders = allMyTodayOrders.filter(o => {
      if (selectedOrderRoute === "ALL") return true;
      return (o.routeId || "UNASSIGNED") === selectedOrderRoute;
    });

    const filteredTotalAmt = myOrders.reduce((sum, o) => sum + (parseFloat(o.totalAmount) || 0), 0);

    container.innerHTML = `
      <div class="space-y-4">
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 class="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Today's Orders (${today})</h2>
            <p class="text-xs text-slate-500 mt-0.5">Showing only <b>${user ? user.fullName : 'your'}</b> orders taken today • Filter route-wise below</p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <select id="fieldTodayRouteSelect" onchange="window.setFieldTodayOrdersRoute(this.value)"
              class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-xs outline-none">
              <option value="ALL" ${selectedOrderRoute === "ALL" ? "selected" : ""}>All Routes (${allMyTodayOrders.length})</option>
              ${state.routes.map(r => `
                <option value="${r.id}" ${selectedOrderRoute === r.id ? "selected" : ""}>${r.name} (${routeCountMap[r.id] || 0})</option>
              `).join('')}
            </select>

            <span class="px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 font-mono shadow-xs">
              ${myOrders.length} Orders • ₹${filteredTotalAmt.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        <!-- Quick Route-wise Filter Pills -->
        <div class="flex flex-wrap gap-1.5 text-xs">
          <button onclick="window.setFieldTodayOrdersRoute('ALL')"
            class="px-3 py-1 rounded-full font-bold transition-all ${selectedOrderRoute === 'ALL' ? 'bg-blue-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}">
            All Routes (${allMyTodayOrders.length})
          </button>
          ${state.routes.filter(r => routeCountMap[r.id] > 0).map(r => `
            <button onclick="window.setFieldTodayOrdersRoute('${r.id}')"
              class="px-3 py-1 rounded-full font-bold transition-all ${selectedOrderRoute === r.id ? 'bg-blue-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}">
              ${r.name} (${routeCountMap[r.id]})
            </button>
          `).join('')}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${myOrders.length > 0 ? myOrders.map(ord => {
            const isBilled = ord.status === "BILLED";

            return `
              <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-start">
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="font-mono text-xs font-bold text-blue-600">${ord.invoiceNumber}</span>
                        <span class="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold">${ord.routeName || 'Route'}</span>
                      </div>
                      <h4 class="font-bold text-slate-900 text-sm sm:text-base mt-0.5">${ord.shopName}</h4>
                      <p class="text-[11px] text-slate-400">${new Date(ord.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
                    </div>

                    <div class="text-right">
                      <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${isBilled ? 'bg-purple-50 text-purple-700 ring-1 ring-purple-600/20' : 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20'}">
                        ${isBilled ? 'Settled & Billed' : 'Pending Billing'}
                      </span>
                      <div class="font-black text-slate-900 text-base mt-1 font-mono">₹${ord.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
                    </div>
                  </div>

                  <div class="flex flex-wrap gap-1.5 mt-1.5 text-[10px] font-bold">
                    <span class="px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 uppercase">${ord.gstType || (ord.isGst ? 'b2b' : 'b2c')}</span>
                    <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">${ord.billType || 'TVM B2C'}</span>
                    <span class="px-1.5 py-0.5 rounded ${ord.paymentMode === 'Credit' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}">${ord.paymentMode || 'Cash'}</span>
                    ${ord.vehicle ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono">${ord.vehicle}</span>` : ''}
                    ${(ord.balanceAmount || 0) > 0 ? `<span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 font-mono">Bal: ₹${(ord.balanceAmount).toFixed(0)}</span>` : ''}
                  </div>

                  ${ord.discountAmount > 0 ? `
                    <div class="text-[11px] text-red-600 font-bold bg-red-50 px-2 py-1 rounded-lg border border-red-200 inline-block mt-1">
                      ⚠️ Discount: ₹${ord.discountAmount.toFixed(2)} Given
                    </div>
                  ` : ''}

                  <!-- Items Preview -->
                  <div class="mt-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
                    ${ord.items.map(it => `
                      <div class="flex justify-between items-center py-0.5">
                        <span class="font-medium text-slate-800">${it.productName} × ${it.quantity}${it.freeQty > 0 ? ` <b class="text-emerald-700">+${it.freeQty} Free</b>` : ''}</span>
                        <span class="font-mono font-bold text-slate-900">₹${it.subtotal.toFixed(2)}</span>
                      </div>
                    `).join('')}
                    ${ord.isGst ? `
                      <div class="pt-1 border-t border-slate-200 flex justify-between text-[11px] text-slate-500 font-medium">
                        <span>GST Tax (${ord.gstRate || 5}%):</span>
                        <span>₹${(ord.gstAmount || 0).toFixed(2)}</span>
                      </div>
                    ` : ''}
                  </div>
                </div>

                <!-- Actions: PDF, Collect/Sign, Edit, Delete -->
                <div class="flex items-center gap-1.5 pt-2 border-t border-slate-100">
                  <button onclick="window.downloadInvoicePDF(window.appState.orders.find(o => o.id === '${ord.id}'))"
                    class="py-1.5 px-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1 transition-all" title="Download Invoice PDF">
                    <i data-lucide="file-down" class="w-3.5 h-3.5 text-blue-600"></i>
                    <span>PDF</span>
                  </button>

                  <button onclick="window.openCollectionModal('${ord.id}')"
                    class="py-1.5 px-2.5 rounded-xl border border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-xs font-bold flex items-center gap-1 transition-all" title="Collect Amount & Signature">
                    <i data-lucide="wallet" class="w-3.5 h-3.5"></i>
                    <span>Collect</span>
                  </button>

                  <button onclick="window.startEditFieldOrder('${ord.id}')"
                    class="flex-1 py-1.5 rounded-xl border border-blue-200 text-blue-700 hover:bg-blue-50 text-xs font-bold flex items-center justify-center gap-1 transition-all">
                    <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                    <span>Edit</span>
                  </button>

                  <button onclick="window.deleteFieldOrder('${ord.id}')"
                    class="py-1.5 px-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold flex items-center justify-center gap-1 transition-all" title="Remove Order completely">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
            `;
          }).join('') : `
            <div class="col-span-full bg-white p-12 rounded-2xl border border-slate-200/80 text-center text-slate-400 text-xs">
              No orders recorded by your account today.
            </div>
          `}
        </div>

      </div>
    `;

    window.setFieldTodayOrdersRoute = function(rId) {
      window.fieldTodayOrdersRouteFilter = rId;
      renderMyOrders(container);
      if (window.lucide) lucide.createIcons();
    };

    window.deleteFieldOrder = async function(orderId) {
      if (confirm("Are you sure you want to completely remove this order? Items will be returned to stock inventory.")) {
        await state.deleteOrder(orderId);
        window.showToast("Order removed from list!");
        syncFieldNavHighlight(activeTab);
        renderMyOrders(container);
        if (window.lucide) lucide.createIcons();
      }
    };

    window.startEditFieldOrder = function(orderId) {
      const order = state.orders.find(o => o.id === orderId);
      if (!order) return;
      activeShop = state.shops.find(s => s.id === order.shopId);
      window.fieldActiveShop = activeShop;
      cart = order.items.map(it => ({
        productId: it.productId,
        productName: it.productName,
        barcode: it.barcode || '',
        godown: it.godown || 'Main Location',
        unit: it.unit || 'Pcs',
        gstRate: it.gstRate || 0,
        quantity: it.quantity,
        freeQty: it.freeQty || 0,
        disAmt: it.disAmt || 0,
        disPct: it.disPct || 0,
        originalPrice: it.originalPrice || it.unitPrice,
        unitPrice: it.unitPrice,
        isShortage: it.isShortage
      }));
      window.fieldCart = cart;
      window.editingOrderId = order.id;
      window.editingInvoiceNumber = order.invoiceNumber;
      window.isGstBill = order.isGst;
      window.fieldGstRate = order.gstRate || 18;
      window.fieldGstType = (order.gstType || (order.isGst ? 'b2b' : 'b2c')).toUpperCase();
      window.fieldGstMode = order.gstMode || 'EXCLUDED';
      window.fieldBillType = order.billType || 'TVM B2C';
      window.fieldPaymentMode = order.paymentMode || 'Cash';
      window.fieldVehicle = order.vehicle || 'KL21V2875';
      window.fieldRefNo = order.refNo || '';
      window.fieldRemarks = order.remarks || '';
      window.fieldPackedBy = order.packedBy || '';

      window.showToast("Order loaded into order-taking form for revision.");
      window.switchFieldTab("order");
    };
  }

  // ==========================================
  // 4. DAILY SUMMARY & ACTIVITY
  // ==========================================
  function renderDailySummary(container) {
    container.innerHTML = `
      <div class="space-y-4">
        
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Today's Field Activity Summary</h2>
            <p class="text-xs text-slate-500 mt-0.5">Real-time log of booked orders, client touchpoints, and GPS on-boarding</p>
          </div>
          <span class="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-200">
            Live Verified
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Revenue</span>
            <div class="text-2xl font-black text-slate-900 font-mono mt-2">₹${totalTodaySales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-slate-500 mt-1">${myTodayOrders.length} Invoices Booked</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Outlets Visited</span>
            <div class="text-2xl font-black text-slate-900 font-mono mt-2">${distinctShopsCount} Stores</div>
            <div class="text-xs text-slate-500 mt-1">Distinct route stores</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">New Stores Added</span>
            <div class="text-2xl font-black text-blue-600 font-mono mt-2">${newShopsToday} New Clients</div>
            <div class="text-xs text-slate-500 mt-1">Captured with GPS Coordinates</div>
          </div>
        </div>

      </div>
    `;
  }

  // Initial render
  renderFieldScreen();
};

/**
 * Billing & Accounts Staff View (Office Billing & Accounts Desk)
 * - Complete English SaaS Theme matching Kotez Dashboard
 * - Mobile View Bottom Navigation Bar
 * - Active Orders Queue excluding cancelled orders
 * - Store Name & Order Amount cards with Click-to-Expand Products
 * - Route Batch Invoicing with Page-by-Page breaks for all orders in route
 * - Salesman tracking & Individual Performance Dashboards
 * - Real-time Today's Sales Live Tracker & Back-end sync
 * - GST and Non-GST Billing Support
 */

window.renderBillingView = function() {
  const container = document.getElementById("mainContent");
  const state = window.appState;
  const user = state.currentUser;

  // View tabs: 'queue', 'route_batch', 'salesmen', 'today_live'
  let activeTab = window.billingActiveTab || "queue";
  let filterStatus = window.billingFilterStatus || "ALL"; // 'ALL', 'PENDING', 'BILLED', 'SHORTAGE'
  let selectedRouteId = window.billingSelectedRouteId || (state.routes.length > 0 ? state.routes[0].id : "ALL");
  let selectedAgentId = window.billingSelectedAgentId || "ALL";
  let selectedOrderId = window.billingSelectedOrderId || null;
  let isMobileSidebarOpen = window.billingMobileSidebarOpen || false;

  // Active non-cancelled orders for queue
  const activeOrders = state.orders.filter(o => o.status !== "CANCELLED");

  if (!selectedOrderId && activeOrders.length > 0) {
    selectedOrderId = activeOrders[0].id;
    window.billingSelectedOrderId = selectedOrderId;
  }

  // Filtered orders for queue view
  const filteredOrders = activeOrders.filter(ord => {
    if (selectedRouteId !== "ALL" && ord.routeId !== selectedRouteId) return false;
    if (selectedAgentId !== "ALL" && ord.agentId !== selectedAgentId) return false;
    if (filterStatus === "PENDING") return ord.status === "PENDING";
    if (filterStatus === "BILLED") return ord.status === "BILLED";
    if (filterStatus === "SHORTAGE") return ord.hasShortageItems;
    return true;
  });

  const selectedOrder = state.orders.find(o => o.id === selectedOrderId);

  // Overall KPIs
  const pendingCount = activeOrders.filter(o => o.status === "PENDING").length;
  const shortageCount = activeOrders.filter(o => o.hasShortageItems).length;
  const billedCount = activeOrders.filter(o => o.status === "BILLED").length;
  const totalBilledRevenue = activeOrders.filter(o => o.status === "BILLED").reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  // Today sales summary
  const todaySummary = state.getTodaySalesSummary();

  container.innerHTML = `
    <div class="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row antialiased">
      
      <!-- Mobile Sidebar Backdrop -->
      <div id="billingSidebarBackdrop" onclick="window.toggleBillingSidebar(false)"
        class="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm transition-opacity md:hidden ${isMobileSidebarOpen ? 'block' : 'hidden'}"></div>

      <!-- ================= LEFT SIDEBAR NAVIGATION ================= -->
      <aside id="billingSidebar"
        class="fixed md:sticky top-0 left-0 z-50 h-screen w-72 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800/80 transition-transform duration-300 ease-in-out shrink-0 ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}">
        
        <!-- App Logo & Branding -->
        <div class="px-6 py-5 border-b border-slate-800/80 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-purple-500/25">
              <i data-lucide="printer" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="text-sm font-black text-white tracking-tight">Route Sales CRM</div>
              <p class="text-[11px] text-purple-300 font-medium">Billing & Accounts Desk</p>
            </div>
          </div>
          <button onclick="window.toggleBillingSidebar(false)" class="md:hidden text-slate-400 hover:text-white p-1">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Current User Profile Card in Sidebar -->
        <div class="p-4 mx-3 my-3 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center font-black text-sm shrink-0">
            ${user && user.fullName ? user.fullName.charAt(0).toUpperCase() : "B"}
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-white truncate">${user ? user.fullName : "Billing Desk"}</div>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span class="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Billing Officer</span>
            </div>
          </div>
        </div>

        <!-- Sidebar Navigation Menu -->
        <div class="px-3 py-2 flex-1 overflow-y-auto space-y-6">
          <div>
            <div class="px-3 mb-2 text-[10px] font-black tracking-wider text-slate-400 uppercase">Billing Desk Workflow</div>
            <nav class="space-y-1">
              <button onclick="window.switchBillingTab('queue')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'queue' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="layers" class="w-4 h-4"></i>
                  <span>Active Orders Queue</span>
                </div>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-black ${activeTab === 'queue' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}">
                  ${activeOrders.length}
                </span>
              </button>

              <button onclick="window.switchBillingTab('route_batch')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'route_batch' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="printer" class="w-4 h-4"></i>
                  <span>Route Batch Printing</span>
                </div>
                <span class="px-1.5 py-0.5 rounded text-[9px] font-black bg-purple-500/30 text-purple-200">
                  Batch
                </span>
              </button>

              <button onclick="window.switchBillingTab('salesmen')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'salesmen' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="users" class="w-4 h-4"></i>
                  <span>Salesman Dashboards</span>
                </div>
              </button>

              <button onclick="window.switchBillingTab('today_live')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'today_live' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="activity" class="w-4 h-4"></i>
                  <span>Today's Live Sales</span>
                </div>
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </button>
            </nav>
          </div>
        </div>

        <!-- Sidebar Bottom Footer -->
        <div class="p-3 border-t border-slate-800/80 space-y-1.5">
          <button onclick="window.openFirebaseModal()"
            class="w-full px-3.5 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800/80 flex items-center gap-2.5 transition-all">
            <i data-lucide="cloud" class="w-4 h-4 text-amber-500"></i>
            <span>Firebase Cloud Sync</span>
          </button>

          <button onclick="window.appState.logout(); window.router.navigate();" 
            class="w-full px-3.5 py-2 rounded-xl text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-500/10 flex items-center gap-2.5 transition-all">
            <i data-lucide="log-out" class="w-4 h-4"></i>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <!-- ================= MAIN FULL-SPACE CONTENT AREA ================= -->
      <div class="flex-1 min-w-0 flex flex-col min-h-screen">
        
        <!-- Top App Bar Spanning Full Width -->
        <header class="bg-white border-b border-slate-200/80 sticky top-0 z-30 shadow-xs">
          <div class="w-full px-6 py-3.5 flex justify-between items-center gap-4">
            
            <div class="flex items-center gap-3">
              <button onclick="window.toggleBillingSidebar(true)" 
                class="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
                <i data-lucide="menu" class="w-5 h-5"></i>
              </button>

              <div class="flex items-center gap-2 text-xs text-slate-500">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 font-semibold border border-purple-200/60">
                  <span class="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>
                  <span>POS Terminal Active</span>
                </span>
                <span class="text-slate-300 hidden sm:inline">•</span>
                <span class="font-medium hidden sm:inline">${new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>

            <!-- Quick Action Info: Today Sales Live Indicator -->
            <div class="flex items-center gap-4">
              <div class="text-right hidden sm:block">
                <span class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Today's Total Sales</span>
                <div class="text-xs font-black text-slate-900 font-mono">₹${todaySummary.totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
              </div>

              <div class="text-right hidden sm:block border-l border-slate-200 pl-4">
                <span class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Billed Revenue</span>
                <div class="text-xs font-black text-emerald-600 font-mono">₹${totalBilledRevenue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
              </div>
            </div>

          </div>
        </header>

        <!-- Main Full Width Content Canvas -->
        <main class="w-full px-6 sm:px-8 py-6 pb-24 md:pb-6 flex-1 min-w-0 space-y-6" id="billingMainContentArea">
          <!-- Rendered dynamically -->
        </main>

      </div>

      <!-- ================= MOBILE BOTTOM NAVIGATION ================= -->
      <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-3 py-2 flex justify-around items-center text-slate-400 shadow-2xl">
        <button onclick="window.switchBillingTab('queue')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'queue' ? 'text-purple-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="layers" class="w-4 h-4"></i>
          <span class="text-[10px]">Queue</span>
        </button>

        <button onclick="window.switchBillingTab('route_batch')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'route_batch' ? 'text-purple-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span class="text-[10px]">Batch Print</span>
        </button>

        <button onclick="window.switchBillingTab('salesmen')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'salesmen' ? 'text-purple-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="users" class="w-4 h-4"></i>
          <span class="text-[10px]">Salesmen</span>
        </button>

        <button onclick="window.switchBillingTab('today_live')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'today_live' ? 'text-purple-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="activity" class="w-4 h-4"></i>
          <span class="text-[10px]">Today Live</span>
        </button>
      </nav>

    </div>
  `;

  window.toggleBillingSidebar = function(open) {
    window.billingMobileSidebarOpen = open;
    const sidebar = document.getElementById("billingSidebar");
    const backdrop = document.getElementById("billingSidebarBackdrop");
    if (!sidebar || !backdrop) return;
    if (open) {
      sidebar.classList.remove("-translate-x-full");
      backdrop.classList.remove("hidden");
    } else {
      sidebar.classList.add("-translate-x-full");
      backdrop.classList.add("hidden");
    }
  };

  window.switchBillingTab = function(tab) {
    window.billingActiveTab = tab;
    activeTab = tab;
    window.toggleBillingSidebar(false);
    window.renderBillingView();
  };

  window.setBillingFilter = function(status) {
    window.billingFilterStatus = status;
    window.renderBillingView();
  };

  window.setBillingRouteFilter = function(rId) {
    window.billingSelectedRouteId = rId;
    window.renderBillingView();
  };

  window.setBillingAgentFilter = function(aId) {
    window.billingSelectedAgentId = aId;
    window.renderBillingView();
  };

  window.selectBillingOrder = function(orderId) {
    window.billingSelectedOrderId = orderId;
    window.renderBillingView();
  };

  function renderActiveScreen() {
    const mainArea = document.getElementById("billingMainContentArea");
    if (!mainArea) return;

    if (activeTab === "queue") {
      renderOrdersQueue(mainArea);
    } else if (activeTab === "route_batch") {
      renderRouteBatchPrinting(mainArea);
    } else if (activeTab === "salesmen") {
      renderSalesmanDashboards(mainArea);
    } else if (activeTab === "today_live") {
      renderTodayLiveSales(mainArea);
    }

    if (window.lucide) lucide.createIcons();
  }

  // ==========================================
  // 1. ORDERS QUEUE & INVOICING DESK
  // ==========================================
  function renderOrdersQueue(area) {
    area.innerHTML = `
      <div class="space-y-6">
        
        <!-- Breadcrumb & Top Page Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="flex items-center gap-1">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Billing Desk</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Active Invoicing Queue</h2>
            <p class="text-xs text-slate-500 mt-0.5">Real-time incoming orders, click-to-expand details, and dual printing</p>
          </div>
        </div>

        <!-- Top KPI Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Queue Total</div>
            <div class="text-2xl font-black text-slate-900 font-mono">${activeOrders.length}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Active orders</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">Pending Approval</div>
            <div class="text-2xl font-black text-amber-600 font-mono">${pendingCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Awaiting billing</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Shortage Alerts</div>
            <div class="text-2xl font-black text-red-600 font-mono">${shortageCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Stock depleted</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">Settled & Billed</div>
            <div class="text-2xl font-black text-emerald-600 font-mono">${billedCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Ready for dispatch</div>
          </div>
        </div>

        <!-- Filters Toolbar: Status, Route, Salesman -->
        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
          
          <div class="flex flex-wrap gap-1.5">
            <button onclick="window.setBillingFilter('ALL')" 
              class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterStatus === 'ALL' ? 'bg-purple-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              All (${activeOrders.length})
            </button>
            <button onclick="window.setBillingFilter('PENDING')" 
              class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterStatus === 'PENDING' ? 'bg-amber-500 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              Pending (${pendingCount})
            </button>
            <button onclick="window.setBillingFilter('SHORTAGE')" 
              class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterStatus === 'SHORTAGE' ? 'bg-red-600 text-white shadow-xs' : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'}">
              ⚠️ Shortage (${shortageCount})
            </button>
            <button onclick="window.setBillingFilter('BILLED')" 
              class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterStatus === 'BILLED' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              Billed (${billedCount})
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <!-- Route Filter -->
            <div class="flex items-center gap-1.5 text-xs">
              <span class="font-bold text-slate-500">Route:</span>
              <select onchange="window.setBillingRouteFilter(this.value)" class="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl px-2.5 py-1.5 outline-none">
                <option value="ALL" ${selectedRouteId === 'ALL' ? 'selected' : ''}>All Routes (10)</option>
                ${state.routes.map(r => `
                  <option value="${r.id}" ${selectedRouteId === r.id ? 'selected' : ''}>${r.name}</option>
                `).join('')}
              </select>
            </div>

            <!-- Salesman Filter -->
            <div class="flex items-center gap-1.5 text-xs">
              <span class="font-bold text-slate-500">Agent:</span>
              <select onchange="window.setBillingAgentFilter(this.value)" class="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl px-2.5 py-1.5 outline-none">
                <option value="ALL" ${selectedAgentId === 'ALL' ? 'selected' : ''}>All Agents</option>
                ${state.users.filter(u => u.role === 'FIELD_AGENT').map(a => `
                  <option value="${a.id}" ${selectedAgentId === a.id ? 'selected' : ''}>${a.fullName}</option>
                `).join('')}
              </select>
            </div>
          </div>

        </div>

        <!-- Two Column Workspace: Orders Cards & Detailed Preview -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Left Column: Orders Cards Feed (5 Cols) -->
          <div class="lg:col-span-5 space-y-3 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
            ${filteredOrders.length > 0 ? filteredOrders.map(ord => {
              const isSelected = selectedOrder && selectedOrder.id === ord.id;
              const isBilled = ord.status === "BILLED";

              return `
                <div class="bg-white p-4 rounded-2xl border ${isSelected ? 'border-purple-600 ring-2 ring-purple-500/20 shadow-md' : 'border-slate-200/80'} shadow-xs hover:border-purple-300 transition-all">
                  
                  <div onclick="window.selectBillingOrder('${ord.id}')" class="cursor-pointer">
                    <div class="flex justify-between items-start">
                      <div>
                        <div class="flex items-center gap-2">
                          <span class="font-mono text-xs font-bold text-purple-700">${ord.invoiceNumber}</span>
                          ${ord.hasShortageItems ? `
                            <span class="px-2 py-0.5 rounded-md bg-red-100 text-red-700 text-[10px] font-black border border-red-200 animate-pulse">
                              SHORTAGE
                            </span>
                          ` : ''}
                          ${ord.isGst ? `
                            <span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700">GST</span>
                          ` : ''}
                        </div>
                        <h4 class="font-bold text-slate-900 text-sm mt-1">${ord.shopName}</h4>
                        <div class="text-[11px] text-slate-500 mt-0.5">
                          <span>Route: <b>${ord.routeName || 'Assigned Route'}</b></span>
                        </div>
                        <div class="text-[11px] text-slate-500">
                          <span>Booked by: <b>${ord.agentName}</b></span>
                        </div>
                      </div>

                      <div class="text-right">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${isBilled ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">
                          ${isBilled ? 'Billed' : 'Pending'}
                        </span>
                        <div class="font-black text-slate-900 text-base mt-1 font-mono">₹${ord.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
                      </div>
                    </div>

                    <div class="mt-2.5 pt-2 border-t border-slate-100 flex justify-between items-center text-[11px] text-slate-400">
                      <span>${new Date(ord.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
                      <span>${ord.items.length} Products Added</span>
                    </div>
                  </div>

                  <!-- Click to Expand Products Accordion -->
                  <div class="mt-2 pt-2 border-t border-slate-100">
                    <button type="button" onclick="const el = document.getElementById('billing-items-${ord.id}'); el.classList.toggle('hidden');"
                      class="w-full text-left py-1 text-[11px] font-bold text-purple-600 hover:text-purple-800 flex items-center justify-between">
                      <span>View ${ord.items.length} Product Items</span>
                      <i data-lucide="chevron-down" class="w-3.5 h-3.5"></i>
                    </button>
                    <div id="billing-items-${ord.id}" class="hidden mt-1.5 p-2 bg-slate-50 rounded-xl space-y-1 text-xs">
                      ${ord.items.map(it => `
                        <div class="flex justify-between items-center py-0.5 border-b border-slate-200/40 last:border-0">
                          <div>
                            <span class="font-medium text-slate-800">${it.productName}</span>
                            <span class="text-slate-400 ml-1">× ${it.quantity}</span>
                            ${it.isShortage ? '<span class="ml-1 text-[10px] text-red-600 font-bold">[Shortage]</span>' : ''}
                          </div>
                          <span class="font-mono font-bold text-slate-900">₹${it.subtotal.toLocaleString('en-IN')}</span>
                        </div>
                      `).join('')}
                    </div>
                  </div>

                </div>
              `;
            }).join('') : `
              <div class="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs">
                No active orders found matching the filter criteria.
              </div>
            `}
          </div>

          <!-- Right Column: Selected Order Details & Print Controls (7 Cols) -->
          <div class="lg:col-span-7">
            ${selectedOrder ? `
              <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-6">
                
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-mono font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200">
                        ${selectedOrder.invoiceNumber}
                      </span>
                      <span class="text-xs font-bold px-2.5 py-1 rounded-full ${selectedOrder.status === 'BILLED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">
                        ${selectedOrder.status === 'BILLED' ? 'Invoicing Complete' : 'New Order (Pending)'}
                      </span>
                      ${selectedOrder.isGst ? `
                        <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800">
                          GST ${selectedOrder.gstRate || 18}% (${selectedOrder.gstNumber || 'Registered'})
                        </span>
                      ` : `
                        <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          Non-GST Bill
                        </span>
                      `}
                    </div>
                    <h3 class="text-xl font-black text-slate-900 mt-2">${selectedOrder.shopName}</h3>
                    <p class="text-xs text-slate-500 mt-0.5">Route: <b>${selectedOrder.routeName || 'Assigned Route'}</b> • Address: ${selectedOrder.shopAddress || 'Local Market'}</p>
                    <p class="text-xs text-slate-500 mt-0.5">Booked by Sales Agent: <b>${selectedOrder.agentName}</b> (ID: ${selectedOrder.agentId})</p>
                  </div>

                  <!-- Print Buttons -->
                  <div class="flex flex-wrap gap-2 w-full sm:w-auto">
                    <button onclick="window.printThermalReceipt()"
                      class="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-purple-500/20 transition-all">
                      <i data-lucide="receipt" class="w-4 h-4"></i>
                      <span>Thermal Print (58/80mm)</span>
                    </button>

                    <button onclick="window.printA4Invoice()"
                      class="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all">
                      <i data-lucide="printer" class="w-4 h-4"></i>
                      <span>A4 Invoice</span>
                    </button>
                  </div>
                </div>

                ${selectedOrder.hasShortageItems ? `
                  <div class="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
                    <i data-lucide="alert-triangle" class="w-5 h-5 text-red-600 shrink-0 mt-0.5"></i>
                    <div>
                      <h4 class="text-xs font-bold text-red-900">Warehouse Stock Shortage Detected</h4>
                      <p class="text-[11px] text-red-700 mt-0.5">
                        This order includes items where store demand exceeded current warehouse stock. These items are flagged below as pre-order demand.
                      </p>
                    </div>
                  </div>
                ` : ''}

                <!-- Items Breakdown Table -->
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-xs">
                    <thead>
                      <tr class="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                        <th class="pb-2">Product</th>
                        <th class="pb-2 text-center">Quantity</th>
                        <th class="pb-2 text-right">Unit Price</th>
                        <th class="pb-2 text-right">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${selectedOrder.items.map(it => `
                        <tr class="hover:bg-slate-50/50">
                          <td class="py-2.5">
                            <span class="font-bold text-slate-900">${it.productName}</span>
                            ${it.isShortage ? '<span class="ml-1.5 px-1.5 py-0.5 rounded bg-red-100 text-red-700 text-[10px] font-bold">SHORTAGE PRE-ORDER</span>' : ''}
                          </td>
                          <td class="py-2.5 text-center font-bold text-slate-700">${it.quantity}</td>
                          <td class="py-2.5 text-right font-mono text-slate-600">₹${it.unitPrice.toFixed(2)}</td>
                          <td class="py-2.5 text-right font-mono font-bold text-slate-900">₹${it.subtotal.toFixed(2)}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                    <tfoot class="border-t-2 border-slate-200">
                      ${selectedOrder.isGst ? `
                        <tr>
                          <td colspan="3" class="pt-2 text-right text-slate-500 font-medium text-xs">Subtotal:</td>
                          <td class="pt-2 text-right font-mono font-bold text-slate-700 text-xs">₹${(selectedOrder.subtotalAmount || (selectedOrder.totalAmount - (selectedOrder.gstAmount||0))).toFixed(2)}</td>
                        </tr>
                        <tr>
                          <td colspan="3" class="py-1 text-right text-slate-500 font-medium text-xs">GST (${selectedOrder.gstRate || 18}%):</td>
                          <td class="py-1 text-right font-mono font-bold text-blue-700 text-xs">₹${(selectedOrder.gstAmount || 0).toFixed(2)}</td>
                        </tr>
                      ` : ''}
                      <tr>
                        <td colspan="3" class="pt-2 text-right font-black text-slate-900 text-sm">Grand Total:</td>
                        <td class="pt-2 text-right font-mono font-black text-purple-700 text-base">₹${selectedOrder.totalAmount.toFixed(2)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <!-- Footer Actions: Mark Billed / Edit / Cancel -->
                <div class="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-slate-200">
                  <div class="flex items-center gap-2">
                    ${selectedOrder.status === 'PENDING' ? `
                      <button onclick="window.markCurrentOrderBilled()"
                        class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-emerald-500/20 transition-all">
                        <i data-lucide="check-circle" class="w-4 h-4"></i>
                        <span>Mark as Billed & Ready</span>
                      </button>
                    ` : `
                      <span class="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                        <i data-lucide="check" class="w-4 h-4"></i>
                        <span>Billed by: ${selectedOrder.billedBy || 'Billing Officer'}</span>
                      </span>
                    `}
                  </div>

                  <div class="flex items-center gap-2">
                    <button onclick="window.openEditOrderModal('${selectedOrder.id}')"
                      class="px-3.5 py-2 rounded-xl border border-blue-200 text-blue-700 hover:bg-blue-50 text-xs font-bold flex items-center gap-1.5 transition-all">
                      <i data-lucide="edit-3" class="w-4 h-4"></i>
                      <span>Edit Quantities</span>
                    </button>

                    <button onclick="window.cancelBillingOrder('${selectedOrder.id}')"
                      class="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold flex items-center gap-1.5 transition-all">
                      <i data-lucide="trash-2" class="w-4 h-4"></i>
                      <span>Cancel Order</span>
                    </button>
                  </div>
                </div>

              </div>
            ` : `
              <div class="bg-white rounded-2xl border border-slate-200/80 p-12 text-center text-slate-400">
                <i data-lucide="receipt" class="w-12 h-12 mx-auto mb-3 text-slate-300"></i>
                <h4 class="font-bold text-slate-700">No Active Order Selected</h4>
                <p class="text-xs text-slate-500 mt-1">Select an order from the active queue to review details and print invoices.</p>
              </div>
            `}
          </div>

        </div>

      </div>
    `;
  }

  // ==========================================
  // 2. ROUTE BATCH PRINTING (Page-by-Page)
  // ==========================================
  function renderRouteBatchPrinting(area) {
    const routeObj = state.routes.find(r => r.id === selectedRouteId) || state.routes[0];
    const routeOrders = activeOrders.filter(o => o.routeId === (routeObj ? routeObj.id : ""));
    const routeTotalSales = routeOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    area.innerHTML = `
      <div class="space-y-6">
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="flex items-center gap-1">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Route Batch Printing</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Full Route Invoices Batch Print</h2>
            <p class="text-xs text-slate-500 mt-0.5">Select a route to view total route orders and print all invoices page-by-page</p>
          </div>

          <!-- Select Route Dropdown -->
          <div class="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-500 px-2 flex items-center gap-1">
              <i data-lucide="map-pin" class="w-4 h-4 text-purple-600"></i>
              <span>Select Route:</span>
            </span>
            <select onchange="window.setBillingRouteFilter(this.value)"
              class="bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold rounded-xl px-3 py-2 outline-none">
              ${state.routes.map(r => `
                <option value="${r.id}" ${routeObj && routeObj.id === r.id ? 'selected' : ''}>${r.name}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <!-- Route Summary KPI Header -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="bg-gradient-to-r from-purple-800 to-indigo-900 rounded-2xl p-5 text-white shadow-lg shadow-purple-900/20 flex flex-col justify-between">
            <span class="text-xs font-bold text-purple-200 uppercase tracking-wider">Route Total Invoiced Amount</span>
            <div class="text-3xl font-black mt-2 font-mono">₹${routeTotalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-purple-100 mt-1">${routeOrders.length} Invoices in ${routeObj ? routeObj.name : 'Route'}</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Route Outlets</span>
            <div class="text-3xl font-black text-slate-900 font-mono mt-2">${state.shops.filter(s => s.routeId === (routeObj ? routeObj.id : '')).length} Shops</div>
            <div class="text-xs text-slate-500 mt-1">${routeObj ? routeObj.area : ''}</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Batch Print Trigger</span>
            <button onclick="window.printRouteBatch('${routeObj ? routeObj.id : ''}')"
              class="mt-2 w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-purple-600/25 transition-all">
              <i data-lucide="printer" class="w-4 h-4"></i>
              <span>Print All ${routeOrders.length} Invoices (Page-by-Page)</span>
            </button>
            <div class="text-[11px] text-slate-400 text-center mt-1">Inserts automatic page break per bill</div>
          </div>
        </div>

        <!-- Orders Table in Route -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
              <i data-lucide="file-text" class="w-4 h-4 text-purple-600"></i>
              <span>Orders Included in Route Batch</span>
            </h4>
            <span class="text-xs font-bold text-slate-600 font-mono">Total: ₹${routeTotalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="bg-slate-50/80 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                  <th class="py-3 px-6">Invoice #</th>
                  <th class="py-3 px-6">Store Name</th>
                  <th class="py-3 px-6">Sales Agent</th>
                  <th class="py-3 px-6">Items</th>
                  <th class="py-3 px-6">Tax Status</th>
                  <th class="py-3 px-6 text-right">Amount</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${routeOrders.length > 0 ? routeOrders.map(ord => `
                  <tr class="hover:bg-slate-50/60 transition-colors">
                    <td class="py-3.5 px-6 font-mono font-bold text-purple-700">${ord.invoiceNumber}</td>
                    <td class="py-3.5 px-6 font-bold text-slate-900">${ord.shopName}</td>
                    <td class="py-3.5 px-6 text-slate-600 font-medium">${ord.agentName}</td>
                    <td class="py-3.5 px-6 text-slate-600">${ord.items.length} line items</td>
                    <td class="py-3.5 px-6">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${ord.isGst ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}">
                        ${ord.isGst ? `GST ${ord.gstRate || 18}%` : 'Non-GST'}
                      </span>
                    </td>
                    <td class="py-3.5 px-6 text-right font-mono font-bold text-slate-900">₹${ord.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="6" class="py-10 text-center text-slate-400">No active orders placed on this route yet.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  }

  // ==========================================
  // 3. SALESMAN DASHBOARDS & MONTHLY STATEMENTS
  // ==========================================
  function renderSalesmanDashboards(area) {
    const agents = state.users.filter(u => u.role === "FIELD_AGENT");
    const activeAgent = agents.find(a => a.id === selectedAgentId) || agents[0];
    const agentOrders = activeOrders.filter(o => o.agentId === (activeAgent ? activeAgent.id : ""));
    const agentTotalSales = agentOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const agentShops = new Set(agentOrders.map(o => o.shopId)).size;

    area.innerHTML = `
      <div class="space-y-6">
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="flex items-center gap-1">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Salesman Dashboards</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Sales Staff Performance & Order Tracking</h2>
            <p class="text-xs text-slate-500 mt-0.5">Track every order by user ID and route, including cross-route bookings</p>
          </div>

          <!-- Select Salesman Dropdown -->
          <div class="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-500 px-2 flex items-center gap-1">
              <i data-lucide="user-check" class="w-4 h-4 text-purple-600"></i>
              <span>Select Salesman:</span>
            </span>
            <select onchange="window.setBillingAgentFilter(this.value)"
              class="bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold rounded-xl px-3 py-2 outline-none">
              ${agents.map(a => `
                <option value="${a.id}" ${activeAgent && activeAgent.id === a.id ? 'selected' : ''}>${a.fullName}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <!-- Salesman KPI Header -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div class="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-5 text-white shadow-lg shadow-blue-500/20">
            <span class="text-xs font-bold text-blue-200 uppercase tracking-wider">Total Sales Generated</span>
            <div class="text-2xl font-black mt-2 font-mono">₹${agentTotalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-blue-100 mt-1">${agentOrders.length} Invoices Booked</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Outlets Serviced</span>
            <div class="text-2xl font-black text-slate-900 font-mono mt-2">${agentShops} Shops</div>
            <div class="text-xs text-slate-500 mt-1">Distinct retail touchpoints</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">User Account & Phone</span>
            <div class="text-sm font-bold text-slate-900 mt-2">${activeAgent ? activeAgent.fullName : 'Agent'}</div>
            <div class="text-xs text-slate-500 mt-1">${activeAgent ? (activeAgent.phone || activeAgent.username) : ''}</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Incentive Status</span>
            <div class="text-base font-bold text-emerald-600 mt-2">
              ${agentTotalSales >= 200000 ? 'Elite Achiever (₹15,000)' : agentTotalSales >= 120000 ? 'Star Performer (₹8,000)' : agentTotalSales >= 75000 ? 'Target Achiever (₹4,500)' : agentTotalSales >= 50000 ? 'Rising Performer (₹2,500)' : 'Target in Progress'}
            </div>
            <div class="text-[11px] text-slate-500 mt-1">Calculated via incentive tiers</div>
          </div>
        </div>

        <!-- Orders Table for Selected Salesman -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
              <i data-lucide="list" class="w-4 h-4 text-blue-600"></i>
              <span>Monthly Statement & Booked Orders for ${activeAgent ? activeAgent.fullName : 'Agent'}</span>
            </h4>
            <span class="text-xs font-bold text-slate-600">${agentOrders.length} Total Orders</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="bg-slate-50/80 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                  <th class="py-3 px-6">Invoice #</th>
                  <th class="py-3 px-6">Date</th>
                  <th class="py-3 px-6">Store Name</th>
                  <th class="py-3 px-6">Route</th>
                  <th class="py-3 px-6">Items</th>
                  <th class="py-3 px-6">Tax</th>
                  <th class="py-3 px-6 text-right">Amount</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${agentOrders.length > 0 ? agentOrders.map(ord => `
                  <tr class="hover:bg-slate-50/60 transition-colors">
                    <td class="py-3.5 px-6 font-mono font-bold text-purple-700">${ord.invoiceNumber}</td>
                    <td class="py-3.5 px-6 text-slate-500 font-mono">${new Date(ord.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                    <td class="py-3.5 px-6 font-bold text-slate-900">${ord.shopName}</td>
                    <td class="py-3.5 px-6 text-slate-600">${ord.routeName || 'Assigned Route'}</td>
                    <td class="py-3.5 px-6 text-slate-600">${ord.items.length} Products</td>
                    <td class="py-3.5 px-6">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${ord.isGst ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}">
                        ${ord.isGst ? `GST ${ord.gstRate || 18}%` : 'Non-GST'}
                      </span>
                    </td>
                    <td class="py-3.5 px-6 text-right font-mono font-bold text-slate-900">₹${ord.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="7" class="py-10 text-center text-slate-400">No orders recorded for this sales representative yet.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  }

  // ==========================================
  // 4. TODAY'S LIVE SALES TRACKER
  // ==========================================
  function renderTodayLiveSales(area) {
    area.innerHTML = `
      <div class="space-y-6">
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="flex items-center gap-1">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Live Today Sales</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Today's Real-Time Sales Feed</h2>
            <p class="text-xs text-slate-500 mt-0.5">Live monitoring of today's incoming orders, route totals, and salesman performance</p>
          </div>

          <div class="flex items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Live Synced</span>
            </span>
          </div>
        </div>

        <!-- Today KPI Summary -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="bg-gradient-to-r from-emerald-700 to-teal-800 rounded-2xl p-5 text-white shadow-lg shadow-emerald-600/20">
            <span class="text-xs font-bold text-emerald-200 uppercase tracking-wider">Today's Total Sales</span>
            <div class="text-2xl font-black mt-2 font-mono">₹${todaySummary.totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-emerald-100 mt-1">${todaySummary.ordersCount} Total Orders</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-emerald-600 uppercase tracking-wider">Billed & Settled</span>
            <div class="text-2xl font-black text-emerald-600 font-mono mt-2">₹${todaySummary.billedSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-slate-500 mt-1">${todaySummary.billedCount} Invoices Printed</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-amber-600 uppercase tracking-wider">Pending Invoicing</span>
            <div class="text-2xl font-black text-amber-600 font-mono mt-2">₹${todaySummary.pendingSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-slate-500 mt-1">${todaySummary.pendingCount} Orders Awaiting</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-purple-600 uppercase tracking-wider">Active Routes Today</span>
            <div class="text-2xl font-black text-purple-700 font-mono mt-2">${todaySummary.routeBreakdown.length} Routes</div>
            <div class="text-xs text-slate-500 mt-1">${todaySummary.agentBreakdown.length} Field Agents Active</div>
          </div>
        </div>

        <!-- Two Column: Route Breakdown & Agent Breakdown -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- Route Breakdown -->
          <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
                <i data-lucide="map-pin" class="w-4 h-4 text-purple-600"></i>
                <span>Today's Sales by Route</span>
              </h4>
            </div>
            <div class="divide-y divide-slate-100">
              ${todaySummary.routeBreakdown.length > 0 ? todaySummary.routeBreakdown.map(r => `
                <div class="px-6 py-3.5 flex justify-between items-center hover:bg-slate-50/60 transition-colors text-xs">
                  <div>
                    <div class="font-bold text-slate-900">${r.routeName}</div>
                    <div class="text-[11px] text-slate-400 mt-0.5">${r.ordersCount} orders placed</div>
                  </div>
                  <div class="text-right">
                    <div class="font-black text-slate-900 font-mono text-sm">₹${r.totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
                  </div>
                </div>
              `).join('') : `
                <div class="py-8 text-center text-slate-400 text-xs">No route sales logged yet today.</div>
              `}
            </div>
          </div>

          <!-- Agent Breakdown -->
          <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
                <i data-lucide="users" class="w-4 h-4 text-blue-600"></i>
                <span>Today's Sales by Field Agent</span>
              </h4>
            </div>
            <div class="divide-y divide-slate-100">
              ${todaySummary.agentBreakdown.length > 0 ? todaySummary.agentBreakdown.map(a => `
                <div class="px-6 py-3.5 flex justify-between items-center hover:bg-slate-50/60 transition-colors text-xs">
                  <div>
                    <div class="font-bold text-slate-900">${a.agentName}</div>
                    <div class="text-[11px] text-slate-400 mt-0.5">${a.ordersCount} orders placed</div>
                  </div>
                  <div class="text-right">
                    <div class="font-black text-slate-900 font-mono text-sm">₹${a.totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
                  </div>
                </div>
              `).join('') : `
                <div class="py-8 text-center text-slate-400 text-xs">No agent sales logged yet today.</div>
              `}
            </div>
          </div>

        </div>

      </div>
    `;
  }

  // ==========================================
  // PRINT HANDLERS & MODAL ACTIONS
  // ==========================================
  window.markCurrentOrderBilled = async function() {
    if (!selectedOrder) return;
    try {
      await state.markOrderBilled(selectedOrder.id);
      window.showToast("Order #" + selectedOrder.invoiceNumber + " marked as BILLED!");
      renderActiveScreen();
    } catch (err) {
      alert("Error marking as billed: " + err.message);
    }
  };

  window.cancelBillingOrder = async function(orderId) {
    const reason = prompt("Enter reason for order cancellation:", "Cancelled by Billing Desk request");
    if (reason) {
      try {
        await state.cancelOrder(orderId, reason);
        window.showToast("Order cancelled and inventory restored!");
        window.billingSelectedOrderId = null;
        window.renderBillingView();
      } catch (err) {
        alert("Cancellation failed: " + err.message);
      }
    }
  };

  // Thermal Receipt Printing
  window.printThermalReceipt = function() {
    if (!selectedOrder) return;
    const printContainer = document.getElementById("thermalPrintSection");

    printContainer.innerHTML = `
      <div style="text-align: center; margin-bottom: 5px;">
        <div style="font-size: 14px; font-weight: bold;">ROUTE SALES ENTERPRISE</div>
        <div style="font-size: 9px;">Distribution & Supply Hub</div>
        <div style="font-size: 9px;">Route: ${selectedOrder.routeName || 'General'}</div>
        <div style="font-size: 9px;">Agent: ${selectedOrder.agentName}</div>
        ${selectedOrder.isGst ? `<div style="font-size: 9px; font-weight: bold;">GSTIN: ${selectedOrder.gstNumber || '32AABCS1429B1Z'}</div>` : ''}
      </div>

      <div style="border-top: 1px dashed #000; padding-top: 4px; margin-top: 4px; font-size: 10px;">
        <div><b>Inv:</b> ${selectedOrder.invoiceNumber}</div>
        <div><b>Date:</b> ${new Date(selectedOrder.createdAt).toLocaleString()}</div>
        <div><b>Store:</b> ${selectedOrder.shopName}</div>
        <div><b>Address:</b> ${selectedOrder.shopAddress || ''}</div>
      </div>

      ${selectedOrder.hasShortageItems ? `
        <div style="border: 1px solid #000; padding: 2px; text-align: center; font-weight: bold; font-size: 10px; margin: 4px 0;">
          *** SHORTAGE PRE-ORDER ***
        </div>
      ` : ''}

      <table style="width: 100%; border-top: 1px dashed #000; border-bottom: 1px dashed #000; font-size: 10px; margin: 5px 0;">
        <thead>
          <tr style="text-align: left;">
            <th>Item</th>
            <th style="text-align: center;">Qty</th>
            <th style="text-align: right;">Price</th>
            <th style="text-align: right;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${selectedOrder.items.map(it => `
            <tr>
              <td>${it.productName}${it.isShortage ? '*' : ''}</td>
              <td style="text-align: center;">${it.quantity}</td>
              <td style="text-align: right;">${it.unitPrice}</td>
              <td style="text-align: right;">${it.subtotal}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      ${selectedOrder.isGst ? `
        <div style="font-size: 10px; text-align: right; margin: 2px 0;">
          Subtotal: ₹${(selectedOrder.subtotalAmount || (selectedOrder.totalAmount - (selectedOrder.gstAmount||0))).toFixed(2)}<br>
          GST (${selectedOrder.gstRate || 18}%): ₹${(selectedOrder.gstAmount || 0).toFixed(2)}
        </div>
      ` : ''}

      <div style="text-align: right; font-weight: bold; font-size: 12px; margin: 5px 0;">
        Grand Total: ₹${selectedOrder.totalAmount.toFixed(2)}
      </div>

      <div style="text-align: center; font-size: 9px; margin-top: 8px; border-top: 1px dashed #000; padding-top: 5px;">
        Thank you for your business!
      </div>
    `;

    document.body.classList.remove("print-a4", "print-batch");
    window.print();
  };

  // A4 Standard Invoice Print
  window.printA4Invoice = function() {
    if (!selectedOrder) return;
    const printContainer = document.getElementById("a4PrintSection");

    printContainer.innerHTML = `
      <div style="max-width: 800px; margin: 0 auto; padding: 20px; font-family: sans-serif;">
        <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #2563eb; padding-bottom: 15px; margin-bottom: 20px;">
          <div>
            <h1 style="font-size: 24px; font-weight: bold; color: #1e3a8a; margin: 0;">${selectedOrder.isGst ? 'TAX INVOICE' : 'COMMERCIAL INVOICE'}</h1>
            <p style="color: #64748b; font-size: 12px; margin: 4px 0 0 0;">Route Sales Distribution Network • Route: ${selectedOrder.routeName || 'Assigned'}</p>
            ${selectedOrder.isGst ? `<p style="font-size: 11px; font-weight: bold; color: #2563eb; margin: 2px 0 0 0;">GSTIN: ${selectedOrder.gstNumber || '32AABCS1429B1Z'}</p>` : ''}
          </div>
          <div style="text-align: right;">
            <div style="font-size: 18px; font-weight: bold; font-family: monospace;">${selectedOrder.invoiceNumber}</div>
            <div style="font-size: 12px; color: #64748b;">Date: ${new Date(selectedOrder.createdAt).toLocaleDateString()}</div>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; margin-bottom: 25px;">
          <div>
            <div style="font-size: 12px; font-weight: bold; color: #64748b; text-transform: uppercase;">Billed To:</div>
            <div style="font-size: 16px; font-weight: bold; margin-top: 4px;">${selectedOrder.shopName}</div>
            <div style="font-size: 13px; color: #475569;">${selectedOrder.shopAddress || ''}</div>
            <div style="font-size: 13px; color: #475569;">Phone: ${selectedOrder.shopPhone || 'N/A'}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 12px; font-weight: bold; color: #64748b; text-transform: uppercase;">Sales Representative:</div>
            <div style="font-size: 14px; font-weight: bold; margin-top: 4px;">${selectedOrder.agentName} (ID: ${selectedOrder.agentId})</div>
            <div style="font-size: 12px; color: #64748b;">Status: ${selectedOrder.status}</div>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
          <thead>
            <tr style="background: #f1f5f9; border-bottom: 2px solid #cbd5e1; text-align: left;">
              <th style="padding: 10px; font-size: 12px;">Item Description</th>
              <th style="padding: 10px; font-size: 12px; text-align: center;">Quantity</th>
              <th style="padding: 10px; font-size: 12px; text-align: right;">Unit Rate</th>
              <th style="padding: 10px; font-size: 12px; text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${selectedOrder.items.map(it => `
              <tr style="border-bottom: 1px solid #e2e8f0; font-size: 13px;">
                <td style="padding: 10px;">${it.productName} ${it.isShortage ? '<b style="color: red;">[Shortage Order]</b>' : ''}</td>
                <td style="padding: 10px; text-align: center;">${it.quantity}</td>
                <td style="padding: 10px; text-align: right;">₹${it.unitPrice.toFixed(2)}</td>
                <td style="padding: 10px; text-align: right; font-weight: bold;">₹${it.subtotal.toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            ${selectedOrder.isGst ? `
              <tr>
                <td colspan="3" style="padding: 8px 10px; text-align: right; color: #64748b; font-size: 13px;">Subtotal:</td>
                <td style="padding: 8px 10px; text-align: right; font-weight: bold; font-size: 13px;">₹${(selectedOrder.subtotalAmount || (selectedOrder.totalAmount - (selectedOrder.gstAmount||0))).toFixed(2)}</td>
              </tr>
              <tr>
                <td colspan="3" style="padding: 8px 10px; text-align: right; color: #64748b; font-size: 13px;">GST (${selectedOrder.gstRate || 18}%):</td>
                <td style="padding: 8px 10px; text-align: right; font-weight: bold; font-size: 13px; color: #2563eb;">₹${(selectedOrder.gstAmount || 0).toFixed(2)}</td>
              </tr>
            ` : ''}
            <tr style="border-top: 2px solid #1e3a8a; font-size: 16px; font-weight: bold;">
              <td colspan="3" style="padding: 12px; text-align: right;">Grand Total:</td>
              <td style="padding: 12px; text-align: right; color: #1e3a8a;">₹${selectedOrder.totalAmount.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>

        <div style="margin-top: 50px; display: flex; justify-content: space-between; font-size: 12px; color: #64748b;">
          <div>Prepared by: ${user ? user.fullName : 'Billing Desk'}</div>
          <div>Authorized Signature: ___________________</div>
        </div>
      </div>
    `;

    document.body.classList.remove("print-batch");
    document.body.classList.add("print-a4");
    window.print();
  };

  // Route Batch Printing (Page-by-Page)
  window.printRouteBatch = function(routeId) {
    const routeObj = state.routes.find(r => r.id === routeId);
    const routeOrders = activeOrders.filter(o => o.routeId === routeId);

    if (routeOrders.length === 0) {
      alert("No active orders found on this route to print.");
      return;
    }

    const printContainer = document.getElementById("batchPrintSection");
    
    printContainer.innerHTML = routeOrders.map((ord, idx) => `
      <div class="page-break" style="max-width: 800px; margin: 0 auto; padding: 20px; font-family: sans-serif; min-height: 90vh; display: flex; flex-col; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #7c3aed; padding-bottom: 12px; margin-bottom: 16px;">
            <div>
              <h1 style="font-size: 22px; font-weight: bold; color: #5b21b6; margin: 0;">${ord.isGst ? 'TAX INVOICE' : 'COMMERCIAL INVOICE'}</h1>
              <p style="color: #64748b; font-size: 11px; margin: 3px 0 0 0;">Route: ${routeObj ? routeObj.name : ord.routeName} (Bill ${idx + 1} of ${routeOrders.length})</p>
              ${ord.isGst ? `<p style="font-size: 10px; font-weight: bold; color: #7c3aed; margin: 2px 0 0 0;">GSTIN: ${ord.gstNumber || '32AABCS1429B1Z'}</p>` : ''}
            </div>
            <div style="text-align: right;">
              <div style="font-size: 16px; font-weight: bold; font-family: monospace;">${ord.invoiceNumber}</div>
              <div style="font-size: 11px; color: #64748b;">Date: ${new Date(ord.createdAt).toLocaleDateString()}</div>
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
            <div>
              <div style="font-size: 11px; font-weight: bold; color: #64748b; text-transform: uppercase;">Customer Outlet:</div>
              <div style="font-size: 15px; font-weight: bold; margin-top: 2px;">${ord.shopName}</div>
              <div style="font-size: 12px; color: #475569;">${ord.shopAddress || ''} • Tel: ${ord.shopPhone || 'N/A'}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 11px; font-weight: bold; color: #64748b; text-transform: uppercase;">Booked By:</div>
              <div style="font-size: 13px; font-weight: bold; margin-top: 2px;">${ord.agentName}</div>
              <div style="font-size: 11px; color: #64748b;">Agent ID: ${ord.agentId}</div>
            </div>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <thead>
              <tr style="background: #f1f5f9; border-bottom: 2px solid #cbd5e1; text-align: left;">
                <th style="padding: 8px; font-size: 11px;">Item Description</th>
                <th style="padding: 8px; font-size: 11px; text-align: center;">Qty</th>
                <th style="padding: 8px; font-size: 11px; text-align: right;">Rate</th>
                <th style="padding: 8px; font-size: 11px; text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${ord.items.map(it => `
                <tr style="border-bottom: 1px solid #e2e8f0; font-size: 12px;">
                  <td style="padding: 8px;">${it.productName} ${it.isShortage ? '<b style="color: red;">[Shortage]</b>' : ''}</td>
                  <td style="padding: 8px; text-align: center;">${it.quantity}</td>
                  <td style="padding: 8px; text-align: right;">₹${it.unitPrice.toFixed(2)}</td>
                  <td style="padding: 8px; text-align: right; font-weight: bold;">₹${it.subtotal.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              ${ord.isGst ? `
                <tr>
                  <td colspan="3" style="padding: 6px 8px; text-align: right; color: #64748b; font-size: 12px;">Subtotal:</td>
                  <td style="padding: 6px 8px; text-align: right; font-weight: bold; font-size: 12px;">₹${(ord.subtotalAmount || (ord.totalAmount - (ord.gstAmount||0))).toFixed(2)}</td>
                </tr>
                <tr>
                  <td colspan="3" style="padding: 6px 8px; text-align: right; color: #64748b; font-size: 12px;">GST (${ord.gstRate || 18}%):</td>
                  <td style="padding: 6px 8px; text-align: right; font-weight: bold; font-size: 12px; color: #7c3aed;">₹${(ord.gstAmount || 0).toFixed(2)}</td>
                </tr>
              ` : ''}
              <tr style="border-top: 2px solid #5b21b6; font-size: 14px; font-weight: bold;">
                <td colspan="3" style="padding: 10px; text-align: right;">Grand Total:</td>
                <td style="padding: 10px; text-align: right; color: #5b21b6;">₹${ord.totalAmount.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div style="margin-top: 40px; display: flex; justify-content: space-between; font-size: 11px; color: #64748b; border-top: 1px dashed #cbd5e1; padding-top: 10px;">
          <div>Prepared by: ${user ? user.fullName : 'Billing Officer'}</div>
          <div>Authorized Receiver Sign: ___________________</div>
        </div>
      </div>
    `).join('');

    document.body.classList.remove("print-a4");
    document.body.classList.add("print-batch");
    window.print();
  };

  // Initial render
  renderActiveScreen();
};

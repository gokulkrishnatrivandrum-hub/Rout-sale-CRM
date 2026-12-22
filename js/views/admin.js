/**
 * Super Admin View (Master Control Panel)
 * - Sidebar Navigation Layout taking Full Screen Space
 * - Staff Performance & Best Performer Leaderboard
 * - User & Staff Creation (Field Agent, Billing Staff)
 * - Inventory & Live Stock Management (Restock, Alerts)
 * - Stock Inflow & Date-Range/Annual Reports
 * - Route & Store Management
 */

window.renderAdminView = function() {
  const container = document.getElementById("mainContent");
  const state = window.appState;
  const user = state.currentUser;

  let currentTab = window.adminCurrentTab || "dashboard";
  let performancePeriod = window.adminPerfPeriod || "month";
  let isMobileSidebarOpen = window.adminMobileSidebarOpen || false;

  const navBtn = (tabKey, icon, label, badge = "") => `
    <button onclick="window.switchAdminTab('${tabKey}')"
      class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${currentTab === tabKey ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
      <div class="flex items-center gap-2.5 min-w-0">
        <i data-lucide="${icon}" class="w-4 h-4 shrink-0"></i>
        <span class="truncate">${label}</span>
      </div>
      ${badge !== "" ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-black ${currentTab === tabKey ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}">${badge}</span>` : ""}
    </button>
  `;

  container.innerHTML = `
    <div class="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row antialiased">
      
      <!-- Mobile Sidebar Backdrop -->
      <div id="sidebarBackdrop" onclick="window.toggleAdminSidebar(false)"
        class="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm transition-opacity md:hidden ${isMobileSidebarOpen ? 'block' : 'hidden'}"></div>

      <!-- ================= LEFT SIDEBAR NAVIGATION ================= -->
      <aside id="adminSidebar"
        class="fixed md:sticky top-0 left-0 z-50 h-screen w-72 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800/80 transition-transform duration-300 ease-in-out shrink-0 ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}">
        
        <!-- App Logo & Branding -->
        <div class="px-6 py-5 border-b border-slate-800/80 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/25">
              <i data-lucide="shield-check" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="text-sm font-black text-white tracking-tight flex items-center gap-1.5">
                <span>Spanish Trading</span>
              </div>
              <p class="text-[11px] text-slate-400 font-medium">ERP & Route Sales CRM</p>
            </div>
          </div>
          <button onclick="window.toggleAdminSidebar(false)" class="md:hidden text-slate-400 hover:text-white p-1">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Current User Profile Card in Sidebar -->
        <div class="p-3.5 mx-3 my-2.5 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-black text-sm shrink-0">
            ${user && user.fullName ? user.fullName.charAt(0).toUpperCase() : "A"}
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-white truncate">${user ? user.fullName : "Super Admin"}</div>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span class="text-[10px] font-bold text-amber-400 uppercase tracking-wider">${state.activeBranch || "Trivandrum"}</span>
            </div>
          </div>
        </div>

        <!-- Navigation Menu -->
        <div id="adminSidebarNav" class="px-3 py-2 flex-1 overflow-y-auto space-y-5">
          <div>
            <nav class="space-y-1">
              ${navBtn("dashboard", "layout-dashboard", "Dashboard")}
            </nav>
          </div>

          <div>
            <div class="px-3 mb-1.5 text-[10px] font-black tracking-wider text-slate-400 uppercase">Transactions</div>
            <nav class="space-y-1">
              ${navBtn("sales_register", "receipt", "Sales Register", state.orders.filter(o => o.status !== "CANCELLED").length)}
              ${navBtn("sales_bill", "file-plus-2", "Sales Bill")}
              ${navBtn("payment_vouchers", "arrow-up-circle", "Payment Vouchers", (state.vouchers || []).filter(v => v.type === "PAYMENT").length)}
              ${navBtn("receipt_vouchers", "arrow-down-circle", "Receipt Vouchers", (state.vouchers || []).filter(v => v.type === "RECEIPT").length)}
              ${navBtn("purchases_returns", "repeat", "Purchase & Returns")}
            </nav>
          </div>

          <div>
            <div class="px-3 mb-1.5 text-[10px] font-black tracking-wider text-slate-400 uppercase">Inventory & Reports</div>
            <nav class="space-y-1">
              ${navBtn("stock_report", "boxes", "Stock Report", state.products.length)}
              ${navBtn("inventory", "package", "Product Master & Stock")}
              ${navBtn("area_item_report", "bar-chart-3", "Area Wise Item Report")}
              ${navBtn("route_customer_bills", "clipboard-list", "Route Customer Bill Details")}
              ${navBtn("reports", "file-bar-chart", "Inflow & Reports")}
              ${navBtn("analytics", "line-chart", "Sales Intelligence")}
            </nav>
          </div>

          <div>
            <div class="px-3 mb-1.5 text-[10px] font-black tracking-wider text-slate-400 uppercase">Field & Organization</div>
            <nav class="space-y-1">
              ${navBtn("leaderboard", "trophy", "Staff Leaderboard", "★")}
              ${navBtn("users", "users", "Staff Management", state.users.length)}
              ${navBtn("routes", "map-pin", "Routes & Outlets", state.routes.length)}
              ${navBtn("salary", "wallet", "Salary & Incentives")}
            </nav>
          </div>

          <div>
            <div class="px-3 mb-1.5 text-[10px] font-black tracking-wider text-slate-400 uppercase">Settings</div>
            <nav class="space-y-1">
              ${navBtn("my_menu", "settings", "My Menu")}
            </nav>
          </div>
        </div>

        <!-- Sidebar Bottom Footer -->
        <div class="p-3 border-t border-slate-800/80 space-y-1.5">
          <button onclick="window.reloadCRMData()"
            class="w-full px-3.5 py-2 rounded-xl text-xs font-bold text-amber-400 hover:text-white hover:bg-amber-500/20 flex items-center gap-2.5 transition-all">
            <i data-lucide="refresh-cw" class="w-4 h-4 text-amber-400"></i>
            <span>Reset Demo Data (10 Routes)</span>
          </button>

          <button onclick="window.openFirebaseModal()"
            class="w-full px-3.5 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800/80 flex items-center gap-2.5 transition-all">
            <i data-lucide="cloud" class="w-4 h-4 text-amber-500"></i>
            <span>Firebase Cloud Sync</span>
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
        
        <!-- Top App Bar Spanning Full Width -->
        <header class="bg-white border-b border-slate-200/80 sticky top-0 z-30 shadow-xs">
          <div class="w-full px-6 py-3.5 flex justify-between items-center gap-4">
            
            <div class="flex items-center gap-3">
              <button onclick="window.toggleAdminSidebar(true)" 
                class="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
                <i data-lucide="menu" class="w-5 h-5"></i>
              </button>
              
              ${window.ERP ? window.ERP.renderQuickSearchBar(window.switchAdminTab) : ""}
            </div>

            <!-- Top Right Action Controls -->
            <div class="flex items-center gap-2.5">
              <select onchange="window.appState.activeBranch = this.value; window.renderAdminView();"
                class="hidden sm:block px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                ${(window.ERP_MASTERS ? window.ERP_MASTERS.branches : ["Trivandrum"]).map(br => `<option value="${br}" ${(state.activeBranch || "Trivandrum") === br ? "selected" : ""}>${br}</option>`).join("")}
              </select>

              <button onclick="window.switchAdminTab('sales_bill')"
                class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all">
                <i data-lucide="file-plus-2" class="w-4 h-4"></i>
                <span class="hidden sm:inline">Sales Bill</span>
              </button>

              <button onclick="window.openAddProductModal()"
                class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span class="hidden sm:inline">Add Item</span>
              </button>
            </div>

          </div>
        </header>

        <!-- Main Full Width Content Canvas -->
        <main class="w-full px-6 sm:px-8 py-6 pb-24 md:pb-6 flex-1 min-w-0">
          <div id="adminTabContent"></div>
        </main>

      </div>

      <!-- ================= MOBILE BOTTOM NAVIGATION ================= -->
      <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-3 py-2 flex justify-around items-center text-slate-400 shadow-2xl">
        <button onclick="window.switchAdminTab('inventory')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${currentTab === 'inventory' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="package" class="w-4 h-4"></i>
          <span class="text-[10px]">Stock</span>
        </button>

        <button onclick="window.switchAdminTab('analytics')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${currentTab === 'analytics' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="line-chart" class="w-4 h-4"></i>
          <span class="text-[10px]">Analytics</span>
        </button>

        <button onclick="window.switchAdminTab('leaderboard')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${currentTab === 'leaderboard' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="trophy" class="w-4 h-4"></i>
          <span class="text-[10px]">Rank</span>
        </button>

        <button onclick="window.switchAdminTab('salary')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${currentTab === 'salary' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="wallet" class="w-4 h-4"></i>
          <span class="text-[10px]">Salary</span>
        </button>

        <button onclick="window.switchAdminTab('routes')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${currentTab === 'routes' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="map-pin" class="w-4 h-4"></i>
          <span class="text-[10px]">Routes</span>
        </button>
      </nav>

    </div>
  `;

  window.toggleAdminSidebar = function(open) {
    window.adminMobileSidebarOpen = open;
    const sidebar = document.getElementById("adminSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (!sidebar || !backdrop) return;
    if (open) {
      sidebar.classList.remove("-translate-x-full");
      backdrop.classList.remove("hidden");
    } else {
      sidebar.classList.add("-translate-x-full");
      backdrop.classList.add("hidden");
    }
  };

  // Restore sidebar scroll position immediately after DOM re-render
  const _restoredAdminNav = document.getElementById("adminSidebarNav");
  if (_restoredAdminNav && window._adminSidebarScrollTop !== undefined) {
    _restoredAdminNav.scrollTop = window._adminSidebarScrollTop;
  }

  window.switchAdminTab = function(tab, opts = {}) {
    const prevNav = document.getElementById("adminSidebarNav");
    if (prevNav) {
      window._adminSidebarScrollTop = prevNav.scrollTop;
    }
    window.adminCurrentTab = tab;
    if (!opts.fromHistory && window.pushNavState) {
      window.pushNavState("admin", tab);
    }
    window.toggleAdminSidebar(false);
    window.renderAdminView();
    const nextNav = document.getElementById("adminSidebarNav");
    if (nextNav && window._adminSidebarScrollTop !== undefined) {
      nextNav.scrollTop = window._adminSidebarScrollTop;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  function renderTabBody(tab) {
    const tabContainer = document.getElementById("adminTabContent");
    if (!tabContainer) return;

    if (tab === "dashboard" && window.ERP) {
      window.ERP.renderDashboardView(tabContainer, window.switchAdminTab);
    } else if (tab === "sales_register" && window.ERP) {
      window.ERP.renderSalesRegisterView(tabContainer, window.switchAdminTab);
    } else if (tab === "sales_bill" && window.ERP) {
      window.ERP.renderSalesBillView(tabContainer, () => window.switchAdminTab("sales_register"));
    } else if (tab === "payment_vouchers" && window.ERP) {
      window.ERP.renderVouchersView(tabContainer, "PAYMENT");
    } else if (tab === "receipt_vouchers" && window.ERP) {
      window.ERP.renderVouchersView(tabContainer, "RECEIPT");
    } else if (tab === "purchases_returns" && window.ERP) {
      window.ERP.renderPurchasesReturnsView(tabContainer);
    } else if (tab === "stock_report" && window.ERP) {
      window.ERP.renderStockReportView(tabContainer);
    } else if (tab === "area_item_report" && window.ERP) {
      window.ERP.renderAreaWiseItemReportView(tabContainer);
    } else if (tab === "route_customer_bills" && window.ERP) {
      window.ERP.renderRouteCustomerBillDetailsView(tabContainer);
    } else if (tab === "my_menu" && window.ERP) {
      window.ERP.renderMyMenuView(tabContainer);
    } else if (tab === "inventory") {
      renderInventoryTab(tabContainer);
    } else if (tab === "leaderboard") {
      renderLeaderboardTab(tabContainer);
    } else if (tab === "users") {
      renderUsersTab(tabContainer);
    } else if (tab === "reports") {
      renderReportsTab(tabContainer);
    } else if (tab === "routes") {
      renderRoutesTab(tabContainer);
    } else if (tab === "analytics") {
      renderAnalyticsTab(tabContainer);
    } else if (tab === "salary") {
      renderSalaryTab(tabContainer);
    }

    if (window.lucide) lucide.createIcons();
  }

  // ==========================================
  // 1. LEADERBOARD & PERFORMANCE TAB (Kotez Style)
  // ==========================================
    // ==========================================
  // 1. LEADERBOARD & PERFORMANCE TAB (FMCG Route Sales)
  // ==========================================
  function renderLeaderboardTab(container) {
    const perf = state.getStaffPerformance(performancePeriod);
    const top = perf.topPerformer;
    const activeStaffCount = state.users.filter(u => u.isActive && u.role === 'FIELD_AGENT').length;

    container.innerHTML = `
      <div class="space-y-6">
        
        <!-- Breadcrumb & Top Page Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="hover:text-blue-600 cursor-pointer flex items-center gap-1" onclick="window.switchAdminTab('inventory')">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Performance</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Staff Performance & Leaderboard</h2>
            <p class="text-xs text-slate-500 mt-0.5">Real-time revenue metrics, order volumes, discounts given, and sales rankings</p>
          </div>

          <!-- Time Period Selector -->
          <div class="inline-flex rounded-xl bg-white p-1 border border-slate-200/80 shadow-xs text-xs font-bold">
            <button onclick="window.setPerfPeriod('month')" 
              class="px-3.5 py-1.5 rounded-lg transition-all ${performancePeriod === 'month' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
              This Month
            </button>
            <button onclick="window.setPerfPeriod('year')" 
              class="px-3.5 py-1.5 rounded-lg transition-all ${performancePeriod === 'year' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
              This Year
            </button>
            <button onclick="window.setPerfPeriod('all')" 
              class="px-3.5 py-1.5 rounded-lg transition-all ${performancePeriod === 'all' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
              All Time
            </button>
          </div>
        </div>

        <!-- ================= TOP INSIGHTS ROW ================= -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Best Performer Spotlight Card (8 Cols) -->
          <div class="lg:col-span-8 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 rounded-2xl p-6 text-white shadow-lg shadow-amber-500/20 relative overflow-hidden flex flex-col justify-between">
            <div class="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-inner border border-white/30 shrink-0">
                  🏆
                </div>
                <div>
                  <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-[11px] font-black uppercase tracking-wider backdrop-blur-sm mb-1.5">
                    <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                    <span>Top Performing Sales Agent</span>
                  </div>
                  <h3 class="text-2xl font-black cursor-pointer hover:underline" onclick="window.openStaffDetailsModal('${top ? (top.id || top.agentId) : ''}')">${top ? top.name : "Sales Force Active"}</h3>
                  <p class="text-xs text-amber-100 flex items-center gap-2 mt-0.5">
                    <span>ID: ${top ? top.username : "N/A"}</span> • <span>Phone: ${top && top.phone ? top.phone : "N/A"}</span>
                  </p>
                </div>
              </div>

              <!-- Top Stats Badge -->
              ${top ? `
                <div class="grid grid-cols-3 gap-3 w-full sm:w-auto bg-black/20 p-3.5 rounded-xl border border-white/20 text-center">
                  <div>
                    <div class="text-[10px] font-bold text-amber-200 uppercase">Sales</div>
                    <div class="text-lg font-black mt-0.5">₹${top.totalSales.toLocaleString('en-IN')}</div>
                  </div>
                  <div class="border-l border-white/20 pl-3">
                    <div class="text-[10px] font-bold text-amber-200 uppercase">Orders</div>
                    <div class="text-lg font-black mt-0.5">${top.ordersCount}</div>
                  </div>
                  <div class="border-l border-white/20 pl-3">
                    <div class="text-[10px] font-bold text-amber-200 uppercase">New Stores</div>
                    <div class="text-lg font-black mt-0.5">+${top.newShopsCreated}</div>
                  </div>
                </div>
              ` : `
                <span class="text-xs text-amber-100">No qualifying orders in this period</span>
              `}
            </div>

            <div class="pt-4 mt-4 border-t border-white/20 text-xs text-amber-100 flex items-center justify-between">
              <span>Leading performance across FMCG Food & Cleaning distribution</span>
              <button onclick="window.openStaffDetailsModal('${top ? (top.id || top.agentId) : ''}')" class="font-bold underline hover:text-white">View Full Profile & Attendance Calendar →</button>
            </div>
          </div>

          <!-- Total Revenue KPI Card (4 Cols) -->
          <div class="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Field Revenue Summary</span>
                <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                  <i data-lucide="trending-up" class="w-5 h-5"></i>
                </div>
              </div>

              <div class="text-3xl font-black text-slate-900 tracking-tight">
                ₹${(perf.totalRevenue || 0).toLocaleString('en-IN')}
              </div>
              <div class="text-xs text-slate-500 mt-1 font-medium">Generated from ${perf.totalOrders || 0} customer orders</div>
            </div>

            <div class="grid grid-cols-2 gap-3 pt-4 mt-4 border-t border-slate-100 text-xs">
              <div>
                <span class="text-slate-400 font-medium">Active Agents</span>
                <div class="text-base font-black text-slate-800">${activeStaffCount} Agents</div>
              </div>
              <div>
                <span class="text-slate-400 font-medium">Period Orders</span>
                <div class="text-base font-black text-blue-600">${perf.totalOrders || 0} Bills</div>
              </div>
            </div>
          </div>

        </div>

        <!-- ================= SALES AGENTS LEADERBOARD TABLE ================= -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 class="font-bold text-slate-900 text-base flex items-center gap-2">
                <i data-lucide="award" class="w-5 h-5 text-amber-500"></i>
                <span>Sales Staff Rankings & Attendance Details</span>
              </h3>
              <p class="text-xs text-slate-500 mt-0.5">Click any employee name to open their monthly attendance calendar & collections log</p>
            </div>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
              ${perf.agentStats.length} Sales Agents
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50/70 text-slate-500 text-xs font-semibold border-b border-slate-100">
                <tr>
                  <th class="px-6 py-3.5 w-16">Rank</th>
                  <th class="px-6 py-3.5">Employee Name</th>
                  <th class="px-6 py-3.5 text-right">Total Sales</th>
                  <th class="px-6 py-3.5 text-right">Discounts Given</th>
                  <th class="px-6 py-3.5 text-center">Orders</th>
                  <th class="px-6 py-3.5 text-center">Stores Visited</th>
                  <th class="px-6 py-3.5 text-center">New Stores</th>
                  <th class="px-6 py-3.5 text-center">Attendance & Profile</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${perf.agentStats.map((agent, idx) => {
                  let rankBadge = `<span class="font-bold text-slate-400">#${idx + 1}</span>`;
                  if (idx === 0) rankBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg badge-gold text-xs font-black shadow-xs">🥇 1st</span>`;
                  if (idx === 1) rankBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg badge-silver text-xs font-black shadow-xs">🥈 2nd</span>`;
                  if (idx === 2) rankBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg badge-bronze text-xs font-black shadow-xs">🥉 3rd</span>`;

                  const agentOrders = state.orders.filter(o => o.agentId === agent.id && o.status !== 'CANCELLED');
                  const totalDiscount = agentOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);

                  return `
                    <tr class="hover:bg-slate-50/80 transition-colors ${idx === 0 ? 'bg-amber-50/20' : ''}">
                      <td class="px-6 py-4">${rankBadge}</td>
                      <td class="px-6 py-4">
                        <div class="font-bold text-blue-600 hover:text-blue-800 cursor-pointer flex items-center gap-1.5"
                          onclick="window.openStaffDetailsModal('${agent.id || agent.agentId}')">
                          <span>${agent.name}</span>
                          <i data-lucide="external-link" class="w-3 h-3 text-slate-400"></i>
                        </div>
                        <div class="text-xs text-slate-400 font-mono">ID: ${agent.username} • ${agent.phone}</div>
                      </td>
                      <td class="px-6 py-4 text-right font-black text-slate-900 text-base font-mono">
                        ₹${agent.totalSales.toLocaleString('en-IN')}
                      </td>
                      <td class="px-6 py-4 text-right font-mono font-bold ${totalDiscount > 0 ? 'text-amber-600' : 'text-slate-400'} text-xs">
                        ₹${totalDiscount.toLocaleString('en-IN')}
                      </td>
                      <td class="px-6 py-4 text-center font-bold text-slate-700">
                        ${agent.ordersCount}
                      </td>
                      <td class="px-6 py-4 text-center text-slate-600 font-medium">
                        ${agent.shopsVisited}
                      </td>
                      <td class="px-6 py-4 text-center text-emerald-600 font-bold font-mono">
                        +${agent.newShopsCreated}
                      </td>
                      <td class="px-6 py-4 text-center">
                        <button onclick="window.openStaffDetailsModal('${agent.id || agent.agentId}')"
                          class="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200 flex items-center gap-1 mx-auto transition-all">
                          <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
                          <span>Calendar</span>
                        </button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    window.setPerfPeriod = function(p) {
      window.adminPerfPeriod = p;
      performancePeriod = p;
      renderLeaderboardTab(container);
    };
  }

  // ==========================================
  // 2. USERS & STAFF MANAGEMENT TAB
  // ==========================================
  function renderUsersTab(container) {
    const fieldCount = state.users.filter(u => u.role === "FIELD_AGENT").length;
    const billCount = state.users.filter(u => u.role === "BILLING_STAFF").length;
    const selectedUserIds = window.selectedUserIds || new Set();

    container.innerHTML = `
      <div class="space-y-6">
        
        <!-- Breadcrumb & Top Page Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="hover:text-blue-600 cursor-pointer flex items-center gap-1" onclick="window.switchAdminTab('inventory')">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Staff Management</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Staff & Access Control</h2>
            <p class="text-xs text-slate-500 mt-0.5">Manage accounts, view individual attendance & daily collections, edit, and delete staff</p>
          </div>

          <!-- Quick Metrics Pills -->
          <div class="flex items-center gap-3">
            <span class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
              📱 ${fieldCount} Field Reps
            </span>
            <span class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
              🧾 ${billCount} Billing Desk
            </span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Create New User Form (4 Cols) -->
          <div class="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs h-fit">
            <h3 class="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <i data-lucide="user-plus" class="w-5 h-5 text-blue-600"></i>
              <span>Create New Staff Account</span>
            </h3>
            <p class="text-xs text-slate-500 mb-5">Assign login credentials and role permissions</p>

            <form id="createUserForm" class="space-y-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                <input type="text" id="newStaffName" required placeholder="e.g. Arun Kumar"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none">
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Username (Login ID) *</label>
                <input type="text" id="newStaffUsername" required placeholder="e.g. arun_sales"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none">
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Password *</label>
                <input type="password" id="newStaffPassword" required placeholder="••••••••"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none">
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Role / Department *</label>
                <select id="newStaffRole" required
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none bg-white">
                  <option value="FIELD_AGENT">📱 Field Sales Agent (Mobile Order Taking)</option>
                  <option value="BILLING_STAFF">🧾 Billing & Accounts Staff (Invoicing & Printing)</option>
                </select>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                <input type="tel" id="newStaffPhone" placeholder="e.g. +91 98765 43210"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none">
              </div>

              <div id="createUserError" class="hidden text-xs text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200"></div>

              <button type="submit"
                class="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-xl shadow-md shadow-blue-500/20 text-xs flex items-center justify-center gap-2 transition-all">
                <i data-lucide="check" class="w-4 h-4"></i>
                <span>Create Staff Account</span>
              </button>
            </form>
          </div>

          <!-- Users List Table (8 Cols) -->
          <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div class="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/50">
              <div>
                <h3 class="font-bold text-slate-900 text-base">Active Staff Directory</h3>
                <p class="text-xs text-slate-500">Click name for monthly attendance calendar & day collections</p>
              </div>
              <span class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                Total: ${state.users.length} Users
              </span>
            </div>

            <!-- Bulk Action Bar -->
            ${selectedUserIds.size > 0 ? `
              <div class="bg-red-50 px-6 py-2.5 border-b border-red-100 flex items-center justify-between text-xs font-bold text-red-900 transition-all">
                <div class="flex items-center gap-2">
                  <i data-lucide="check-square" class="w-4 h-4 text-red-600"></i>
                  <span>${selectedUserIds.size} staff selected</span>
                </div>
                <div class="flex items-center gap-2">
                  <button onclick="window.bulkDeleteStaff()" class="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1.5">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    <span>Delete Selected Staff</span>
                  </button>
                  <button onclick="window.clearSelectedUsers()" class="px-2 py-1 text-slate-500 hover:text-slate-800 text-xs font-semibold">
                    Clear
                  </button>
                </div>
              </div>
            ` : ''}

            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm">
                <thead class="bg-slate-50/70 text-slate-500 text-xs font-semibold border-b border-slate-100">
                  <tr>
                    <th class="pl-6 pr-3 py-3.5 w-10">
                      <input type="checkbox" onchange="window.toggleSelectAllUsers(this.checked)"
                        class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        ${state.users.filter(u => u.role !== 'SUPER_ADMIN').length > 0 && state.users.filter(u => u.role !== 'SUPER_ADMIN').every(u => selectedUserIds.has(u.id)) ? 'checked' : ''}>
                    </th>
                    <th class="px-4 py-3.5">Employee Name</th>
                    <th class="px-4 py-3.5">User ID</th>
                    <th class="px-4 py-3.5">Role</th>
                    <th class="px-4 py-3.5 text-center">Calendar & Log</th>
                    <th class="px-4 py-3.5 text-center">Status</th>
                    <th class="px-6 py-3.5 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${state.users.map(u => {
                    const isChecked = selectedUserIds.has(u.id);
                    return `
                      <tr class="hover:bg-slate-50/80 transition-colors ${isChecked ? 'bg-red-50/30' : ''}">
                        <td class="pl-6 pr-3 py-4">
                          ${u.role !== 'SUPER_ADMIN' ? `
                            <input type="checkbox" onchange="window.toggleSelectUser('${u.id}')"
                              class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                              ${isChecked ? 'checked' : ''}>
                          ` : ''}
                        </td>
                        <td class="px-4 py-4">
                          <div class="font-bold text-slate-900 cursor-pointer hover:text-blue-600 flex items-center gap-1.5"
                            onclick="window.openStaffDetailsModal('${u.id}')">
                            <span>${u.fullName}</span>
                            <i data-lucide="calendar" class="w-3.5 h-3.5 text-slate-400"></i>
                          </div>
                          <div class="text-[11px] text-slate-400 font-mono">${u.phone || 'No phone'}</div>
                        </td>
                        <td class="px-4 py-4 font-mono text-xs text-slate-700 font-semibold">${u.username}</td>
                        <td class="px-4 py-4">
                          ${u.role === 'SUPER_ADMIN' ? '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">Super Admin</span>' :
                            u.role === 'FIELD_AGENT' ? '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">Field Sales</span>' :
                            '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-800 border border-purple-200">Billing Desk</span>'}
                        </td>
                        <td class="px-4 py-4 text-center">
                          <button onclick="window.openStaffDetailsModal('${u.id}')"
                            class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-bold border border-slate-200 inline-flex items-center gap-1 transition-all">
                            <i data-lucide="calendar-days" class="w-3.5 h-3.5"></i>
                            <span>Attendance</span>
                          </button>
                        </td>
                        <td class="px-4 py-4 text-center">
                          ${u.role === 'SUPER_ADMIN' ? '<span class="text-xs text-slate-400 font-semibold">Master Admin</span>' : `
                            <button onclick="window.toggleStaffStatus('${u.id}')" 
                              class="px-2.5 py-0.5 rounded-full text-xs font-bold border transition-all ${u.isActive ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700'}">
                              ${u.isActive ? 'Active' : 'Disabled'}
                            </button>
                          `}
                        </td>
                        <td class="px-6 py-4 text-center">
                          ${u.role !== 'SUPER_ADMIN' ? `
                            <div class="flex items-center justify-center gap-1.5">
                              <button onclick="window.openEditStaffModal('${u.id}')" title="Edit Staff Details"
                                class="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-all">
                                <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
                              </button>
                              <button onclick="window.deleteStaff('${u.id}')" title="Delete Staff Account"
                                class="p-1.5 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-600 transition-all">
                                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                              </button>
                            </div>
                          ` : `
                            <span class="text-xs text-slate-400 font-mono">—</span>
                          `}
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    `;

    window.toggleSelectUser = function(id) {
      if (!window.selectedUserIds) window.selectedUserIds = new Set();
      if (window.selectedUserIds.has(id)) {
        window.selectedUserIds.delete(id);
      } else {
        window.selectedUserIds.add(id);
      }
      renderUsersTab(container);
    };

    window.toggleSelectAllUsers = function(checked) {
      if (!window.selectedUserIds) window.selectedUserIds = new Set();
      if (checked) {
        state.users.filter(u => u.role !== 'SUPER_ADMIN').forEach(u => window.selectedUserIds.add(u.id));
      } else {
        window.selectedUserIds.clear();
      }
      renderUsersTab(container);
    };

    window.clearSelectedUsers = function() {
      if (window.selectedUserIds) window.selectedUserIds.clear();
      renderUsersTab(container);
    };

    document.getElementById("createUserForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errBox = document.getElementById("createUserError");
      errBox.classList.add("hidden");
      try {
        await state.createUser({
          fullName: document.getElementById("newStaffName").value,
          username: document.getElementById("newStaffUsername").value,
          password: document.getElementById("newStaffPassword").value,
          role: document.getElementById("newStaffRole").value,
          phone: document.getElementById("newStaffPhone").value
        });
        window.showToast("Staff account created successfully!");
        renderUsersTab(container);
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove("hidden");
      }
    });

    window.toggleStaffStatus = async function(userId) {
      await state.toggleUserStatus(userId);
      window.showToast("Staff status updated!");
      renderUsersTab(container);
    };
  }

  // ==========================================
  // 3. PRODUCT LIST & LIVE STOCK TAB (FMCG Catalog)
  // ==========================================
  function renderInventoryTab(container) {
    const searchTerm = (window.productSearchTerm || "").toLowerCase().trim();
    const filterCat = window.productFilterCategory || "ALL";
    const filterStatus = window.productFilterStatus || "ALL"; // 'ALL', 'IN_STOCK', 'LOW_STOCK', 'SHORTAGE'
    const currency = window.productCurrency || "₹"; // '₹' default
    const selectedIds = window.selectedProductIds || new Set();

    // FMCG Inventory Metrics
    const foodProducts = state.products.filter(p => p.category === 'Food Products');
    const cleaningProducts = state.products.filter(p => p.category === 'Cleaning Products');
    const foodUnits = foodProducts.reduce((sum, p) => sum + (p.currentStock || 0), 0);
    const cleaningUnits = cleaningProducts.reduce((sum, p) => sum + (p.currentStock || 0), 0);
    const totalStockUnits = state.products.reduce((sum, p) => sum + (p.currentStock || 0), 0);
    const totalCostValue = state.products.reduce((sum, p) => sum + ((p.currentStock || 0) * (p.costPrice || (p.price * 0.8))), 0);
    const totalWholesaleValue = state.products.reduce((sum, p) => sum + ((p.currentStock || 0) * (p.price || 0)), 0);
    const totalMarginAmt = Math.max(0, totalWholesaleValue - totalCostValue);
    const marginPct = totalWholesaleValue > 0 ? ((totalMarginAmt / totalWholesaleValue) * 100).toFixed(1) : 0;

    // Filter products
    const filteredProducts = state.products.filter(p => {
      if (searchTerm) {
        const matchName = (p.name || "").toLowerCase().includes(searchTerm);
        const matchSku = (p.sku || "").toLowerCase().includes(searchTerm);
        const matchCat = (p.category || "").toLowerCase().includes(searchTerm);
        const matchDist = (p.distributor || "").toLowerCase().includes(searchTerm);
        if (!matchName && !matchSku && !matchCat && !matchDist) return false;
      }

      if (filterCat !== "ALL" && p.category !== filterCat) return false;

      if (filterStatus === "IN_STOCK" && p.currentStock <= 0) return false;
      if (filterStatus === "LOW_STOCK" && (p.currentStock <= 0 || p.currentStock > (p.minAlertLevel || 10))) return false;
      if (filterStatus === "SHORTAGE" && p.currentStock > 0) return false;

      return true;
    });

    const formatPrice = (val) => {
      const num = parseFloat(val) || 0;
      return `₹${num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    const getProductIcon = (iconName, category) => {
      if (iconName === "wheat") return '<i data-lucide="wheat" class="w-5 h-5 text-amber-600"></i>';
      if (iconName === "droplet") return '<i data-lucide="droplet" class="w-5 h-5 text-yellow-500"></i>';
      if (iconName === "sparkles") return '<i data-lucide="sparkles" class="w-5 h-5 text-blue-500"></i>';
      if (iconName === "spray-can") return '<i data-lucide="spray-can" class="w-5 h-5 text-purple-600"></i>';
      if (iconName === "coffee") return '<i data-lucide="coffee" class="w-5 h-5 text-emerald-600"></i>';
      if (iconName === "flame") return '<i data-lucide="flame" class="w-5 h-5 text-red-500"></i>';
      if (iconName === "cookie") return '<i data-lucide="cookie" class="w-5 h-5 text-amber-700"></i>';
      if (category === "Food Products") return '<i data-lucide="utensils" class="w-5 h-5 text-amber-600"></i>';
      if (category === "Cleaning Products") return '<i data-lucide="sparkles" class="w-5 h-5 text-blue-600"></i>';
      return '<i data-lucide="package" class="w-5 h-5 text-slate-500"></i>';
    };

    const categories = Array.from(new Set(state.products.map(p => p.category).filter(Boolean)));

    container.innerHTML = `
      <div class="space-y-6">
        
        <!-- Breadcrumb & Top Page Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="hover:text-blue-600 cursor-pointer flex items-center gap-1" onclick="window.switchAdminTab('inventory')">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">FMCG Inventory</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Food & Cleaning Products Catalog</h2>
            <p class="text-xs text-slate-500 mt-0.5">Real-time stock quantities, purchase cost, wholesale rate, GST% and profit margins</p>
          </div>

          <!-- Top Search & Controls -->
          <div class="flex flex-wrap items-center gap-2.5">
            <div class="relative flex items-center">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none"></i>
              <input type="text" id="productSearchInput" value="${searchTerm}"
                oninput="window.setProductSearch(this.value, this.selectionStart)"
                placeholder="Search food or cleaning..."
                class="pl-9 pr-4 py-2 w-48 sm:w-64 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
            </div>

            <button onclick="window.switchAdminTab('stock_report')"
              class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all">
              <i data-lucide="boxes" class="w-4 h-4"></i>
              <span>Stock Report</span>
            </button>

            <button onclick="window.openAddProductModal()"
              class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all">
              <i data-lucide="plus" class="w-4 h-4"></i>
              <span>Add Product</span>
            </button>
          </div>
        </div>

        <!-- ================= TOP FMCG BREAKDOWN ROW ================= -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Food Products</span>
              <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <i data-lucide="utensils" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="text-2xl font-black text-slate-900 font-mono">${foodProducts.length} Items</div>
            <div class="text-xs text-slate-500 mt-0.5">${foodUnits.toLocaleString('en-IN')} units in warehouse</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Cleaning Products</span>
              <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <i data-lucide="sparkles" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="text-2xl font-black text-slate-900 font-mono">${cleaningProducts.length} Items</div>
            <div class="text-xs text-slate-500 mt-0.5">${cleaningUnits.toLocaleString('en-IN')} units in warehouse</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Warehouse Valuation</span>
              <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <i data-lucide="wallet" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="text-2xl font-black text-slate-900 font-mono">₹${totalWholesaleValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
            <div class="text-xs text-slate-500 mt-0.5">Cost: ₹${totalCostValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Gross Margin</span>
              <div class="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                <i data-lucide="percent" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="text-2xl font-black text-emerald-600 font-mono">${marginPct}% Margin</div>
            <div class="text-xs text-slate-500 mt-0.5">Est. Profit: ₹${totalMarginAmt.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
          </div>

        </div>

        <!-- ================= MAIN PRODUCT LIST TABLE ================= -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          
          <!-- Table Header Bar -->
          <div class="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div class="flex items-center gap-2">
              <i data-lucide="package" class="w-5 h-5 text-slate-700"></i>
              <h3 class="font-bold text-slate-900 text-base">FMCG Master Inventory</h3>
              <span class="text-xs text-slate-400 font-medium ml-1">(${filteredProducts.length} items)</span>
            </div>

            <div class="flex items-center gap-2">
              <button onclick="window.exportProductsToCSV()" title="Export CSV / Excel"
                class="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shadow-xs transition-all flex items-center justify-center">
                <i data-lucide="download" class="w-4 h-4"></i>
              </button>

              <button onclick="window.resetProductFilters()" title="Reset Filters"
                class="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shadow-xs transition-all flex items-center justify-center">
                <i data-lucide="sliders-horizontal" class="w-4 h-4"></i>
              </button>

              <!-- Category Filter Dropdown -->
              <div class="relative">
                <select onchange="window.setProductFilterCategory(this.value)"
                  class="appearance-none pl-3.5 pr-8 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 shadow-xs focus:outline-none cursor-pointer">
                  <option value="ALL">All Categories</option>
                  ${categories.map(c => `
                    <option value="${c}" ${filterCat === c ? 'selected' : ''}>${c}</option>
                  `).join('')}
                </select>
                <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-3 pointer-events-none"></i>
              </div>

              <!-- Stock Filter Dropdown -->
              <div class="relative">
                <select onchange="window.setProductFilterStatus(this.value)"
                  class="appearance-none pl-3.5 pr-8 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 shadow-xs focus:outline-none cursor-pointer">
                  <option value="ALL" ${filterStatus === 'ALL' ? 'selected' : ''}>All Stock</option>
                  <option value="IN_STOCK" ${filterStatus === 'IN_STOCK' ? 'selected' : ''}>In Stock</option>
                  <option value="LOW_STOCK" ${filterStatus === 'LOW_STOCK' ? 'selected' : ''}>Low Stock</option>
                  <option value="SHORTAGE" ${filterStatus === 'SHORTAGE' ? 'selected' : ''}>Out of Stock</option>
                </select>
                <i data-lucide="filter" class="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-3 pointer-events-none"></i>
              </div>
            </div>
          </div>

          <!-- Batch Action Bar when items selected -->
          ${selectedIds.size > 0 ? `
            <div class="bg-blue-50 px-6 py-2.5 border-b border-blue-100 flex items-center justify-between text-xs font-bold text-blue-900 transition-all">
              <div class="flex items-center gap-2">
                <i data-lucide="check-square" class="w-4 h-4 text-blue-600"></i>
                <span>${selectedIds.size} products selected</span>
              </div>
              <div class="flex items-center gap-2">
                <button onclick="window.exportSelectedProducts()" class="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-blue-700 hover:bg-blue-100 text-xs font-bold transition-all">
                  📥 Export Selected
                </button>
                <button onclick="window.bulkDeleteProducts()" class="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  <span>Delete Selected (${selectedIds.size})</span>
                </button>
                <button onclick="window.clearSelectedProducts()" class="px-2 py-1 text-slate-500 hover:text-slate-800 text-xs font-semibold">
                  Clear
                </button>
              </div>
            </div>
          ` : ''}

          <!-- Product Master Table -->
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50/70 text-slate-500 text-xs font-semibold border-b border-slate-100">
                <tr>
                  <th class="pl-6 pr-3 py-3.5 w-10">
                    <input type="checkbox" onchange="window.toggleSelectAllProducts(this.checked)"
                      class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      ${filteredProducts.length > 0 && filteredProducts.every(p => selectedIds.has(p.id)) ? 'checked' : ''}>
                  </th>
                  <th class="px-4 py-3.5">Product</th>
                  <th class="px-4 py-3.5">SKU</th>
                  <th class="px-4 py-3.5">Distributor</th>
                  <th class="px-4 py-3.5 text-center">Stock</th>
                  <th class="px-4 py-3.5 text-right">Cost Price</th>
                  <th class="px-4 py-3.5 text-right">Wholesale Price</th>
                  <th class="px-4 py-3.5 text-center">Margin</th>
                  <th class="px-4 py-3.5 text-center">GST %</th>
                  <th class="px-6 py-3.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filteredProducts.length > 0 ? filteredProducts.map(p => {
                  const isOutOfStock = p.currentStock <= 0;
                  const isLowStock = !isOutOfStock && p.currentStock <= (p.minAlertLevel || 10);
                  const isChecked = selectedIds.has(p.id);
                  const cost = p.costPrice || (p.price * 0.8);
                  const prodMarginPct = p.price > 0 ? (((p.price - cost) / p.price) * 100).toFixed(1) : 0;

                  return `
                    <tr class="hover:bg-slate-50/80 transition-colors ${isChecked ? 'bg-blue-50/30' : ''}">
                      <td class="pl-6 pr-3 py-4">
                        <input type="checkbox" onchange="window.toggleSelectProduct('${p.id}')"
                          class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                          ${isChecked ? 'checked' : ''}>
                      </td>

                      <td class="px-4 py-4">
                        <div class="flex items-center gap-3">
                          <div class="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0">
                            ${getProductIcon(p.icon, p.category)}
                          </div>
                          <div>
                            <div class="font-bold text-slate-900 leading-tight">${p.name}</div>
                            <div class="text-[11px] text-slate-400 mt-0.5">${p.category || 'FMCG'} • ${p.unit || 'Pcs'}</div>
                          </div>
                        </div>
                      </td>

                      <td class="px-4 py-4 text-xs font-mono font-medium text-slate-500">
                        <div>${p.barcode || p.sku || p.id}</div>
                        <div class="text-[10px] text-slate-400">HSN: ${p.hsn || '-'} • ${p.godown || 'Main Location'}</div>
                      </td>

                      <td class="px-4 py-4 text-xs font-semibold text-slate-700">
                        <div>${p.brand || p.distributor || 'General Supply'}</div>
                        <div class="text-[10px] text-slate-400">${p.materialType || 'Finished Goods'}</div>
                      </td>

                      <td class="px-4 py-4 text-center">
                        <div class="flex items-center justify-center gap-1.5">
                          <span class="font-bold font-mono text-sm ${isOutOfStock ? 'text-red-600' : isLowStock ? 'text-amber-600' : 'text-slate-900'}">
                            ${(p.currentStock || 0).toLocaleString()}
                          </span>
                          ${isOutOfStock ? `
                            <span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-red-100 text-red-700">Out</span>
                          ` : isLowStock ? `
                            <span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-700">Low</span>
                          ` : ''}
                        </div>
                      </td>

                      <td class="px-4 py-4 text-right font-mono text-xs text-slate-500">
                        ${formatPrice(cost)}
                      </td>

                      <td class="px-4 py-4 text-right font-black text-slate-900 font-mono text-sm">
                        ${formatPrice(p.price)}
                      </td>

                      <td class="px-4 py-4 text-center font-bold text-xs text-emerald-600">
                        ${prodMarginPct}%
                      </td>

                      <td class="px-4 py-4 text-center font-mono text-xs font-bold text-blue-700">
                        ${p.gstRate || 0}%
                      </td>

                      <td class="px-6 py-4 text-center">
                        <div class="flex items-center justify-center gap-1.5">
                          <button onclick="window.openRestockModal('${p.id}', '${p.name}', '${p.unit}')"
                            class="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition-all border border-emerald-200"
                            title="Restock Inventory">
                            + Restock
                          </button>
                          <button onclick="window.openEditProductModal('${p.id}')"
                            class="p-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-all"
                            title="Edit Product">
                            <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
                          </button>
                          <button onclick="window.deleteProduct('${p.id}')"
                            class="p-1 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 transition-all"
                            title="Delete Product">
                            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('') : `
                  <tr>
                    <td colspan="10" class="px-6 py-12 text-center text-slate-400 text-xs">
                      <div class="max-w-xs mx-auto">
                        <i data-lucide="package-search" class="w-8 h-8 mx-auto mb-2 text-slate-300"></i>
                        <p class="font-bold text-slate-700">No matching products found</p>
                        <p class="text-slate-400 mt-1">Try resetting the search terms or filters.</p>
                      </div>
                    </td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    // Filters and Search Handlers
    window.setProductSearch = function(val, caretPos) {
      window.productSearchTerm = val;
      renderInventoryTab(container);
      if (window.restoreInputFocus) window.restoreInputFocus("productSearchInput", caretPos);
    };

    window.setProductFilterCategory = function(cat) {
      window.productFilterCategory = cat;
      renderInventoryTab(container);
    };

    window.setProductFilterStatus = function(status) {
      window.productFilterStatus = status;
      renderInventoryTab(container);
    };

    window.resetProductFilters = function() {
      window.productSearchTerm = "";
      window.productFilterCategory = "ALL";
      window.productFilterStatus = "ALL";
      window.selectedProductIds = new Set();
      renderInventoryTab(container);
    };

    window.toggleSelectProduct = function(id) {
      if (!window.selectedProductIds) window.selectedProductIds = new Set();
      if (window.selectedProductIds.has(id)) {
        window.selectedProductIds.delete(id);
      } else {
        window.selectedProductIds.add(id);
      }
      renderInventoryTab(container);
    };

    window.toggleSelectAllProducts = function(checked) {
      if (!window.selectedProductIds) window.selectedProductIds = new Set();
      if (checked) {
        filteredProducts.forEach(p => window.selectedProductIds.add(p.id));
      } else {
        window.selectedProductIds.clear();
      }
      renderInventoryTab(container);
    };

    window.clearSelectedProducts = function() {
      if (window.selectedProductIds) window.selectedProductIds.clear();
      renderInventoryTab(container);
    };

    window.exportProductsToCSV = function(subset = null) {
      const list = subset || filteredProducts;
      if (!list || list.length === 0) {
        alert("No products available to export.");
        return;
      }

      let csv = "ID,Product Name,Category,Distributor,Quantity,CostPrice,WholesalePrice,GST_Rate\n";
      list.forEach(p => {
        const cleanName = `"${(p.name || '').replace(/"/g, '""')}"`;
        const sku = `"${p.sku || p.id}"`;
        const cat = `"${p.category || ''}"`;
        const dist = `"${p.distributor || ''}"`;
        const qty = p.currentStock || 0;
        const cost = p.costPrice || 0;
        const price = p.price || 0;
        const gst = p.gstRate || 0;
        csv += `${sku},${cleanName},${cat},${dist},${qty},${cost},${price},${gst}\n`;
      });

      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `fmcg_inventory_${new Date().toISOString().split("T")[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.showToast("Product CSV report exported successfully!");
    };

    window.exportSelectedProducts = function() {
      const subset = filteredProducts.filter(p => window.selectedProductIds.has(p.id));
      window.exportProductsToCSV(subset);
    };

    if (window.lucide) lucide.createIcons();
  }
// 4. REPORTS & STOCK INFLOW TAB (Kotez Style)
  // ==========================================
  function renderReportsTab(container) {
    const today = new Date().toISOString().split("T")[0];
    const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split("T")[0];

    let start = window.reportStartDate || monthStart;
    let end = window.reportEndDate || today;

    const rep = state.getDateRangeReport(start, end);

    container.innerHTML = `
      <div class="space-y-6">
        
        <!-- Breadcrumb & Top Page Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="hover:text-blue-600 cursor-pointer flex items-center gap-1" onclick="window.switchAdminTab('inventory')">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Reports</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Stock Inflow & Annual Reports</h2>
            <p class="text-xs text-slate-500 mt-0.5">Date-range financial summaries, intake audit logs, and inventory movement</p>
          </div>

          <!-- Date Filter Controls -->
          <div class="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="flex items-center gap-1.5 px-2">
              <span class="text-xs font-bold text-slate-500">From:</span>
              <input type="date" id="reportStartDateInput" value="${start}"
                class="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500">
            </div>
            <div class="flex items-center gap-1.5 px-2">
              <span class="text-xs font-bold text-slate-500">To:</span>
              <input type="date" id="reportEndDateInput" value="${end}"
                class="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500">
            </div>
            <button onclick="window.applyDateFilter()"
              class="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs">
              Apply Filter
            </button>
          </div>
        </div>

        <!-- ================= TOP KPI CARDS ================= -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div class="flex justify-between items-center text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
              <span>Total Revenue Booked</span>
              <div class="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <i data-lucide="indian-rupee" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="text-2xl font-black text-slate-900 font-mono mt-1">₹${rep.totalSales.toLocaleString('en-IN')}</div>
            <div class="text-xs text-slate-400 mt-2 font-medium">Generated from ${rep.ordersCount} period orders</div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div class="flex justify-between items-center text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
              <span>Stock Inflow Volume</span>
              <div class="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <i data-lucide="package-check" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="text-2xl font-black text-slate-900 font-mono mt-1">${rep.totalStockAdded} Units</div>
            <div class="text-xs text-slate-400 mt-2 font-medium">New inventory replenished to warehouse</div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div class="flex justify-between items-center text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
              <span>Total Invoices & Bills</span>
              <div class="w-9 h-9 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
                <i data-lucide="receipt" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="text-2xl font-black text-slate-900 font-mono mt-1">${rep.ordersCount}</div>
            <div class="text-xs text-slate-400 mt-2 font-medium">Billed and active queued orders</div>
          </div>
        </div>

        <!-- ================= STOCK INFLOW AUDIT TABLE ================= -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div>
              <h3 class="font-bold text-slate-900 text-base">Warehouse Stock-In Logs</h3>
              <p class="text-xs text-slate-500">Chronological history of restocked merchandise</p>
            </div>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
              ${rep.periodStockLogs.length} Records
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50/70 text-slate-500 text-xs font-semibold border-b border-slate-100">
                <tr>
                  <th class="px-6 py-3.5">Date</th>
                  <th class="px-6 py-3.5">Product Item</th>
                  <th class="px-6 py-3.5 text-center">Inflow Qty</th>
                  <th class="px-6 py-3.5">Logged By</th>
                  <th class="px-6 py-3.5">Notes / Batch</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${rep.periodStockLogs.length > 0 ? rep.periodStockLogs.map(log => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-4 text-xs font-mono font-semibold text-slate-700">${log.addedAt}</td>
                    <td class="px-6 py-4 font-bold text-slate-900">${log.productName}</td>
                    <td class="px-6 py-4 text-center font-black text-emerald-600 font-mono">+${log.quantityAdded}</td>
                    <td class="px-6 py-4 text-xs text-slate-600">${log.addedByName}</td>
                    <td class="px-6 py-4 text-xs text-slate-500">${log.notes || '-'}</td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="5" class="px-6 py-12 text-center text-slate-400 text-xs">
                      No stock intakes recorded in this period.
                    </td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    window.applyDateFilter = function() {
      window.reportStartDate = document.getElementById("reportStartDateInput").value;
      window.reportEndDate = document.getElementById("reportEndDateInput").value;
      renderReportsTab(container);
    };
  }

  // ==========================================
    // ==========================================
  // 5. ROUTES & STORES MANAGEMENT TAB (Table View & Missing Shops)
  // ==========================================
  function renderRoutesTab(container) {
    const selectedRouteId = window.adminSelectedRouteId || "ALL";
    const selectedDate = window.adminSelectedRouteDate || "2026-10-24";
    const activeSubTab = window.routesActiveSubTab || "all_shops"; // 'all_shops' or 'missing_shops'
    const selectedShopIds = window.selectedShopIds || new Set();

    const statusData = state.getRouteOutletsStatus(selectedRouteId, selectedDate) || {};
    const totalShopsCount = statusData.totalShops || statusData.totalCount || 0;
    const activeShopsCount = statusData.activeCount || 0;
    const missingShopsCount = statusData.missingCount || 0;
    const totalRouteSalesVal = statusData.totalRouteSales || statusData.routeTotalSales || 0;
    const activeRouteObj = state.routes.find(r => r.id === selectedRouteId);
    const displayedShops = activeSubTab === "missing_shops" ? (statusData.missingShops || []) : (statusData.allShops || []);

    container.innerHTML = `
      <div class="space-y-6">
        
        <!-- Breadcrumb & Top Page Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="hover:text-blue-600 cursor-pointer flex items-center gap-1" onclick="window.switchAdminTab('inventory')">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Routes & Outlets</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Retail Stores & Missing Outlets Audit</h2>
            <p class="text-xs text-slate-500 mt-0.5">Table view of stores, daily order tracking, and identification of missed shops per route</p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <button onclick="window.downloadCurrentRouteReportPDF()"
              class="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-500/20 flex items-center gap-1.5 transition-all">
              <i data-lucide="file-down" class="w-4 h-4"></i>
              <span>Download Route Report (PDF)</span>
            </button>

            <button onclick="window.openAddShopModal()"
              class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all">
              <i data-lucide="plus" class="w-4 h-4"></i>
              <span>Add Store</span>
            </button>
          </div>
        </div>

        <!-- Filter Controls: Route & Date -->
        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-3">
            <!-- Route Selector -->
            <div class="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <i data-lucide="map-pin" class="w-4 h-4 text-blue-600"></i>
              <span>Select Route:</span>
              <select onchange="window.setAdminRouteFilter(this.value)" class="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-900 outline-none">
                <option value="ALL" ${selectedRouteId === 'ALL' ? 'selected' : ''}>All 10 Routes (All Stores)</option>
                ${state.routes.map(r => `
                  <option value="${r.id}" ${selectedRouteId === r.id ? 'selected' : ''}>${r.name}</option>
                `).join('')}
              </select>
            </div>

            <!-- Date Selector -->
            <div class="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <i data-lucide="calendar" class="w-4 h-4 text-emerald-600"></i>
              <span>Audit Date:</span>
              <input type="date" value="${selectedDate}" onchange="window.setAdminRouteDate(this.value)"
                class="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-900 outline-none">
            </div>
          </div>

          <!-- Sub-Tab Switcher -->
          <div class="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
            <button onclick="window.setRoutesSubTab('all_shops')"
              class="px-3 py-1 rounded-lg transition-all ${activeSubTab === 'all_shops' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
              🏬 All Stores (${totalShopsCount})
            </button>
            <button onclick="window.setRoutesSubTab('missing_shops')"
              class="px-3 py-1 rounded-lg transition-all ${activeSubTab === 'missing_shops' ? 'bg-amber-500 text-white shadow-xs' : 'text-amber-700 hover:text-amber-900'}">
              ⚠️ Missing Outlets (${missingShopsCount})
            </button>
          </div>
        </div>

        <!-- KPI Status Cards for the Selected Route & Date -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Registered Stores</div>
            <div class="text-2xl font-black text-slate-900 font-mono">${totalShopsCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">${activeRouteObj ? activeRouteObj.name : 'All routes'}</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">Active / Ordered Today</div>
            <div class="text-2xl font-black text-emerald-600 font-mono">${activeShopsCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Orders placed on ${selectedDate}</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">⚠️ Missing / Skipped</div>
            <div class="text-2xl font-black text-amber-600 font-mono">${missingShopsCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">No order taken on this date</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Route Day Sales Total</div>
            <div class="text-2xl font-black text-blue-700 font-mono">₹${totalRouteSalesVal.toLocaleString('en-IN')}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">${(statusData.activeShops || []).length} qualifying invoices</div>
          </div>
        </div>

        <!-- Missing Shops Callout Banner if missing exist -->
        ${missingShopsCount > 0 ? `
          <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <i data-lucide="alert-triangle" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-xs font-bold text-amber-900">Attention: ${missingShopsCount} stores did not place an order on ${selectedDate}</h4>
                <p class="text-[11px] text-amber-700 mt-0.5">Review the missing outlets below to assign field agents for follow-up visits or direct phone booking.</p>
              </div>
            </div>
            <button onclick="window.setRoutesSubTab('missing_shops')"
              class="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shrink-0 transition-all">
              View Missing Only (${missingShopsCount})
            </button>
          </div>
        ` : ''}

        <!-- Outlets Table View -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          
          <div class="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/50">
            <div>
              <h3 class="font-bold text-slate-900 text-base flex items-center gap-2">
                <i data-lucide="store" class="w-5 h-5 text-blue-600"></i>
                <span>${activeSubTab === 'missing_shops' ? '⚠️ Missing Stores (No Order On Date)' : 'Registered Outlets Table'}</span>
              </h3>
              <p class="text-xs text-slate-500 mt-0.5">Click any store name to view full profile, address, and past order history</p>
            </div>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              Showing: ${displayedShops.length} Stores
            </span>
          </div>

          <!-- Batch Action Bar -->
          ${selectedShopIds.size > 0 ? `
            <div class="bg-red-50 px-6 py-2.5 border-b border-red-100 flex items-center justify-between text-xs font-bold text-red-900 transition-all">
              <div class="flex items-center gap-2">
                <i data-lucide="check-square" class="w-4 h-4 text-red-600"></i>
                <span>${selectedShopIds.size} stores selected</span>
              </div>
              <div class="flex items-center gap-2">
                <button onclick="window.bulkDeleteShops()" class="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1.5">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  <span>Delete Selected Stores (${selectedShopIds.size})</span>
                </button>
                <button onclick="window.clearSelectedShops()" class="px-2 py-1 text-slate-500 hover:text-slate-800 text-xs font-semibold">
                  Clear
                </button>
              </div>
            </div>
          ` : ''}

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50/70 text-slate-500 text-xs font-semibold border-b border-slate-100">
                <tr>
                  <th class="pl-6 pr-3 py-3.5 w-10">
                    <input type="checkbox" onchange="window.toggleSelectAllShops(this.checked)"
                      class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      ${displayedShops.length > 0 && displayedShops.every(s => selectedShopIds.has(s.id)) ? 'checked' : ''}>
                  </th>
                  <th class="px-4 py-3.5">Store Details</th>
                  <th class="px-4 py-3.5">Manager & Phone</th>
                  <th class="px-4 py-3.5">Assigned Route</th>
                  <th class="px-4 py-3.5 text-center">Status on Date</th>
                  <th class="px-4 py-3.5 text-center">GPS / Maps</th>
                  <th class="px-6 py-3.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${displayedShops.length > 0 ? displayedShops.map(s => {
                  const isChecked = selectedShopIds.has(s.id);
                  const isOrdered = statusData.activeShops.some(item => item.id === s.id);
                  const activeItem = statusData.activeShops.find(item => item.id === s.id);
                  const routeName = (state.routes.find(r => r.id === s.routeId) || {}).name || 'Route';

                  return `
                    <tr class="hover:bg-slate-50/80 transition-colors ${isChecked ? 'bg-red-50/30' : ''}">
                      <td class="pl-6 pr-3 py-4">
                        <input type="checkbox" onchange="window.toggleSelectShop('${s.id}')"
                          class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                          ${isChecked ? 'checked' : ''}>
                      </td>

                      <td class="px-4 py-4">
                        <div class="font-bold text-slate-900 cursor-pointer hover:text-blue-600 flex items-center gap-1.5"
                          onclick="window.openShopDetailsModal('${s.id}')">
                          <span>${s.name}</span>
                          <i data-lucide="external-link" class="w-3 h-3 text-slate-400"></i>
                        </div>
                        <div class="text-xs text-slate-400 mt-0.5 truncate max-w-xs">${s.address || 'Address on file'}</div>
                      </td>

                      <td class="px-4 py-4 text-xs">
                        <div class="font-bold text-slate-800">${s.ownerName || 'Manager'}</div>
                        <div class="text-slate-500 font-mono">${s.phone || 'N/A'}</div>
                      </td>

                      <td class="px-4 py-4 text-xs font-semibold text-slate-700">
                        ${routeName}
                      </td>

                      <td class="px-4 py-4 text-center">
                        ${isOrdered ? `
                          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            <span>Ordered ₹${(activeItem ? activeItem.daySales : 0).toLocaleString('en-IN')}</span>
                          </span>
                        ` : `
                          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            <span>⚠️ No Order</span>
                          </span>
                        `}
                      </td>

                      <td class="px-4 py-4 text-center text-xs">
                        ${s.latitude ? `
                          <a href="https://www.google.com/maps?q=${s.latitude},${s.longitude}" target="_blank"
                            class="inline-flex items-center gap-1 text-blue-600 hover:underline font-bold font-mono">
                            <i data-lucide="map-pin" class="w-3 h-3 text-red-500"></i>
                            <span>${s.latitude.toFixed(3)}, ${s.longitude.toFixed(3)}</span>
                          </a>
                        ` : `
                          <span class="text-slate-400 text-xs font-mono">No GPS</span>
                        `}
                      </td>

                      <td class="px-6 py-4 text-center">
                        <div class="flex items-center justify-center gap-1.5">
                          <button onclick="window.openShopDetailsModal('${s.id}')" title="View Full Shop Profile & History"
                            class="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-blue-600 transition-all">
                            <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                          </button>
                          <button onclick="window.openEditShopModal('${s.id}')" title="Edit Store Details"
                            class="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-all">
                            <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
                          </button>
                          <button onclick="window.deleteShop('${s.id}')" title="Delete Store"
                            class="p-1.5 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-600 transition-all">
                            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('') : `
                  <tr>
                    <td colspan="7" class="px-6 py-10 text-center text-slate-400 text-xs">
                      No outlets found for the current selection.
                    </td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Create New Route Form Accordion -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <h3 class="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
            <i data-lucide="map-pin" class="w-5 h-5 text-blue-600"></i>
            <span>Create New Route Zone</span>
          </h3>
          <p class="text-xs text-slate-500 mb-4">Add a new delivery corridor for salesman allocation</p>

          <form id="createRouteForm" class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Route Name *</label>
              <input type="text" id="newRouteName" required placeholder="e.g. Kozhikode South Bypass"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Key Areas Covered</label>
              <input type="text" id="newRouteArea" placeholder="e.g. Pantheerankavu, Ramanattukara, Feroke"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20">
            </div>
            <div class="flex items-end">
              <button type="submit"
                class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span>Save New Route</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    `;

    window.setAdminRouteFilter = function(rId) {
      window.adminSelectedRouteId = rId;
      renderRoutesTab(container);
    };

    window.setAdminRouteDate = function(dStr) {
      window.adminSelectedRouteDate = dStr;
      renderRoutesTab(container);
    };

    window.setRoutesSubTab = function(sub) {
      window.routesActiveSubTab = sub;
      renderRoutesTab(container);
    };

    window.toggleSelectShop = function(id) {
      if (!window.selectedShopIds) window.selectedShopIds = new Set();
      if (window.selectedShopIds.has(id)) {
        window.selectedShopIds.delete(id);
      } else {
        window.selectedShopIds.add(id);
      }
      renderRoutesTab(container);
    };

    window.toggleSelectAllShops = function(checked) {
      if (!window.selectedShopIds) window.selectedShopIds = new Set();
      if (checked) {
        displayedShops.forEach(s => window.selectedShopIds.add(s.id));
      } else {
        window.selectedShopIds.clear();
      }
      renderRoutesTab(container);
    };

    window.clearSelectedShops = function() {
      if (window.selectedShopIds) window.selectedShopIds.clear();
      renderRoutesTab(container);
    };

    window.downloadCurrentRouteReportPDF = function() {
      window.downloadRouteReportPDF({
        routeName: activeRouteObj ? activeRouteObj.name : "All 10 Routes",
        dateStr: selectedDate,
        totalShops: statusData.totalShops,
        activeCount: statusData.activeCount,
        missingCount: statusData.missingCount,
        totalSales: statusData.totalRouteSales,
        activeShops: statusData.activeShops,
        missingShops: statusData.missingShops
      });
    };

    document.getElementById("createRouteForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      await state.createRoute({
        name: document.getElementById("newRouteName").value,
        area: document.getElementById("newRouteArea").value
      });
      window.showToast("New route created successfully!");
      renderRoutesTab(container);
    });

    if (window.lucide) lucide.createIcons();
  }

  // Global Reset Demo Data Handler
  window.reloadCRMData = async function() {
    if (confirm("Reset and reload the complete enterprise demo dataset (10 Routes, 60 Stores, 6 Salesmen, 138 realistic Orders)? Any test additions will be restored to clean demo state.")) {
      await state.resetToDemoData(true);
      window.showToast("Demo data reloaded successfully!");
      window.renderAdminView();
    }
  };

  // ==========================================
  // 6. ANALYTICS & SALES INTELLIGENCE TAB (With Chart & Decline Alerts)
  // ==========================================
  function renderAnalyticsTab(container) {
    const filterAgent = window.adminAnalyticsAgent || "ALL";
    const filterRoute = window.adminAnalyticsRoute || "ALL";
    const filterDatePreset = window.adminAnalyticsPreset || "ALL"; // 'ALL', 'TODAY', 'YESTERDAY', 'CUSTOM'
    const customStart = window.adminAnalyticsCustomStart || "";
    const customEnd = window.adminAnalyticsCustomEnd || "";

    const todayStr = "2026-10-24";
    const yesterdayStr = "2026-10-23";

    let queryParams = {
      agentId: filterAgent,
      routeId: filterRoute
    };

    if (filterDatePreset === "TODAY") {
      queryParams.specificDate = todayStr;
    } else if (filterDatePreset === "YESTERDAY") {
      queryParams.specificDate = yesterdayStr;
    } else if (filterDatePreset === "CUSTOM") {
      queryParams.startDate = customStart;
      queryParams.endDate = customEnd;
    }

    const data = state.getFilteredSalesAnalytics(queryParams);
    const agents = state.users.filter(u => u.role === "FIELD_AGENT");
    const intelligence = state.getRouteSalesIntelligence() || {};
    const alertsList = intelligence.alerts || intelligence.announcements || [];

    container.innerHTML = `
      <div class="space-y-6">
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="hover:text-blue-600 cursor-pointer flex items-center gap-1" onclick="window.switchAdminTab('inventory')">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Sales Analytics</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Enterprise Sales Intelligence & Route Graph</h2>
            <p class="text-xs text-slate-500 mt-0.5">Filter sales by employee, route, single dates or ranges, track performance graphs & decline alerts</p>
          </div>

          <button onclick="window.reloadCRMData()"
            class="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-2 transition-all">
            <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
            <span>Reload Test Dataset</span>
          </button>
        </div>

        <!-- ================= AUTOMATED ROUTE SALES INTELLIGENCE & DECLINE ALERTS ================= -->
        ${alertsList.length > 0 ? `
          <div class="space-y-2.5">
            <div class="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <i data-lucide="bell-ring" class="w-4 h-4 text-amber-500"></i>
              <span>Automated Route Performance Announcements & Decline Warnings</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${alertsList.map(al => `
                <div class="p-4 rounded-2xl border ${(al.type === 'DECLINE' || al.level === 'CRITICAL') ? 'bg-red-50/70 border-red-200 text-red-900' : 'bg-emerald-50/70 border-emerald-200 text-emerald-900'} flex items-start gap-3 shadow-xs">
                  <div class="w-9 h-9 rounded-xl ${(al.type === 'DECLINE' || al.level === 'CRITICAL') ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'} flex items-center justify-center shrink-0">
                    <i data-lucide="${(al.type === 'DECLINE' || al.level === 'CRITICAL') ? 'trending-down' : 'trending-up'}" class="w-4 h-4"></i>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between">
                      <h4 class="text-xs font-bold font-mono uppercase">${al.routeName || 'Route'}</h4>
                      <span class="text-[11px] font-black px-2 py-0.5 rounded-full ${(al.type === 'DECLINE' || al.level === 'CRITICAL') ? 'bg-red-200 text-red-800' : 'bg-emerald-200 text-emerald-800'}">
                        ${al.growthPct !== undefined ? (al.growthPct > 0 ? '+' : '') + al.growthPct + '%' : ''}
                      </span>
                    </div>
                    <p class="text-xs mt-1 leading-relaxed ${(al.type === 'DECLINE' || al.level === 'CRITICAL') ? 'text-red-700 font-medium' : 'text-emerald-700 font-medium'}">${al.message}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Filter Controls Toolbar -->
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
          <div class="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <i data-lucide="filter" class="w-4 h-4 text-blue-600"></i>
            <span>Interactive Multi-Criteria Filter</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <!-- Filter by Employee / Salesman -->
            <div>
              <label class="block text-slate-500 font-bold mb-1.5">Filter by Salesman:</label>
              <select onchange="window.setAdminAnalyticsFilter('agent', this.value)" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-semibold outline-none">
                <option value="ALL" ${filterAgent === 'ALL' ? 'selected' : ''}>All Sales Staff (${agents.length})</option>
                ${agents.map(a => `
                  <option value="${a.id}" ${filterAgent === a.id ? 'selected' : ''}>${a.fullName}</option>
                `).join('')}
              </select>
            </div>

            <!-- Filter by Route -->
            <div>
              <label class="block text-slate-500 font-bold mb-1.5">Filter by Route:</label>
              <select onchange="window.setAdminAnalyticsFilter('route', this.value)" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-semibold outline-none">
                <option value="ALL" ${filterRoute === 'ALL' ? 'selected' : ''}>All Routes (${state.routes.length})</option>
                ${state.routes.map(r => `
                  <option value="${r.id}" ${filterRoute === r.id ? 'selected' : ''}>${r.name}</option>
                `).join('')}
              </select>
            </div>

            <!-- Date Presets -->
            <div>
              <label class="block text-slate-500 font-bold mb-1.5">Date Horizon:</label>
              <select onchange="window.setAdminAnalyticsFilter('preset', this.value)" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-semibold outline-none">
                <option value="ALL" ${filterDatePreset === 'ALL' ? 'selected' : ''}>All Available History (30 Days)</option>
                <option value="TODAY" ${filterDatePreset === 'TODAY' ? 'selected' : ''}>Today (${todayStr})</option>
                <option value="YESTERDAY" ${filterDatePreset === 'YESTERDAY' ? 'selected' : ''}>Yesterday (${yesterdayStr})</option>
                <option value="CUSTOM" ${filterDatePreset === 'CUSTOM' ? 'selected' : ''}>Custom Date Range</option>
              </select>
            </div>

            <!-- Custom Date Inputs -->
            ${filterDatePreset === 'CUSTOM' ? `
              <div class="flex items-center gap-2">
                <div class="flex-1">
                  <label class="block text-slate-500 font-bold mb-1">From:</label>
                  <input type="date" value="${customStart}" onchange="window.setAdminAnalyticsFilter('customStart', this.value)" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold outline-none">
                </div>
                <div class="flex-1">
                  <label class="block text-slate-500 font-bold mb-1">To:</label>
                  <input type="date" value="${customEnd}" onchange="window.setAdminAnalyticsFilter('customEnd', this.value)" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold outline-none">
                </div>
              </div>
            ` : `
              <div class="flex items-end">
                <button onclick="window.resetAdminAnalyticsFilters()" class="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors">
                  Clear All Filters
                </button>
              </div>
            `}
          </div>
        </div>

        <!-- ================= ROUTE COMPARISON CHART ================= -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
            <div>
              <h3 class="font-bold text-slate-900 text-base flex items-center gap-2">
                <i data-lucide="bar-chart-2" class="w-5 h-5 text-blue-600"></i>
                <span>Route Sales Performance Comparison Chart</span>
              </h3>
              <p class="text-xs text-slate-500 mt-0.5">Visualizing booked sales revenue across all 10 FMCG delivery routes</p>
            </div>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
              Chart.js Visual Engine
            </span>
          </div>

          <div class="w-full relative h-72">
            <canvas id="routeSalesChart"></canvas>
          </div>
        </div>

        <!-- KPI Metric Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div class="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20">
            <span class="text-xs font-bold text-blue-200 uppercase tracking-wider">Filtered Revenue</span>
            <div class="text-2xl font-black mt-2 font-mono">₹${data.totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-blue-100 mt-2">${data.ordersCount} Qualifying Invoices</div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Average Ticket Size</span>
            <div class="text-2xl font-black text-slate-900 font-mono mt-2">
              ₹${data.ordersCount > 0 ? (data.totalSales / data.ordersCount).toFixed(2) : '0.00'}
            </div>
            <div class="text-xs text-slate-500 mt-2">Revenue per booked outlet</div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Tax (GST Collected)</span>
            <div class="text-2xl font-black text-emerald-600 font-mono mt-2">₹${data.totalGst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-slate-500 mt-2">Aggregated across GST registered invoices</div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Profit Margin</span>
            <div class="text-2xl font-black text-purple-600 font-mono mt-2">
              ₹${(data.totalSales * 0.22).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </div>
            <div class="text-xs text-slate-500 mt-2">Estimated ~22% wholesale margin</div>
          </div>
        </div>

        <!-- Daily Trend Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
              <i data-lucide="trending-up" class="w-4 h-4 text-blue-600"></i>
              <span>Daily Sales Trend</span>
            </h4>
            <span class="text-xs font-bold text-slate-500">${data.dailyTrend.length} Active Days</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="bg-slate-50/80 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                  <th class="py-3 px-6">Date</th>
                  <th class="py-3 px-6 text-center">Invoices Count</th>
                  <th class="py-3 px-6 text-right">Daily Revenue</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${data.dailyTrend.map(d => `
                  <tr class="hover:bg-slate-50/60 transition-colors">
                    <td class="py-3 px-6 font-mono font-bold text-slate-900">${d.date} ${d.date === todayStr ? '<span class="ml-2 px-1.5 py-0.5 rounded text-[10px] bg-emerald-100 text-emerald-700">TODAY</span>' : d.date === yesterdayStr ? '<span class="ml-2 px-1.5 py-0.5 rounded text-[10px] bg-amber-100 text-amber-700">YESTERDAY</span>' : ''}</td>
                    <td class="py-3 px-6 text-center font-bold text-slate-700">${d.count} orders</td>
                    <td class="py-3 px-6 text-right font-mono font-bold text-blue-700">₹${d.total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Filtered Orders Detailed Callout -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
              <i data-lucide="shopping-bag" class="w-4 h-4 text-purple-600"></i>
              <span>Filtered Invoices Listing</span>
            </h4>
            <span class="text-xs font-bold text-slate-500">${data.orders.length} Invoices</span>
          </div>

          <div class="overflow-x-auto max-h-96">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="bg-slate-50/80 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                  <th class="py-3 px-6">Invoice #</th>
                  <th class="py-3 px-6">Date</th>
                  <th class="py-3 px-6">Store Name</th>
                  <th class="py-3 px-6">Salesman</th>
                  <th class="py-3 px-6">Route</th>
                  <th class="py-3 px-6 text-right">Amount</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${data.orders.slice(0, 50).map(ord => `
                  <tr class="hover:bg-slate-50/60 transition-colors">
                    <td class="py-2.5 px-6 font-mono font-bold text-purple-700">${ord.invoiceNumber}</td>
                    <td class="py-2.5 px-6 font-mono text-slate-500">${ord.createdAt.split('T')[0]}</td>
                    <td class="py-2.5 px-6 font-bold text-slate-900">${ord.shopName}</td>
                    <td class="py-2.5 px-6 font-medium text-slate-700">${ord.agentName}</td>
                    <td class="py-2.5 px-6 text-slate-500">${ord.routeName || 'Assigned'}</td>
                    <td class="py-2.5 px-6 text-right font-mono font-bold text-slate-900">₹${ord.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    // Render Chart.js
    setTimeout(() => {
      const canvas = document.getElementById("routeSalesChart");
      if (!canvas || !window.Chart) return;
      if (window.crmRouteChart) {
        window.crmRouteChart.destroy();
      }

      const stats = (intelligence && intelligence.routeStats) || [];
      const routeNames = stats.map(r => (r.name || r.routeName || 'Route').replace('Route', '').trim());
      const routeSales = stats.map(r => r.totalSales || 0);
      const backgroundColors = stats.map(r => 
        (r.growthPct !== undefined && r.growthPct < -10) ? 'rgba(239, 68, 68, 0.8)' : (r.growthPct !== undefined && r.growthPct > 10) ? 'rgba(16, 185, 129, 0.8)' : 'rgba(59, 130, 246, 0.8)'
      );

      const ctx = canvas.getContext('2d');
      window.crmRouteChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: routeNames,
          datasets: [{
            label: 'Route Sales Volume (₹)',
            data: routeSales,
            backgroundColor: backgroundColors,
            borderRadius: 8,
            borderSkipped: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return ' Total Sales: ₹' + context.parsed.y.toLocaleString('en-IN');
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return '₹' + (value / 1000) + 'k';
                },
                font: { size: 10, weight: 'bold' }
              },
              grid: { color: 'rgba(226, 232, 240, 0.6)' }
            },
            x: {
              ticks: { font: { size: 10, weight: 'bold' } },
              grid: { display: false }
            }
          }
        }
      });
    }, 100);

    window.setAdminAnalyticsFilter = function(key, val) {
      if (key === 'agent') window.adminAnalyticsAgent = val;
      if (key === 'route') window.adminAnalyticsRoute = val;
      if (key === 'preset') window.adminAnalyticsPreset = val;
      if (key === 'customStart') window.adminAnalyticsCustomStart = val;
      if (key === 'customEnd') window.adminAnalyticsCustomEnd = val;
      renderAnalyticsTab(container);
    };

    window.resetAdminAnalyticsFilters = function() {
      window.adminAnalyticsAgent = "ALL";
      window.adminAnalyticsRoute = "ALL";
      window.adminAnalyticsPreset = "ALL";
      window.adminAnalyticsCustomStart = "";
      window.adminAnalyticsCustomEnd = "";
      renderAnalyticsTab(container);
    };

    if (window.lucide) lucide.createIcons();
  }
// 7. SALARY & INCENTIVES PLATFORM
  // ==========================================
  function renderSalaryTab(container) {
    const statements = state.getSalaryStatements();
    const config = state.salaryConfig;

    container.innerHTML = `
      <div class="space-y-6">
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="hover:text-blue-600 cursor-pointer flex items-center gap-1" onclick="window.switchAdminTab('inventory')">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Compensation & Payroll</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Staff Salary & Incentive Platform</h2>
            <p class="text-xs text-slate-500 mt-0.5">Automated incentive tiers, sales target thresholds, and monthly gross payroll calculation</p>
          </div>

          <button onclick="window.openSalaryConfigModal()"
            class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-2 transition-all">
            <i data-lucide="sliders" class="w-4 h-4"></i>
            <span>Configure Incentive Tiers & Base Pay</span>
          </button>
        </div>

        <!-- Payroll KPI Overview -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div class="bg-gradient-to-r from-emerald-700 to-teal-800 rounded-2xl p-5 text-white shadow-lg shadow-emerald-600/20">
            <span class="text-xs font-bold text-emerald-200 uppercase tracking-wider">Total Monthly Payroll</span>
            <div class="text-3xl font-black mt-2 font-mono">₹${statements.totalGrossPayout.toLocaleString('en-IN')}</div>
            <div class="text-xs text-emerald-100 mt-1">Base Salaries + Performance Bonuses</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Incentives Awarded</span>
            <div class="text-3xl font-black text-emerald-600 font-mono mt-2">₹${statements.totalIncentivePaid.toLocaleString('en-IN')}</div>
            <div class="text-xs text-slate-500 mt-1">Based on monthly sales targets achieved</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Top Tier Achiever</span>
            <div class="text-base font-black text-slate-900 mt-2">
              ${statements.agentStatements.find(a => a.earnedIncentive >= 15000) ? statements.agentStatements.find(a => a.earnedIncentive >= 15000).name : 'Target in Progress'}
            </div>
            <div class="text-xs text-amber-600 font-bold mt-1">Elite Performer (> ₹2,00,000)</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Staff On Payroll</span>
            <div class="text-3xl font-black text-slate-900 font-mono mt-2">${statements.agentStatements.length + statements.billingStatements.length} Staff</div>
            <div class="text-xs text-slate-500 mt-1">6 Sales Agents + 1 Billing Officer</div>
          </div>
        </div>

        <!-- Incentive Tiers Structure Banner -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <h4 class="font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
            <i data-lucide="award" class="w-4 h-4 text-amber-500"></i>
            <span>Active Performance Incentive Tiers Structure</span>
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            ${config.tiers.map((t, i) => `
              <div class="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between">
                <div>
                  <span class="text-[10px] font-black uppercase tracking-wider text-slate-500">Tier ${config.tiers.length - i}</span>
                  <div class="font-bold text-slate-900 text-sm mt-0.5">${t.label}</div>
                  <div class="text-xs text-slate-500 mt-1">Min Target: <b>₹${t.minSales.toLocaleString('en-IN')}</b></div>
                </div>
                <div class="mt-3 pt-2 border-t border-slate-200 font-mono font-bold text-emerald-600 text-sm">
                  +₹${t.incentiveAmount.toLocaleString('en-IN')} Payout
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Sales Reps Compensation Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
              <i data-lucide="users" class="w-4 h-4 text-blue-600"></i>
              <span>Sales Staff Monthly Compensation Breakdown</span>
            </h4>
            <span class="text-xs font-bold text-slate-500">${statements.agentStatements.length} Agents</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="bg-slate-50/80 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                  <th class="py-3 px-6">Salesman</th>
                  <th class="py-3 px-6">Base Salary</th>
                  <th class="py-3 px-6">Monthly Sales</th>
                  <th class="py-3 px-6">Incentive Tier Reached</th>
                  <th class="py-3 px-6">Earned Incentive</th>
                  <th class="py-3 px-6 text-right">Gross Monthly Pay</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${statements.agentStatements.map(st => `
                  <tr class="hover:bg-slate-50/60 transition-colors">
                    <td class="py-3.5 px-6">
                      <div class="font-bold text-slate-900">${st.name}</div>
                      <div class="text-[11px] text-slate-400 font-mono">${st.phone || st.username}</div>
                    </td>
                    <td class="py-3.5 px-6 font-mono text-slate-700">₹${st.baseSalary.toLocaleString('en-IN')}</td>
                    <td class="py-3.5 px-6 font-mono font-bold text-blue-700">₹${st.totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                    <td class="py-3.5 px-6">
                      ${st.matchedTier ? `
                        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <i data-lucide="check-circle" class="w-3 h-3 text-emerald-600"></i>
                          <span>${st.matchedTier.label}</span>
                        </span>
                      ` : `
                        <span class="text-slate-400 italic">Threshold not reached</span>
                      `}
                    </td>
                    <td class="py-3.5 px-6 font-mono font-bold text-emerald-600">
                      ${st.earnedIncentive > 0 ? `+₹${st.earnedIncentive.toLocaleString('en-IN')}` : '₹0'}
                    </td>
                    <td class="py-3.5 px-6 text-right font-mono font-black text-slate-900 text-sm">
                      ₹${st.grossSalary.toLocaleString('en-IN')}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Billing Desk Staff Compensation Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
              <i data-lucide="printer" class="w-4 h-4 text-purple-600"></i>
              <span>Operations & Billing Staff Compensation</span>
            </h4>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="bg-slate-50/80 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                  <th class="py-3 px-6">Staff Member</th>
                  <th class="py-3 px-6">Role</th>
                  <th class="py-3 px-6">Base Salary</th>
                  <th class="py-3 px-6 text-right">Gross Monthly Pay</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${statements.billingStatements.map(st => `
                  <tr class="hover:bg-slate-50/60 transition-colors">
                    <td class="py-3.5 px-6">
                      <div class="font-bold text-slate-900">${st.name}</div>
                      <div class="text-[11px] text-slate-400 font-mono">${st.phone || st.username}</div>
                    </td>
                    <td class="py-3.5 px-6">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700">Billing Officer</span>
                    </td>
                    <td class="py-3.5 px-6 font-mono text-slate-700">₹${st.baseSalary.toLocaleString('en-IN')}</td>
                    <td class="py-3.5 px-6 text-right font-mono font-black text-slate-900 text-sm">
                      ₹${st.grossSalary.toLocaleString('en-IN')}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    window.openSalaryConfigModal = function() {
      const modal = document.getElementById("salaryConfigModal");
      if (modal) modal.classList.remove("hidden");
    };
  }

  // Initial render of current tab
  renderTabBody(currentTab);
};

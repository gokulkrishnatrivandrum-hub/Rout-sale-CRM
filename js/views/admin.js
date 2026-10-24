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

  let currentTab = window.adminCurrentTab || "inventory";
  let performancePeriod = window.adminPerfPeriod || "month";
  let isMobileSidebarOpen = window.adminMobileSidebarOpen || false;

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
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/25">
              <i data-lucide="shield-check" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="text-sm font-black text-white tracking-tight flex items-center gap-1.5">
                <span>Route Sales CRM</span>
              </div>
              <p class="text-[11px] text-slate-400 font-medium">Enterprise Suite v2.0</p>
            </div>
          </div>
          <button onclick="window.toggleAdminSidebar(false)" class="md:hidden text-slate-400 hover:text-white p-1">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Current User Profile Card in Sidebar -->
        <div class="p-4 mx-3 my-3 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-black text-sm shrink-0">
            ${user && user.fullName ? user.fullName.charAt(0).toUpperCase() : "A"}
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-white truncate">${user ? user.fullName : "Super Admin"}</div>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span class="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Super Admin</span>
            </div>
          </div>
        </div>

        <!-- Navigation Menu -->
        <div class="px-3 py-2 flex-1 overflow-y-auto space-y-6">
          <div>
            <div class="px-3 mb-2 text-[10px] font-black tracking-wider text-slate-400 uppercase">Operations & Inventory</div>
            <nav class="space-y-1">
              <button onclick="window.switchAdminTab('inventory')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${currentTab === 'inventory' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="package" class="w-4 h-4"></i>
                  <span>Product List & Stock</span>
                </div>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-black ${currentTab === 'inventory' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}">
                  ${state.products.length}
                </span>
              </button>

              <button onclick="window.switchAdminTab('reports')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${currentTab === 'reports' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="file-bar-chart" class="w-4 h-4"></i>
                  <span>Inflow & Reports</span>
                </div>
              </button>

              <button onclick="window.switchAdminTab('analytics')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${currentTab === 'analytics' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="line-chart" class="w-4 h-4"></i>
                  <span>Sales Intelligence & Analytics</span>
                </div>
                <span class="px-1.5 py-0.5 rounded text-[9px] font-black bg-blue-500/30 text-blue-200">
                  Deep-dive
                </span>
              </button>
            </nav>
          </div>

          <div>
            <div class="px-3 mb-2 text-[10px] font-black tracking-wider text-slate-400 uppercase">Field & Organization</div>
            <nav class="space-y-1">
              <button onclick="window.switchAdminTab('leaderboard')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${currentTab === 'leaderboard' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="trophy" class="w-4 h-4"></i>
                  <span>Staff Leaderboard</span>
                </div>
                <span class="text-amber-400 text-xs">★</span>
              </button>

              <button onclick="window.switchAdminTab('users')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${currentTab === 'users' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="users" class="w-4 h-4"></i>
                  <span>Staff Management</span>
                </div>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-black ${currentTab === 'users' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}">
                  ${state.users.length}
                </span>
              </button>

              <button onclick="window.switchAdminTab('routes')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${currentTab === 'routes' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="map-pin" class="w-4 h-4"></i>
                  <span>Routes & Outlets</span>
                </div>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-black ${currentTab === 'routes' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}">
                  ${state.routes.length}
                </span>
              </button>

              <button onclick="window.switchAdminTab('salary')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${currentTab === 'salary' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="wallet" class="w-4 h-4"></i>
                  <span>Salary & Incentives Platform</span>
                </div>
                <span class="px-1.5 py-0.5 rounded text-[9px] font-black bg-emerald-500/30 text-emerald-300">
                  Incentives
                </span>
              </button>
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
              <button onclick="window.toggleAdminSidebar(true)" 
                class="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
                <i data-lucide="menu" class="w-5 h-5"></i>
              </button>
              
              <!-- System Status Indicator -->
              <div class="hidden sm:flex items-center gap-2 text-xs text-slate-500">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200/60">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>System Online</span>
                </span>
                <span class="text-slate-300">•</span>
                <span class="font-medium">${new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>

            <!-- Top Right Action Controls -->
            <div class="flex items-center gap-2.5">
              <button onclick="window.openAddProductModal()"
                class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span>Add Product</span>
              </button>

              <button onclick="window.openAddShopModal()"
                class="hidden sm:flex px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-xs items-center gap-1.5 transition-all">
                <i data-lucide="store" class="w-4 h-4 text-blue-600"></i>
                <span>Add Store</span>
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

  window.switchAdminTab = function(tab) {
    window.adminCurrentTab = tab;
    window.toggleAdminSidebar(false);
    window.renderAdminView();
  };

  function renderTabBody(tab) {
    const tabContainer = document.getElementById("adminTabContent");
    if (!tabContainer) return;

    if (tab === "inventory") {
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
            <p class="text-xs text-slate-500 mt-0.5">Real-time revenue metrics, order volumes, and sales force rankings</p>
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
                  <h3 class="text-2xl font-black">${top ? top.name : "Sales Force Active"}</h3>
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
              <span>Leading performance across field retail operations</span>
              <span class="font-bold underline cursor-pointer" onclick="window.switchAdminTab('users')">Manage Staff →</span>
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
                <span>Sales Staff Rankings</span>
              </h3>
              <p class="text-xs text-slate-500 mt-0.5">Ranked by total booked sales volume and stores onboarded</p>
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
                  <th class="px-6 py-3.5 text-center">Orders</th>
                  <th class="px-6 py-3.5 text-center">Stores Visited</th>
                  <th class="px-6 py-3.5 text-center">New Stores</th>
                  <th class="px-6 py-3.5 text-center">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${perf.agentStats.map((agent, idx) => {
                  let rankBadge = `<span class="font-bold text-slate-400">#${idx + 1}</span>`;
                  if (idx === 0) rankBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg badge-gold text-xs font-black shadow-xs">🥇 1st</span>`;
                  if (idx === 1) rankBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg badge-silver text-xs font-black shadow-xs">🥈 2nd</span>`;
                  if (idx === 2) rankBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg badge-bronze text-xs font-black shadow-xs">🥉 3rd</span>`;

                  return `
                    <tr class="hover:bg-slate-50/80 transition-colors ${idx === 0 ? 'bg-amber-50/20' : ''}">
                      <td class="px-6 py-4">${rankBadge}</td>
                      <td class="px-6 py-4">
                        <div class="font-bold text-slate-900">${agent.name}</div>
                        <div class="text-xs text-slate-400 font-mono">ID: ${agent.username} • ${agent.phone}</div>
                      </td>
                      <td class="px-6 py-4 text-right font-black text-slate-900 text-base font-mono">
                        ₹${agent.totalSales.toLocaleString('en-IN')}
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
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${agent.isActive ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20' : 'bg-red-50 text-red-700 ring-1 ring-red-600/20'}">
                          ${agent.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- ================= BILLING & ACCOUNTS STAFF ================= -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div>
              <h3 class="font-bold text-slate-900 text-base flex items-center gap-2">
                <i data-lucide="receipt" class="w-5 h-5 text-purple-600"></i>
                <span>Billing & Accounts Specialists</span>
              </h3>
              <p class="text-xs text-slate-500 mt-0.5">Office staff monitoring queues, invoices, and POS thermal printing</p>
            </div>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200/60">
              ${perf.billingStats.length} Specialists
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50/70 text-slate-500 text-xs font-semibold border-b border-slate-100">
                <tr>
                  <th class="px-6 py-3.5">Staff Name</th>
                  <th class="px-6 py-3.5">User ID</th>
                  <th class="px-6 py-3.5">Contact</th>
                  <th class="px-6 py-3.5 text-center">Primary Responsibility</th>
                  <th class="px-6 py-3.5 text-center">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${perf.billingStats.map(staff => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-4 font-bold text-slate-900">${staff.name}</td>
                    <td class="px-6 py-4 text-slate-600 font-mono text-xs">${staff.username}</td>
                    <td class="px-6 py-4 text-slate-600 text-xs">${staff.phone || 'N/A'}</td>
                    <td class="px-6 py-4 text-center">
                      <span class="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-semibold border border-purple-200/60">
                        Invoicing & Thermal Printing
                      </span>
                    </td>
                    <td class="px-6 py-4 text-center">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${staff.isActive ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20' : 'bg-red-50 text-red-700 ring-1 ring-red-600/20'}">
                        ${staff.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                  </tr>
                `).join('')}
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
            <p class="text-xs text-slate-500 mt-0.5">Provision user credentials and manage roles for sales reps and billing desks</p>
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
                <input type="text" id="newStaffName" required placeholder="e.g. David Miller"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none">
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Username (Login ID) *</label>
                <input type="text" id="newStaffUsername" required placeholder="e.g. david_sales"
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
                <input type="tel" id="newStaffPhone" placeholder="e.g. +1 555-0188"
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
            <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 class="font-bold text-slate-900 text-base">Active Staff Directory</h3>
                <p class="text-xs text-slate-500">Enable, disable, or review staff permissions</p>
              </div>
              <span class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                Total: ${state.users.length} Users
              </span>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm">
                <thead class="bg-slate-50/70 text-slate-500 text-xs font-semibold border-b border-slate-100">
                  <tr>
                    <th class="px-6 py-3.5">Employee</th>
                    <th class="px-6 py-3.5">User ID</th>
                    <th class="px-6 py-3.5">Role</th>
                    <th class="px-6 py-3.5">Contact</th>
                    <th class="px-6 py-3.5 text-center">Account Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${state.users.map(u => `
                    <tr class="hover:bg-slate-50/80 transition-colors">
                      <td class="px-6 py-4">
                        <div class="font-bold text-slate-900">${u.fullName}</div>
                        <div class="text-[11px] text-slate-400">Created: ${u.createdAt || 'N/A'}</div>
                      </td>
                      <td class="px-6 py-4 font-mono text-xs text-slate-700 font-semibold">${u.username}</td>
                      <td class="px-6 py-4">
                        ${u.role === 'SUPER_ADMIN' ? '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">Super Admin</span>' :
                          u.role === 'FIELD_AGENT' ? '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">Field Sales</span>' :
                          '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-800 border border-purple-200">Billing & Accounts</span>'}
                      </td>
                      <td class="px-6 py-4 text-slate-600 text-xs font-mono">${u.phone || 'N/A'}</td>
                      <td class="px-6 py-4 text-center">
                        ${u.role === 'SUPER_ADMIN' ? '<span class="text-xs text-slate-400 font-semibold">Master Admin</span>' : `
                          <button onclick="window.toggleStaffStatus('${u.id}')" 
                            class="px-3 py-1 rounded-xl text-xs font-bold border transition-all ${u.isActive ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200' : 'border-red-200 bg-red-50 text-red-700 hover:bg-emerald-50 hover:text-emerald-700'}">
                            ${u.isActive ? 'Active (Disable)' : 'Disabled (Enable)'}
                          </button>
                        `}
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    `;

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
  // 3. PRODUCT LIST & LIVE STOCK TAB (Kotez Style)
  // ==========================================
  function renderInventoryTab(container) {
    const searchTerm = (window.productSearchTerm || "").toLowerCase().trim();
    const filterCat = window.productFilterCategory || "ALL";
    const filterStatus = window.productFilterStatus || "ALL"; // 'ALL', 'IN_STOCK', 'LOW_STOCK', 'SHORTAGE'
    const dateRange = window.productDateRange || "Last month";
    const currency = window.productCurrency || "$"; // '$' or '₹'
    const selectedIds = window.selectedProductIds || new Set();

    const warehouse = state.getWarehouseMetrics();
    const rejections = state.getRejectionsSummary();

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

    const totalRej = rejections.total || 210;
    const webRej = (rejections.segments.find(s => s.channel === "Website") || {}).count || 100;
    const ebayRej = (rejections.segments.find(s => s.channel === "Ebay") || {}).count || 50;
    const amzRej = (rejections.segments.find(s => s.channel === "Amazon") || {}).count || 60;

    const webPct = Math.round((webRej / totalRej) * 100);
    const ebayPct = Math.round((ebayRej / totalRej) * 100);
    const amzPct = Math.max(0, 100 - webPct - ebayPct);

    const formatPrice = (val) => {
      const num = parseFloat(val) || 0;
      if (currency === "$") {
        return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      } else {
        return `₹${num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      }
    };

    const getProductIcon = (iconName, category) => {
      if (iconName === "wind") return '<i data-lucide="wind" class="w-5 h-5 text-teal-600"></i>';
      if (iconName === "tv") return '<i data-lucide="tv" class="w-5 h-5 text-indigo-600"></i>';
      if (iconName === "video") return '<i data-lucide="video" class="w-5 h-5 text-blue-600"></i>';
      if (iconName === "zap") return '<i data-lucide="zap" class="w-5 h-5 text-amber-500"></i>';
      if (iconName === "lamp") return '<i data-lucide="lamp" class="w-5 h-5 text-sky-600"></i>';
      if (iconName === "mic") return '<i data-lucide="mic" class="w-5 h-5 text-purple-600"></i>';
      if (iconName === "cpu") return '<i data-lucide="cpu" class="w-5 h-5 text-cyan-600"></i>';
      if (iconName === "armchair") return '<i data-lucide="armchair" class="w-5 h-5 text-emerald-600"></i>';
      if (iconName === "boxes") return '<i data-lucide="boxes" class="w-5 h-5 text-amber-600"></i>';
      if (iconName === "cookie") return '<i data-lucide="cookie" class="w-5 h-5 text-orange-500"></i>';
      if (iconName === "utensils") return '<i data-lucide="utensils" class="w-5 h-5 text-emerald-600"></i>';
      if (category === "Electronic") return '<i data-lucide="cpu" class="w-5 h-5 text-blue-600"></i>';
      if (category === "Home Living") return '<i data-lucide="sofa" class="w-5 h-5 text-teal-600"></i>';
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
              <span class="font-bold text-slate-800">Product</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Product List</h2>
            <p class="text-xs text-slate-500 mt-0.5">Real-time insights on sales performance and stock status</p>
          </div>

          <!-- Top Search & Controls -->
          <div class="flex flex-wrap items-center gap-2.5">
            <!-- Search with ⌘F Badge -->
            <div class="relative flex items-center">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none"></i>
              <input type="text" id="productSearchInput" value="${searchTerm}"
                oninput="window.setProductSearch(this.value)"
                placeholder="Search"
                class="pl-9 pr-12 py-2 w-48 sm:w-64 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
              <kbd class="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-400 bg-slate-100 border border-slate-200 rounded absolute right-2.5 pointer-events-none">⌘F</kbd>
            </div>

            <!-- Date Range Selector -->
            <div class="relative">
              <select onchange="window.setProductDateRange(this.value)"
                class="appearance-none pl-3.5 pr-8 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 shadow-xs focus:outline-none cursor-pointer">
                <option value="Last month" ${dateRange === 'Last month' ? 'selected' : ''}>Last month</option>
                <option value="This month" ${dateRange === 'This month' ? 'selected' : ''}>This month</option>
                <option value="This year" ${dateRange === 'This year' ? 'selected' : ''}>This year</option>
                <option value="All time" ${dateRange === 'All time' ? 'selected' : ''}>All time</option>
              </select>
              <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-3 pointer-events-none"></i>
            </div>

            <!-- Currency Toggle -->
            <button onclick="window.toggleProductCurrency()" title="Toggle USD ($) / INR (₹)"
              class="px-2.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-xs flex items-center gap-1 transition-all">
              <span class="${currency === '$' ? 'text-blue-600 font-black' : 'text-slate-400'}">$</span>
              <span class="text-slate-300">/</span>
              <span class="${currency === '₹' ? 'text-emerald-600 font-black' : 'text-slate-400'}">₹</span>
            </button>

            <!-- Add Product Modal Trigger -->
            <button onclick="window.openAddProductModal()"
              class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all">
              <i data-lucide="plus" class="w-4 h-4"></i>
              <span>Add Product</span>
            </button>
          </div>
        </div>

        <!-- ================= TOP INSIGHTS CARDS (KOTEZ LAYOUT) ================= -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Card 1: Products Breakdown (Col 8) -->
          <div class="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-2 mb-4 text-slate-800 font-bold text-sm">
                <i data-lucide="bar-chart-3" class="w-4 h-4 text-slate-600"></i>
                <span>Products Breakdown</span>
              </div>

              <!-- Categories Breakdown Row -->
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-1">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shrink-0">
                    <i data-lucide="sofa" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <div class="text-base sm:text-lg font-black text-slate-900 leading-tight">
                      ${(warehouse.homeLivingCount || 13250).toLocaleString('en-US')} <span class="text-xs font-normal text-slate-500">(Items)</span>
                    </div>
                    <div class="text-xs text-slate-500 font-medium mt-0.5">Home Living</div>
                  </div>
                </div>

                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                    <i data-lucide="lamp" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <div class="text-base sm:text-lg font-black text-slate-900 leading-tight">
                      ${(warehouse.electronicCount || 24112).toLocaleString('en-US')} <span class="text-xs font-normal text-slate-500">(Items)</span>
                    </div>
                    <div class="text-xs text-slate-500 font-medium mt-0.5">Electronic</div>
                  </div>
                </div>

                <div class="hidden sm:flex items-center gap-3">
                  <div class="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                    <i data-lucide="layers" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <div class="text-base sm:text-lg font-black text-slate-900 leading-tight">
                      ${categories.length} <span class="text-xs font-normal text-slate-500">Categories</span>
                    </div>
                    <div class="text-xs text-slate-500 font-medium mt-0.5">Active Catalog</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Warehouse Capacity Tracker -->
            <div class="pt-6 mt-4 border-t border-slate-100">
              <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs mb-2 gap-1">
                <div>
                  <span class="text-sm font-black text-slate-900">${(warehouse.totalItems || 37362).toLocaleString('en-US')}</span>
                  <span class="text-slate-500 font-medium">(Total Items In Warehouse)</span>
                </div>
                <div class="text-xs font-semibold text-slate-500">
                  <span class="text-teal-700 font-bold">${warehouse.usedPercentage}%</span> used of 100% capacity
                </div>
              </div>

              <!-- Progress Bar -->
              <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/60 shadow-inner">
                <div class="h-full rounded-full bg-gradient-to-r from-teal-400 via-teal-500 to-cyan-600 transition-all duration-700"
                  style="width: ${warehouse.usedPercentage}%"></div>
              </div>
            </div>
          </div>

          <!-- Card 2: Rejection Items (Col 4) -->
          <div class="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <h3 class="text-lg font-black text-slate-900 tracking-tight">${totalRej} Rejection Items</h3>
                <button onclick="window.openLogRejectionModal()" title="Log a return or rejection"
                  class="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 transition-colors">
                  <i data-lucide="plus-circle" class="w-3.5 h-3.5"></i>
                  <span>Log Return</span>
                </button>
              </div>

              <!-- Segmented Multi-Color Bar -->
              <div class="w-full h-3.5 rounded-full flex overflow-hidden bg-slate-100 border border-slate-200/60 shadow-inner my-4">
                <div style="width: ${webPct}%" class="bg-teal-400 h-full transition-all" title="Website: ${webRej} (${webPct}%)"></div>
                <div style="width: ${ebayPct}%" class="bg-sky-500 h-full transition-all" title="Ebay: ${ebayRej} (${ebayPct}%)"></div>
                <div style="width: ${amzPct}%" class="bg-teal-900 h-full transition-all" title="Amazon: ${amzRej} (${amzPct}%)"></div>
              </div>
            </div>

            <!-- Breakdown Legends & Counts -->
            <div class="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
              <div>
                <div class="flex items-center gap-1.5 text-xs text-slate-600 font-semibold mb-1">
                  <span class="w-2.5 h-2.5 rounded-sm bg-teal-400 shrink-0"></span>
                  <span class="truncate">Website</span>
                </div>
                <div class="text-base font-black text-slate-900">${webRej}</div>
                <div class="text-[10px] text-slate-400 font-medium">Total Items</div>
              </div>

              <div>
                <div class="flex items-center gap-1.5 text-xs text-slate-600 font-semibold mb-1">
                  <span class="w-2.5 h-2.5 rounded-sm bg-sky-500 shrink-0"></span>
                  <span class="truncate">Ebay</span>
                </div>
                <div class="text-base font-black text-slate-900">${ebayRej}</div>
                <div class="text-[10px] text-slate-400 font-medium">Total Items</div>
              </div>

              <div>
                <div class="flex items-center gap-1.5 text-xs text-slate-600 font-semibold mb-1">
                  <span class="w-2.5 h-2.5 rounded-sm bg-teal-900 shrink-0"></span>
                  <span class="truncate">Amazon</span>
                </div>
                <div class="text-base font-black text-slate-900">${amzRej}</div>
                <div class="text-[10px] text-slate-400 font-medium">Total Items</div>
              </div>
            </div>
          </div>

        </div>

        <!-- ================= MAIN SALES RECAP & PRODUCT LIST TABLE ================= -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          
          <!-- Table Header Bar -->
          <div class="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div class="flex items-center gap-2">
              <i data-lucide="shopping-cart" class="w-5 h-5 text-slate-700"></i>
              <h3 class="font-bold text-slate-900 text-base">Sales Recap</h3>
              <span class="text-xs text-slate-400 font-medium ml-1">(${filteredProducts.length} items)</span>
            </div>

            <div class="flex items-center gap-2">
              <!-- Export to CSV -->
              <button onclick="window.exportProductsToCSV()" title="Export CSV / Excel"
                class="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shadow-xs transition-all flex items-center justify-center">
                <i data-lucide="download" class="w-4 h-4"></i>
              </button>

              <!-- Reset Filters -->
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

              <!-- Filter Dropdown -->
              <div class="relative">
                <select onchange="window.setProductFilterStatus(this.value)"
                  class="appearance-none pl-3.5 pr-8 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 shadow-xs focus:outline-none cursor-pointer">
                  <option value="ALL" ${filterStatus === 'ALL' ? 'selected' : ''}>All Status</option>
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
                      ${selectedIds.size > 0 && selectedIds.size === filteredProducts.length ? 'checked' : ''}>
                  </th>
                  <th class="px-4 py-3.5">Product</th>
                  <th class="px-4 py-3.5">ID</th>
                  <th class="px-4 py-3.5">Distributor</th>
                  <th class="px-4 py-3.5 text-left">Qty</th>
                  <th class="px-4 py-3.5 text-left">Fix Price</th>
                  <th class="px-6 py-3.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filteredProducts.length > 0 ? filteredProducts.map(p => {
                  const isOutOfStock = p.currentStock <= 0;
                  const isLowStock = !isOutOfStock && p.currentStock <= (p.minAlertLevel || 10);
                  const isChecked = selectedIds.has(p.id);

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
                            <div class="text-[11px] text-slate-400 mt-0.5">${p.category || 'General'} • ${p.unit || 'Pcs'}</div>
                          </div>
                        </div>
                      </td>

                      <td class="px-4 py-4 text-xs font-mono font-medium text-slate-500">
                        ${p.sku || p.id}
                      </td>

                      <td class="px-4 py-4 text-xs font-semibold text-slate-700">
                        ${p.distributor || 'General Supply'}
                      </td>

                      <td class="px-4 py-4 text-left">
                        <div class="flex items-center gap-2">
                          <span class="font-bold font-mono text-sm ${isOutOfStock ? 'text-red-600' : isLowStock ? 'text-amber-600' : 'text-slate-900'}">
                            ${(p.currentStock || 0).toLocaleString()}
                          </span>
                          ${isOutOfStock ? `
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-700 ring-1 ring-red-600/20">
                              Out of Stock
                            </span>
                          ` : isLowStock ? `
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 ring-1 ring-amber-600/20">
                              Low Stock
                            </span>
                          ` : `
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20">
                              In Stock
                            </span>
                          `}
                        </div>
                      </td>

                      <td class="px-4 py-4 text-left font-black text-slate-900 font-mono text-sm">
                        ${formatPrice(p.price)}
                      </td>

                      <td class="px-6 py-4 text-center">
                        <div class="flex items-center justify-center gap-1.5">
                          <button onclick="window.openRestockModal('${p.id}', '${p.name}', '${p.unit}')"
                            class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition-all border border-emerald-200/60"
                            title="Restock Inventory">
                            + Restock
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('') : `
                  <tr>
                    <td colspan="7" class="px-6 py-12 text-center text-slate-400 text-xs">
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
    window.setProductSearch = function(val) {
      window.productSearchTerm = val;
      renderInventoryTab(container);
    };

    window.setProductFilterCategory = function(cat) {
      window.productFilterCategory = cat;
      renderInventoryTab(container);
    };

    window.setProductFilterStatus = function(status) {
      window.productFilterStatus = status;
      renderInventoryTab(container);
    };

    window.setProductDateRange = function(range) {
      window.productDateRange = range;
      renderInventoryTab(container);
    };

    window.toggleProductCurrency = function() {
      window.productCurrency = (window.productCurrency === "$") ? "₹" : "$";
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

      let csv = "ID,Product Name,Category,Distributor,Quantity,Price\n";
      list.forEach(p => {
        const cleanName = `"${(p.name || '').replace(/"/g, '""')}"`;
        const sku = `"${p.sku || p.id}"`;
        const cat = `"${p.category || ''}"`;
        const dist = `"${p.distributor || ''}"`;
        const qty = p.currentStock || 0;
        const price = p.price || 0;
        csv += `${sku},${cleanName},${cat},${dist},${qty},${price}\n`;
      });

      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `product_sales_recap_${new Date().toISOString().split("T")[0]}.csv`;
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

  // ==========================================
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
  // 5. ROUTES & STORES MANAGEMENT TAB
  // ==========================================
  function renderRoutesTab(container) {
    const totalShops = state.shops.length;
    const gpsShops = state.shops.filter(s => s.latitude && s.longitude).length;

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
              <span class="font-bold text-slate-800">Routes</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Routes & Retail Outlets</h2>
            <p class="text-xs text-slate-500 mt-0.5">Manage delivery zones, territory mapping, and client store locations</p>
          </div>

          <!-- Quick Metrics Pills -->
          <div class="flex items-center gap-3">
            <span class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
              🗺️ ${state.routes.length} Active Routes
            </span>
            <span class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
              🏬 ${totalShops} Registered Stores
            </span>
            <span class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-emerald-700 shadow-xs">
              📍 ${gpsShops} GPS Tagged
            </span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- Add Route Form (4 Cols) -->
          <div class="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs h-fit">
            <h3 class="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <i data-lucide="map-pin" class="w-5 h-5 text-blue-600"></i>
              <span>Create New Route</span>
            </h3>
            <p class="text-xs text-slate-500 mb-5">Define delivery zones for field sales agents</p>

            <form id="createRouteForm" class="space-y-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Route Name *</label>
                <input type="text" id="newRouteName" required placeholder="e.g. North City Distribution Route"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none">
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Areas Covered</label>
                <textarea id="newRouteArea" rows="3" placeholder="e.g. Downtown, Central Market, West End Avenue"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"></textarea>
              </div>

              <button type="submit"
                class="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span>Save New Route</span>
              </button>
            </form>
          </div>

          <!-- Routes & Shops Cards (8 Cols) -->
          <div class="lg:col-span-8 space-y-4">
            ${state.routes.map(r => {
              const shopsInRoute = state.shops.filter(s => s.routeId === r.id);
              return `
                <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                  <div class="px-6 py-4 bg-slate-50/60 border-b border-slate-100 flex justify-between items-center">
                    <div>
                      <h4 class="font-bold text-slate-900 text-base flex items-center gap-2">
                        <i data-lucide="navigation" class="w-4 h-4 text-blue-600"></i>
                        <span>${r.name}</span>
                      </h4>
                      <p class="text-xs text-slate-500 mt-0.5">${r.area || 'No areas specified'}</p>
                    </div>
                    <span class="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200/60">
                      ${shopsInRoute.length} Stores
                    </span>
                  </div>

                  <div class="p-4">
                    ${shopsInRoute.length > 0 ? `
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        ${shopsInRoute.map(s => `
                          <div class="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-all">
                            <div class="font-bold text-slate-900 text-sm">${s.name}</div>
                            <div class="text-xs text-slate-500 mt-0.5">Manager: ${s.ownerName || 'N/A'} • Phone: ${s.phone || 'N/A'}</div>
                            <div class="text-xs text-slate-400 mt-1 flex items-center gap-1">
                              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-red-500 shrink-0"></i>
                              <span class="truncate">${s.address || 'No physical address'}</span>
                            </div>
                            ${s.latitude ? `
                              <div class="mt-2 flex items-center justify-between text-[11px] pt-2 border-t border-slate-200/60">
                                <span class="text-emerald-700 font-mono font-bold">GPS: ${s.latitude.toFixed(4)}, ${s.longitude.toFixed(4)}</span>
                                <a href="https://www.google.com/maps?q=${s.latitude},${s.longitude}" target="_blank"
                                  class="text-blue-600 font-bold hover:underline flex items-center gap-0.5">
                                  <span>Map</span>
                                  <i data-lucide="external-link" class="w-3 h-3"></i>
                                </a>
                              </div>
                            ` : ''}
                          </div>
                        `).join('')}
                      </div>
                    ` : `
                      <p class="text-xs text-slate-400 py-4 text-center">No retail outlets assigned to this route yet.</p>
                    `}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

        </div>

      </div>
    `;

    document.getElementById("createRouteForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      await state.createRoute({
        name: document.getElementById("newRouteName").value,
        area: document.getElementById("newRouteArea").value
      });
      window.showToast("New route created successfully!");
      renderRoutesTab(container);
    });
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
  // 6. ANALYTICS & SALES INTELLIGENCE TAB
  // ==========================================
  function renderAnalyticsTab(container) {
    const filterAgent = window.adminAnalyticsAgent || "ALL";
    const filterRoute = window.adminAnalyticsRoute || "ALL";
    const filterDatePreset = window.adminAnalyticsPreset || "ALL"; // 'ALL', 'TODAY', 'YESTERDAY', 'CUSTOM'
    const customStart = window.adminAnalyticsCustomStart || "";
    const customEnd = window.adminAnalyticsCustomEnd || "";

    const todayStr = new Date().toISOString().split("T")[0];
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterdayStr = yesterdayDate.toISOString().split("T")[0];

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
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Enterprise Sales Intelligence & Filter Desk</h2>
            <p class="text-xs text-slate-500 mt-0.5">Filter sales by employee, route, single dates (Today, Yesterday) or date ranges</p>
          </div>

          <button onclick="window.reloadCRMData()"
            class="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-2 transition-all">
            <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
            <span>Reload Test Dataset</span>
          </button>
        </div>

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

        <!-- KPI Metric Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div class="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20">
            <span class="text-xs font-bold text-blue-200 uppercase tracking-wider">Filtered Revenue</span>
            <div class="text-3xl font-black mt-2 font-mono">₹${data.totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-blue-100 mt-2">${data.ordersCount} Qualifying Invoices</div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Average Ticket Size</span>
            <div class="text-3xl font-black text-slate-900 font-mono mt-2">
              ₹${data.ordersCount > 0 ? (data.totalSales / data.ordersCount).toFixed(2) : '0.00'}
            </div>
            <div class="text-xs text-slate-500 mt-2">Revenue per booked customer outlet</div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Tax (GST Collected)</span>
            <div class="text-3xl font-black text-emerald-600 font-mono mt-2">₹${data.totalGst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-xs text-slate-500 mt-2">Aggregated across GST registered invoices</div>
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
  }

  // ==========================================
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

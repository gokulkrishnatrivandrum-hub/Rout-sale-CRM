/**
 * Billing & Accounts Staff View (Office Billing & Accounts Desk)
 * - Complete FMCG Food & Cleaning Products Integration
 * - Active Orders Queue excluding cancelled orders with instant deletion & stock rollback
 * - Van Loading Sheet (വാഹനം ലോഡിംഗ് ലിസ്റ്റ്) with consolidated items & PDF export
 * - Route Batch Invoicing with PDF and Page-by-Page printing
 * - Salesman tracking with Discount tracking, Monthly PDF Statement & Attendance Calendar
 * - Batch Action Bar for multi-select print and PDF download
 * - Dual printing (Thermal & A4) and direct PDF downloads
 */

window.renderBillingView = function() {
  const container = document.getElementById("mainContent");
  const state = window.appState;
  const user = state.currentUser;

  // View tabs: 'sales_bill', 'sales_register', 'queue', 'van_loading', 'route_batch', 'payment_vouchers', 'receipt_vouchers', 'route_customer_bills', 'area_item_report', 'stock_report', 'salesmen', 'today_live'
  let activeTab = window.billingActiveTab || "sales_bill";
  let filterStatus = window.billingFilterStatus || "ALL"; // 'ALL', 'PENDING', 'BILLED', 'SHORTAGE', 'CANCELLED'
  let selectedRouteId = window.billingSelectedRouteId || "ALL";
  let selectedAgentId = window.billingSelectedAgentId || "ALL";
  let selectedDateFilter = window.billingSelectedDate || "ALL"; // 'ALL' or 'YYYY-MM-DD'
  let selectedOrderId = window.billingSelectedOrderId || null;
  let isMobileSidebarOpen = window.billingMobileSidebarOpen || false;
  let vanDate = window.billingVanDate || "2026-10-24";
  if (!window.selectedOrderIds) window.selectedOrderIds = new Set();
  if (!window.billingGstOverrides) window.billingGstOverrides = {};
  let selectedOrderIds = window.selectedOrderIds;

  const getOrderDateStr = (o) => o.invoiceDate || (o.createdAt ? o.createdAt.split("T")[0] : "");
  const todayIsoStr = new Date().toISOString().split("T")[0];

  function getGstOptsForOrder(ord) {
    if (!ord) return null;
    const ov = window.billingGstOverrides && window.billingGstOverrides[ord.id];
    if (ov) return ov;
    return {
      withGst: Boolean(ord.isGst),
      gstRate: ord.gstRate || 18,
      gstNumber: ord.gstNumber || "32AABCS1429B1Z5"
    };
  }

  function buildCalendarDateStats() {
    const map = {};
    // Always include Today
    map[todayIsoStr] = { date: todayIsoStr, total: 0, pending: 0, billed: 0, shortage: 0 };
    // Include all dates that have orders
    state.orders.forEach(o => {
      if (o.status === "CANCELLED") return;
      const d = getOrderDateStr(o);
      if (!d) return;
      if (!map[d]) map[d] = { date: d, total: 0, pending: 0, billed: 0, shortage: 0 };
      map[d].total++;
      if (o.status === "PENDING") map[d].pending++;
      if (o.status === "BILLED") map[d].billed++;
      if (o.hasShortageItems) map[d].shortage++;
    });
    return Object.values(map).sort((a, b) => b.date.localeCompare(a.date));
  }

  // Fresh query helper (eliminates stale closure bugs across filter/select/date actions)
  function computeQueueData() {
    const fStatus = window.billingFilterStatus || "ALL";
    const fRoute = window.billingSelectedRouteId || "ALL";
    const fAgent = window.billingSelectedAgentId || "ALL";
    const fDate = window.billingSelectedDate || "ALL";

    const allNonCancelled = state.orders.filter(o => o.status !== "CANCELLED");
    const routeAgentDateOrders = state.orders.filter(o => {
      if (fDate !== "ALL" && getOrderDateStr(o) !== fDate) return false;
      if (fRoute !== "ALL" && o.routeId !== fRoute) return false;
      if (fAgent !== "ALL" && o.agentId !== fAgent) return false;
      return true;
    });
    const activeRA = routeAgentDateOrders.filter(o => o.status !== "CANCELLED");
    const pCount = activeRA.filter(o => o.status === "PENDING").length;
    const sCount = activeRA.filter(o => o.hasShortageItems).length;
    const bCount = activeRA.filter(o => o.status === "BILLED").length;
    const cCount = routeAgentDateOrders.filter(o => o.status === "CANCELLED").length;

    const list = routeAgentDateOrders.filter(ord => {
      if (fStatus === "CANCELLED") return ord.status === "CANCELLED";
      if (ord.status === "CANCELLED") return false;
      if (fStatus === "PENDING") return ord.status === "PENDING";
      if (fStatus === "BILLED") return ord.status === "BILLED";
      if (fStatus === "SHORTAGE") return Boolean(ord.hasShortageItems);
      return true;
    });

    let curId = window.billingSelectedOrderId;
    if (!curId || !list.some(o => o.id === curId)) {
      curId = list.length > 0 ? list[0].id : null;
      window.billingSelectedOrderId = curId;
    }
    selectedOrderId = curId;
    const curOrder = curId ? state.orders.find(o => o.id === curId) : null;

    return {
      fStatus, fRoute, fAgent, fDate,
      allNonCancelled,
      activeCount: activeRA.length,
      pCount, sCount, bCount, cCount,
      list,
      curOrder
    };
  }

  // Initial summary for header/sidebar badges
  const activeOrders = state.orders.filter(o => o.status !== "CANCELLED");
  const pendingCount = activeOrders.filter(o => o.status === "PENDING").length;
  const shortageCount = activeOrders.filter(o => o.hasShortageItems).length;
  const billedCount = activeOrders.filter(o => o.status === "BILLED").length;
  let selectedOrder = state.orders.find(o => o.id === selectedOrderId);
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
              <div class="text-sm font-black text-white tracking-tight">Spanish Trading</div>
              <p class="text-[11px] text-purple-300 font-medium">Billing & Dispatch Desk</p>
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
        <div id="billingSidebarNav" class="px-3 py-2 flex-1 overflow-y-auto space-y-5">
          <div>
            <div class="px-3 mb-1.5 text-[10px] font-black tracking-wider text-slate-400 uppercase">Billing & Vouchers</div>
            <nav class="space-y-1">
              <button onclick="window.switchBillingTab('sales_bill')"
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'sales_bill' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="file-plus-2" class="w-4 h-4"></i><span>Sales Bill (New)</span></div>
              </button>

              <button onclick="window.switchBillingTab('sales_register')"
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'sales_register' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="receipt" class="w-4 h-4"></i><span>Sales Register</span></div>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-black ${activeTab === 'sales_register' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}">${activeOrders.length}</span>
              </button>

              <button onclick="window.switchBillingTab('payment_vouchers')"
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'payment_vouchers' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="arrow-up-circle" class="w-4 h-4"></i><span>Payment Vouchers</span></div>
              </button>

              <button onclick="window.switchBillingTab('receipt_vouchers')"
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'receipt_vouchers' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="arrow-down-circle" class="w-4 h-4"></i><span>Receipt Vouchers</span></div>
              </button>
            </nav>
          </div>

          <div>
            <div class="px-3 mb-1.5 text-[10px] font-black tracking-wider text-slate-400 uppercase">Dispatch & Queue</div>
            <nav class="space-y-1">
              <button onclick="window.switchBillingTab('queue')" 
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'queue' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="layers" class="w-4 h-4"></i><span>Active Orders Queue</span></div>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-black ${activeTab === 'queue' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}">${pendingCount}</span>
              </button>

              <button onclick="window.switchBillingTab('van_loading')" 
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'van_loading' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="truck" class="w-4 h-4"></i><span>Van Loading Sheet</span></div>
              </button>

              <button onclick="window.switchBillingTab('route_batch')" 
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'route_batch' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="printer" class="w-4 h-4"></i><span>Route Batch Invoicing</span></div>
              </button>

              <button onclick="window.switchBillingTab('route_customer_bills')"
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'route_customer_bills' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="clipboard-list" class="w-4 h-4"></i><span>Route Customer Bills</span></div>
              </button>

              <button onclick="window.switchBillingTab('area_item_report')"
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'area_item_report' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="bar-chart-3" class="w-4 h-4"></i><span>Area Wise Item Report</span></div>
              </button>

              <button onclick="window.switchBillingTab('stock_report')"
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'stock_report' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="boxes" class="w-4 h-4"></i><span>Stock Report</span></div>
              </button>

              <button onclick="window.switchBillingTab('salesmen')" 
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'salesmen' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="users" class="w-4 h-4"></i><span>Salesman Dashboards</span></div>
              </button>

              <button onclick="window.switchBillingTab('today_live')" 
                class="w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'today_live' ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5"><i data-lucide="activity" class="w-4 h-4"></i><span>Today's Live Sales</span></div>
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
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
              <button onclick="window.toggleBillingSidebar(true)" 
                class="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
                <i data-lucide="menu" class="w-5 h-5"></i>
              </button>

              ${window.ERP ? window.ERP.renderQuickSearchBar(window.switchBillingTab) : `
              <div class="flex items-center gap-2 text-xs text-slate-500">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 font-semibold border border-purple-200/60">
                  <span class="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>
                  <span>POS Terminal Active</span>
                </span>
              </div>`}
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
      <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-2 py-2 flex justify-around items-center text-slate-400 shadow-2xl">
        <button onclick="window.switchBillingTab('queue')" class="flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${activeTab === 'queue' ? 'text-purple-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="layers" class="w-4 h-4"></i>
          <span class="text-[9px]">Queue</span>
        </button>

        <button onclick="window.switchBillingTab('van_loading')" class="flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${activeTab === 'van_loading' ? 'text-purple-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="truck" class="w-4 h-4"></i>
          <span class="text-[9px]">Van Loading</span>
        </button>

        <button onclick="window.switchBillingTab('route_batch')" class="flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${activeTab === 'route_batch' ? 'text-purple-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span class="text-[9px]">Batch</span>
        </button>

        <button onclick="window.switchBillingTab('salesmen')" class="flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${activeTab === 'salesmen' ? 'text-purple-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="users" class="w-4 h-4"></i>
          <span class="text-[9px]">Salesmen</span>
        </button>

        <button onclick="window.switchBillingTab('today_live')" class="flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${activeTab === 'today_live' ? 'text-purple-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="activity" class="w-4 h-4"></i>
          <span class="text-[9px]">Live</span>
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

  window.switchBillingTab = function(tab, opts = {}) {
    const prevNav = document.getElementById("billingSidebarNav");
    window._billingSidebarScrollTop = prevNav ? prevNav.scrollTop : (window._billingSidebarScrollTop || 0);
    window.billingActiveTab = tab;
    activeTab = tab;
    if (!opts.fromHistory && window.pushNavState) {
      window.pushNavState("billing", tab);
    }
    window.toggleBillingSidebar(false);
    window.renderBillingView();
    const nextNav = document.getElementById("billingSidebarNav");
    if (nextNav) nextNav.scrollTop = window._billingSidebarScrollTop || 0;
  };

  // Restore sidebar scroll if re-rendered by state.notify()
  const _restoredBillingNav = document.getElementById("billingSidebarNav");
  if (_restoredBillingNav && window._billingSidebarScrollTop) {
    _restoredBillingNav.scrollTop = window._billingSidebarScrollTop;
  }

  function renderActiveScreen() {
    const mainArea = document.getElementById("billingMainContentArea");
    if (!mainArea) return;

    if (activeTab === "sales_bill" && window.ERP) {
      window.ERP.renderSalesBillView(mainArea, () => window.switchBillingTab("sales_register"));
    } else if (activeTab === "sales_register" && window.ERP) {
      window.ERP.renderSalesRegisterView(mainArea, window.switchBillingTab);
    } else if (activeTab === "payment_vouchers" && window.ERP) {
      window.ERP.renderVouchersView(mainArea, "PAYMENT");
    } else if (activeTab === "receipt_vouchers" && window.ERP) {
      window.ERP.renderVouchersView(mainArea, "RECEIPT");
    } else if (activeTab === "route_customer_bills" && window.ERP) {
      window.ERP.renderRouteCustomerBillDetailsView(mainArea);
    } else if (activeTab === "area_item_report" && window.ERP) {
      window.ERP.renderAreaWiseItemReportView(mainArea);
    } else if (activeTab === "stock_report" && window.ERP) {
      window.ERP.renderStockReportView(mainArea);
    } else if (activeTab === "purchases_returns" && window.ERP) {
      window.ERP.renderPurchasesReturnsView(mainArea);
    } else if (activeTab === "queue") {
      renderOrdersQueue(mainArea);
    } else if (activeTab === "van_loading") {
      renderVanLoadingSheetTab(mainArea);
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
  function buildOrderDetailHTML(ord) {
    if (!ord) {
      return `
        <div class="bg-white rounded-2xl border border-slate-200/80 p-12 text-center text-slate-400">
          <i data-lucide="receipt" class="w-12 h-12 mx-auto mb-3 text-slate-300"></i>
          <h4 class="font-bold text-slate-700">No Order Selected</h4>
          <p class="text-xs text-slate-500 mt-1">Select an order from the queue to review details and print invoices.</p>
        </div>
      `;
    }
    const gstOpts = getGstOptsForOrder(ord);
    const taxView = window.computeInvoiceTaxView
      ? window.computeInvoiceTaxView(ord, gstOpts)
      : { useGst: Boolean(ord.isGst), gstRate: ord.gstRate || 18, gstNumber: ord.gstNumber || "", taxable: ord.subtotalAmount || ord.totalAmount, gstAmount: ord.gstAmount || 0, cgst: (ord.gstAmount || 0) / 2, sgst: (ord.gstAmount || 0) / 2, totalDisc: ord.discountAmount || 0, grandTotal: ord.totalAmount || 0 };

    return `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-5 lg:sticky lg:top-20">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-200">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-mono font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200">${ord.invoiceNumber}</span>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full ${ord.status === 'BILLED' ? 'bg-emerald-100 text-emerald-700' : ord.status === 'CANCELLED' ? 'bg-slate-200 text-slate-700' : 'bg-amber-100 text-amber-700'}">
                ${ord.status === 'BILLED' ? 'Invoicing Complete' : ord.status === 'CANCELLED' ? 'Cancelled / Archived' : 'New Order (Pending)'}
              </span>
              ${taxView.useGst ? `<span class="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800">GST ${taxView.gstRate}%</span>` : `<span class="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">Non-GST</span>`}
            </div>
            <h3 class="text-xl font-black text-slate-900 mt-2">${ord.shopName}</h3>
            <p class="text-xs text-slate-500 mt-0.5">Route: <b>${ord.routeName || 'Assigned Route'}</b> • Address: ${ord.shopAddress || 'Local Market'}</p>
            <p class="text-xs text-slate-500 mt-0.5">Booked by: <b>${ord.agentName}</b> • Date: <b class="font-mono">${getOrderDateStr(ord)}</b> • Vehicle: <b class="font-mono">${ord.vehicle || '-'}</b></p>
          </div>
          <div class="flex flex-wrap gap-2 w-full sm:w-auto">
            <button onclick="window.downloadSingleInvoicePDF('${ord.id}')" class="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-purple-500/20 transition-all">
              <i data-lucide="file-down" class="w-4 h-4"></i><span>${taxView.useGst ? 'PDF (GST)' : 'Download PDF'}</span>
            </button>
            <button onclick="window.printThermalReceipt()" class="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all">
              <i data-lucide="receipt" class="w-4 h-4"></i><span>Thermal</span>
            </button>
            <button onclick="window.printA4Invoice()" class="flex-1 sm:flex-none px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-all">
              <i data-lucide="printer" class="w-4 h-4"></i><span>A4 Print</span>
            </button>
          </div>
        </div>

        <!-- GST Bill Toggle & GSTIN Section -->
        <div class="p-3.5 rounded-2xl border ${taxView.useGst ? 'bg-blue-50/70 border-blue-200' : 'bg-slate-50 border-slate-200'} space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <label class="inline-flex items-center gap-2 font-black text-slate-900 cursor-pointer select-none">
              <input id="gstBillChk" type="checkbox" ${taxView.useGst ? 'checked' : ''}
                onchange="window.toggleOrderGstPreview('${ord.id}', this.checked)"
                class="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer">
              <span>Download / Print with GST Bill (Add GST & GSTIN)</span>
            </label>
            ${taxView.useGst ? `
              <button onclick="window.saveOrderGstSettings('${ord.id}')"
                class="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold">
                Save GST to Order
              </button>
            ` : ''}
          </div>
          ${taxView.useGst ? `
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-0.5">GST Rate (%)</label>
                <select onchange="window.updateOrderGstField('${ord.id}', 'gstRate', this.value)"
                  class="w-full px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white font-bold font-mono">
                  ${[5, 12, 18, 28].map(r => `<option value="${r}" ${Number(taxView.gstRate) === r ? 'selected' : ''}>${r}% GST (CGST ${r/2}% + SGST ${r/2}%)</option>`).join('')}
                </select>
              </div>
              <div class="sm:col-span-2">
                <label class="block text-[10px] font-bold text-slate-600 mb-0.5">Customer / Business GSTIN Number</label>
                <input type="text" value="${taxView.gstNumber}" placeholder="e.g. 32AABCS1429B1Z5"
                  oninput="window.updateOrderGstField('${ord.id}', 'gstNumber', this.value, false)"
                  class="w-full px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white font-mono font-bold uppercase">
              </div>
            </div>
          ` : ''}
        </div>

        ${ord.hasShortageItems ? `
          <div class="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
            <i data-lucide="alert-triangle" class="w-5 h-5 text-red-600 shrink-0 mt-0.5"></i>
            <div>
              <h4 class="text-xs font-bold text-red-900">Warehouse Stock Shortage Detected</h4>
              <p class="text-[11px] text-red-700 mt-0.5">This order includes items where store demand exceeded current warehouse stock.</p>
            </div>
          </div>
        ` : ''}

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                <th class="pb-2">Product</th>
                <th class="pb-2 text-center">Qty / Free</th>
                <th class="pb-2 text-right">Rate</th>
                ${taxView.useGst ? `
                  <th class="pb-2 text-right text-blue-700">Rate+GST</th>
                  <th class="pb-2 text-right text-blue-700">GST Amt</th>
                  <th class="pb-2 text-right text-purple-700">Total (Incl.)</th>
                ` : `
                  <th class="pb-2 text-right">Subtotal</th>
                `}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${(taxView.lineItems || ord.items).map(it => {
                const rateVal = it.unitRate !== undefined ? it.unitRate : (parseFloat(it.unitPrice) || 0);
                const inclUnit = it.unitInclGst !== undefined ? it.unitInclGst : rateVal;
                const lineGst = it.lineGstAmt !== undefined ? it.lineGstAmt : 0;
                const lineTot = taxView.useGst
                  ? (it.lineTotalInclGst !== undefined ? it.lineTotalInclGst : rateVal * it.quantity)
                  : (it.lineTaxable !== undefined ? it.lineTaxable : Math.max(0, rateVal * it.quantity - (parseFloat(it.disAmt) || 0)));
                return `
                  <tr class="hover:bg-slate-50/50">
                    <td class="py-2.5">
                      <span class="font-bold text-slate-900">${it.productName}</span>
                      ${it.isShortage ? '<span class="ml-1.5 px-1.5 py-0.5 rounded bg-red-100 text-red-700 text-[10px] font-bold">SHORTAGE</span>' : ''}
                      ${taxView.useGst ? `<div class="text-[10px] text-blue-600 font-semibold">GST ${taxView.gstRate}% • +₹${(it.gstPerUnit || 0).toFixed(2)}/unit</div>` : ''}
                    </td>
                    <td class="py-2.5 text-center font-bold text-slate-700">${it.quantity}${it.freeQty > 0 ? ` <span class="text-emerald-700">+${it.freeQty}F</span>` : ''}</td>
                    <td class="py-2.5 text-right font-mono text-slate-600">₹${rateVal.toFixed(2)}</td>
                    ${taxView.useGst ? `
                      <td class="py-2.5 text-right font-mono font-bold text-blue-700">₹${inclUnit.toFixed(2)}</td>
                      <td class="py-2.5 text-right font-mono text-blue-600">₹${lineGst.toFixed(2)}</td>
                    ` : ''}
                    <td class="py-2.5 text-right font-mono font-bold text-slate-900">₹${lineTot.toFixed(2)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
            <tfoot class="border-t-2 border-slate-200">
              ${taxView.totalDisc > 0 ? `<tr><td colspan="${taxView.useGst ? 5 : 3}" class="pt-2 text-right text-amber-600 font-medium text-xs">Negotiated Discount:</td><td class="pt-2 text-right font-mono font-bold text-amber-600 text-xs">- ₹${taxView.totalDisc.toFixed(2)}</td></tr>` : ''}
              ${taxView.useGst ? `
                <tr><td colspan="5" class="pt-2 text-right text-slate-500 font-medium text-xs">Taxable Subtotal:</td><td class="pt-2 text-right font-mono font-bold text-slate-700 text-xs">₹${taxView.taxable.toFixed(2)}</td></tr>
                <tr><td colspan="5" class="py-0.5 text-right text-slate-500 font-medium text-xs">CGST (${(taxView.gstRate/2).toFixed(1)}%):</td><td class="py-0.5 text-right font-mono font-bold text-blue-700 text-xs">₹${taxView.cgst.toFixed(2)}</td></tr>
                <tr><td colspan="5" class="py-0.5 text-right text-slate-500 font-medium text-xs">SGST (${(taxView.gstRate/2).toFixed(1)}%):</td><td class="py-0.5 text-right font-mono font-bold text-blue-700 text-xs">₹${taxView.sgst.toFixed(2)}</td></tr>
                <tr><td colspan="5" class="py-0.5 text-right text-blue-800 font-black text-xs">Total GST Added (${taxView.gstRate}%):</td><td class="py-0.5 text-right font-mono font-black text-blue-800 text-xs">₹${taxView.gstAmount.toFixed(2)}</td></tr>
              ` : ''}
              <tr>
                <td colspan="${taxView.useGst ? 5 : 3}" class="pt-2 text-right font-black text-slate-900 text-sm">Grand Total:</td>
                <td class="pt-2 text-right font-mono font-black text-purple-700 text-base">₹${taxView.grandTotal.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div class="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-slate-200">
          <div class="flex items-center gap-2">
            ${ord.status === 'PENDING' ? `
              <button onclick="window.markCurrentOrderBilled()" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-emerald-500/20 transition-all">
                <i data-lucide="check-circle" class="w-4 h-4"></i><span>Mark as Billed & Ready</span>
              </button>
            ` : ord.status === 'BILLED' ? `
              <span class="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                <i data-lucide="check" class="w-4 h-4"></i><span>Billed by: ${ord.billedBy || 'Billing Officer'}</span>
              </span>
            ` : `<span class="text-xs text-slate-500 font-bold">Archived: ${ord.cancelReason || 'Cancelled'}</span>`}
          </div>
          <div class="flex items-center gap-2">
            <button onclick="window.openEditOrderModal('${ord.id}')" class="px-3.5 py-2 rounded-xl border border-blue-200 text-blue-700 hover:bg-blue-50 text-xs font-bold flex items-center gap-1.5 transition-all">
              <i data-lucide="edit-3" class="w-4 h-4"></i><span>Edit Order</span>
            </button>
            <button onclick="window.deleteOrder('${ord.id}')" class="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold flex items-center gap-1.5 transition-all">
              <i data-lucide="trash-2" class="w-4 h-4"></i><span>Delete Order</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderOrdersQueue(area) {
    const prevFeed = document.getElementById("billingOrdersFeed");
    const savedFeedScroll = prevFeed ? prevFeed.scrollTop : 0;

    const q = computeQueueData();
    const filteredOrders = q.list;
    selectedOrder = q.curOrder;
    selectedOrderIds = window.selectedOrderIds || new Set();
    const allFilteredSelected = filteredOrders.length > 0 && filteredOrders.every(o => selectedOrderIds.has(o.id));
    const selectedVisibleCount = filteredOrders.filter(o => selectedOrderIds.has(o.id)).length;

    const dateStats = buildCalendarDateStats();
    const totalPendingAllDates = dateStats.reduce((s, d) => s + d.pending, 0);

    area.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1 font-medium">
              <span class="flex items-center gap-1"><i data-lucide="home" class="w-3.5 h-3.5"></i><span>Home</span></span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">Billing Desk</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Active Invoicing Queue & Batch Actions</h2>
            <p class="text-xs text-slate-500 mt-0.5">Select a date from the horizontal calendar bar to view pending, shortage & billed invoices for that day</p>
          </div>
        </div>

        <!-- Horizontal Calendar Date Strip (Highlights dates with Pending Billing!) -->
        <div class="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-slate-700 flex items-center gap-1.5">
              <i data-lucide="calendar-days" class="w-4 h-4 text-purple-600"></i>
              <span>Date-wise Billing Calendar</span>
              ${q.fDate !== 'ALL' ? `<span class="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-mono text-[10px]">${q.fDate === todayIsoStr ? 'Today • ' : ''}${q.fDate}</span>` : `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px]">Showing All Dates</span>`}
            </span>
            <div class="flex items-center gap-2">
              <input type="date" value="${q.fDate === 'ALL' ? '' : q.fDate}" onchange="window.setBillingDateFilter(this.value || 'ALL')"
                class="px-2 py-1 rounded-lg border border-slate-200 text-[11px] font-bold bg-slate-50 outline-none">
            </div>
          </div>

          <div class="flex items-center gap-2 overflow-x-auto pb-1.5">
            <!-- All Dates Pill -->
            <button onclick="window.setBillingDateFilter('ALL')"
              class="shrink-0 min-w-[92px] p-2.5 rounded-xl border text-center transition-all ${q.fDate === 'ALL' ? 'bg-purple-600 text-white border-purple-700 shadow-sm' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'}">
              <div class="text-[10px] font-bold uppercase opacity-80">Overview</div>
              <div class="text-xs font-black mt-0.5">All Dates</div>
              <div class="text-[10px] mt-1 font-bold ${q.fDate === 'ALL' ? 'text-amber-200' : (totalPendingAllDates > 0 ? 'text-amber-600' : 'text-emerald-600')}">
                ${totalPendingAllDates > 0 ? `${totalPendingAllDates} Pending` : 'All Clear'}
              </div>
            </button>

            ${dateStats.map(ds => {
              const isSelectedDate = q.fDate === ds.date;
              const isToday = ds.date === todayIsoStr;
              const dt = new Date(ds.date + "T00:00:00");
              const dayName = dt.toLocaleDateString("en-US", { weekday: "short" });
              const dayLabel = dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
              const hasPending = ds.pending > 0;
              return `
                <button onclick="window.setBillingDateFilter('${ds.date}')"
                  class="relative shrink-0 min-w-[86px] p-2.5 rounded-xl border text-center transition-all ${isSelectedDate ? 'bg-purple-600 text-white border-purple-700 shadow-md ring-2 ring-purple-400/30' : hasPending ? 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'}">
                  ${hasPending && !isSelectedDate ? `<span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>` : ''}
                  <div class="text-[10px] font-bold uppercase ${isSelectedDate ? 'text-purple-100' : 'text-slate-500'}">${isToday ? 'Today' : dayName}</div>
                  <div class="text-xs font-black mt-0.5 font-mono">${dayLabel}</div>
                  <div class="text-[10px] mt-1 font-bold ${isSelectedDate ? 'text-white' : hasPending ? 'text-amber-700' : ds.total > 0 ? 'text-emerald-700' : 'text-slate-400'}">
                    ${hasPending ? `${ds.pending} Pend` : ds.total > 0 ? `✓ ${ds.total} Bill` : '0 Orders'}
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- KPI Cards (reflect current Date + Route + Agent filters) -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div onclick="window.setBillingFilter('ALL')" class="cursor-pointer bg-white p-4 rounded-2xl border ${q.fStatus === 'ALL' ? 'border-purple-500 ring-2 ring-purple-500/15' : 'border-slate-200/80'} shadow-xs">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Active Queue</div>
            <div class="text-2xl font-black text-slate-900 font-mono">${q.activeCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Filtered orders</div>
          </div>
          <div onclick="window.setBillingFilter('PENDING')" class="cursor-pointer bg-white p-4 rounded-2xl border ${q.fStatus === 'PENDING' ? 'border-amber-500 ring-2 ring-amber-500/15' : 'border-slate-200/80'} shadow-xs">
            <div class="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">Pending Approval</div>
            <div class="text-2xl font-black text-amber-600 font-mono">${q.pCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Awaiting billing</div>
          </div>
          <div onclick="window.setBillingFilter('SHORTAGE')" class="cursor-pointer bg-white p-4 rounded-2xl border ${q.fStatus === 'SHORTAGE' ? 'border-red-500 ring-2 ring-red-500/15' : 'border-slate-200/80'} shadow-xs">
            <div class="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Shortage Alerts</div>
            <div class="text-2xl font-black text-red-600 font-mono">${q.sCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Stock depleted</div>
          </div>
          <div onclick="window.setBillingFilter('BILLED')" class="cursor-pointer bg-white p-4 rounded-2xl border ${q.fStatus === 'BILLED' ? 'border-emerald-500 ring-2 ring-emerald-500/15' : 'border-slate-200/80'} shadow-xs">
            <div class="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">Settled & Billed</div>
            <div class="text-2xl font-black text-emerald-600 font-mono">${q.bCount}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Ready for dispatch</div>
          </div>
        </div>

        <!-- Filters Toolbar -->
        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap gap-1.5">
            <button onclick="window.setBillingFilter('ALL')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${q.fStatus === 'ALL' ? 'bg-purple-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">All (${q.activeCount})</button>
            <button onclick="window.setBillingFilter('PENDING')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${q.fStatus === 'PENDING' ? 'bg-amber-500 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">Pending (${q.pCount})</button>
            <button onclick="window.setBillingFilter('SHORTAGE')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${q.fStatus === 'SHORTAGE' ? 'bg-red-600 text-white shadow-xs' : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'}">Shortage (${q.sCount})</button>
            <button onclick="window.setBillingFilter('BILLED')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${q.fStatus === 'BILLED' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">Billed (${q.bCount})</button>
            <button onclick="window.setBillingFilter('CANCELLED')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${q.fStatus === 'CANCELLED' ? 'bg-slate-800 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">Archived (${q.cCount})</button>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <div class="flex items-center gap-1.5 text-xs">
              <span class="font-bold text-slate-500">Route:</span>
              <select onchange="window.setBillingRouteFilter(this.value)" class="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl px-2.5 py-1.5 outline-none">
                <option value="ALL" ${q.fRoute === 'ALL' ? 'selected' : ''}>All Routes (${state.routes.length})</option>
                ${state.routes.map(r => `<option value="${r.id}" ${q.fRoute === r.id ? 'selected' : ''}>${r.name}</option>`).join('')}
              </select>
            </div>
            <div class="flex items-center gap-1.5 text-xs">
              <span class="font-bold text-slate-500">Agent:</span>
              <select onchange="window.setBillingAgentFilter(this.value)" class="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl px-2.5 py-1.5 outline-none">
                <option value="ALL" ${q.fAgent === 'ALL' ? 'selected' : ''}>All Agents</option>
                ${state.users.filter(u => u.role === 'FIELD_AGENT').map(a => `<option value="${a.id}" ${q.fAgent === a.id ? 'selected' : ''}>${a.fullName}</option>`).join('')}
              </select>
            </div>
            ${(q.fStatus !== 'ALL' || q.fRoute !== 'ALL' || q.fAgent !== 'ALL' || q.fDate !== 'ALL') ? `
              <button onclick="window.resetBillingFilters()" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">Reset Filters</button>
            ` : ''}
          </div>
        </div>

        <!-- Batch Action Bar -->
        ${selectedOrderIds.size > 0 ? `
          <div class="bg-purple-50 px-5 py-3 rounded-2xl border border-purple-200 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-purple-900 shadow-sm">
            <div class="flex items-center gap-2"><i data-lucide="check-square" class="w-4 h-4 text-purple-700"></i><span>${selectedOrderIds.size} order(s) selected (${selectedVisibleCount} in current view)</span></div>
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="window.downloadSelectedOrdersPDF()" class="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5"><i data-lucide="file-down" class="w-3.5 h-3.5"></i><span>Batch PDF (${selectedOrderIds.size})</span></button>
              <button onclick="window.batchPrintSelectedOrders()" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5"><i data-lucide="printer" class="w-3.5 h-3.5"></i><span>Batch Print</span></button>
              <button onclick="window.deleteSelectedOrders()" class="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i><span>Delete Selected</span></button>
              <button onclick="window.clearSelectedOrders()" class="px-2.5 py-1.5 rounded-xl border border-purple-300 bg-white text-slate-700 hover:bg-slate-50 text-xs font-bold">Clear Selection</button>
            </div>
          </div>
        ` : ''}

        <!-- Two Column Workspace -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left Column: Select Bar + Scrollable Feed -->
          <div class="lg:col-span-5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600">
              <label class="flex items-center gap-2 cursor-pointer select-none">
                <input id="billingSelectAllChk" type="checkbox" onchange="window.toggleSelectAllOrders(this.checked)"
                  class="rounded border-slate-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                  ${allFilteredSelected ? 'checked' : ''}>
                <span>${allFilteredSelected ? 'Unselect All' : 'Select All'} (${filteredOrders.length})</span>
              </label>
              <div class="flex items-center gap-2">
                <label class="flex items-center gap-1.5 cursor-pointer select-none ${selectedOrderIds.size > 0 ? 'text-red-600 font-bold' : 'text-slate-400'}">
                  <input type="checkbox" ${selectedOrderIds.size > 0 ? '' : 'disabled'} onchange="if(this.checked){ window.clearSelectedOrders(); }"
                    class="rounded border-slate-300 text-red-600 focus:ring-red-500 cursor-pointer">
                  <span>Clear</span>
                </label>
              </div>
            </div>

            <div id="billingOrdersFeed" class="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto pr-1">
              ${filteredOrders.length > 0 ? filteredOrders.map(ord => {
                const isSelected = selectedOrder && selectedOrder.id === ord.id;
                const isBilled = ord.status === "BILLED";
                const isChecked = selectedOrderIds.has(ord.id);

                return `
                  <div data-order-card="${ord.id}" class="bg-white p-4 rounded-2xl border ${isSelected ? 'border-purple-600 ring-2 ring-purple-500/20 shadow-md' : 'border-slate-200/80'} shadow-xs hover:border-purple-300 transition-colors ${isChecked ? 'bg-purple-50/20' : ''}">
                    <div class="flex items-start gap-2.5">
                      <input type="checkbox" onchange="window.toggleSelectOrder('${ord.id}')"
                        class="mt-1 rounded border-slate-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                        ${isChecked ? 'checked' : ''}>
                      <div onclick="window.selectBillingOrder('${ord.id}')" class="cursor-pointer flex-1 min-w-0">
                        <div class="flex justify-between items-start gap-2">
                          <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-1.5">
                              <span class="font-mono text-xs font-bold text-purple-700">${ord.invoiceNumber}</span>
                              ${ord.hasShortageItems ? `<span class="px-1.5 py-0.5 rounded bg-red-100 text-red-700 text-[9px] font-black border border-red-200">SHORTAGE</span>` : ''}
                              ${ord.isGst ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-100 text-blue-700">GST</span>` : ''}
                              ${ord.discountAmount > 0 ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800">Disc: ₹${ord.discountAmount.toFixed(0)}</span>` : ''}
                            </div>
                            <h4 class="font-bold text-slate-900 text-sm mt-1 truncate">${ord.shopName}</h4>
                            <div class="text-[11px] text-slate-500 mt-0.5 truncate">Route: <b>${ord.routeName || 'Assigned Route'}</b></div>
                            <div class="text-[11px] text-slate-500 truncate">Booked by: <b>${ord.agentName}</b></div>
                          </div>
                          <div class="text-right shrink-0">
                            <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${isBilled ? 'bg-emerald-100 text-emerald-700' : ord.status === 'CANCELLED' ? 'bg-slate-200 text-slate-700' : 'bg-amber-100 text-amber-700'}">
                              ${isBilled ? 'Billed' : ord.status === 'CANCELLED' ? 'Archived' : 'Pending'}
                            </span>
                            <div class="font-black text-slate-900 text-base mt-1 font-mono">₹${ord.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
                          </div>
                        </div>
                        <div class="mt-2 pt-2 border-t border-slate-100 flex justify-between items-center text-[11px] text-slate-400">
                          <span>${new Date(ord.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
                          <span>${ord.items.length} Products</span>
                        </div>
                      </div>
                    </div>

                    <div class="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-1.5">
                      <div class="flex items-center gap-1">
                        <button onclick="window.downloadSingleInvoicePDF('${ord.id}')" class="px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold rounded-lg text-[10px] border border-purple-200 flex items-center gap-1"><i data-lucide="file-down" class="w-3 h-3"></i><span>PDF</span></button>
                        <button onclick="window.printSingleThermal('${ord.id}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-[10px] flex items-center gap-1"><i data-lucide="receipt" class="w-3 h-3"></i><span>Thermal</span></button>
                        <button onclick="window.printSingleA4('${ord.id}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-[10px] flex items-center gap-1"><i data-lucide="printer" class="w-3 h-3"></i><span>A4</span></button>
                      </div>
                      <div class="flex items-center gap-1">
                        <button onclick="window.openEditOrderModal('${ord.id}')" class="p-1 rounded-lg text-blue-600 hover:bg-blue-50 border border-slate-200" title="Edit Order"><i data-lucide="edit-2" class="w-3.5 h-3.5"></i></button>
                        <button onclick="window.deleteOrder('${ord.id}')" class="p-1 rounded-lg text-red-600 hover:bg-red-50 border border-red-200" title="Delete Order"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('') : `
                <div class="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs">
                  No orders found matching the selected filters.
                </div>
              `}
            </div>
          </div>

          <!-- Right Column: Selected Order Details (updated in-place without jerking!) -->
          <div id="billingOrderDetailPane" class="lg:col-span-7">
            ${buildOrderDetailHTML(selectedOrder)}
          </div>
        </div>
      </div>
    `;

    // Restore exact feed scroll position immediately (prevents jump/jerk)
    const nextFeed = document.getElementById("billingOrdersFeed");
    if (nextFeed) nextFeed.scrollTop = savedFeedScroll;
  }

  // ==========================================
  // 2. VAN LOADING SHEET TAB (വാഹനം ലോഡിംഗ് ലിസ്റ്റ്)
  // ==========================================
  function renderVanLoadingSheetTab(area) {
    const isAllRoutes = !selectedRouteId || selectedRouteId === "ALL";
    const routeObj = isAllRoutes ? null : state.routes.find(r => r.id === selectedRouteId);
    const loadingData = state.getVanLoadingSheet(isAllRoutes ? "ALL" : (routeObj ? routeObj.id : "ALL"), vanDate);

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
              <span class="font-bold text-slate-800">Van Loading Sheet</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Van Dispatch & Vehicle Loading Manifest (ലോഡിംഗ് ലിസ്റ്റ്)</h2>
            <p class="text-xs text-slate-500 mt-0.5">Aggregated product quantities required for vehicle loading before route dispatch</p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <button onclick="window.downloadVanLoadingPDF()"
              class="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-500/20 flex items-center gap-1.5 transition-all">
              <i data-lucide="file-down" class="w-4 h-4"></i>
              <span>Download Loading Sheet (PDF)</span>
            </button>
            <button onclick="window.printVanLoadingManifest()"
              class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 transition-all">
              <i data-lucide="printer" class="w-4 h-4"></i>
              <span>Print Manifest</span>
            </button>
          </div>
        </div>

        <!-- Filter Controls -->
        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-3">
            <div class="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <i data-lucide="map-pin" class="w-4 h-4 text-purple-600"></i>
              <span>Select Route:</span>
              <select onchange="window.setBillingVanRoute(this.value)" class="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-900 outline-none">
                <option value="ALL" ${isAllRoutes ? 'selected' : ''}>All Routes (${state.routes.length})</option>
                ${state.routes.map(r => `
                  <option value="${r.id}" ${routeObj && routeObj.id === r.id ? 'selected' : ''}>${r.name}</option>
                `).join('')}
              </select>
            </div>

            <div class="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <i data-lucide="calendar" class="w-4 h-4 text-emerald-600"></i>
              <span>Dispatch Date:</span>
              <input type="date" value="${vanDate}" onchange="window.setBillingVanDate(this.value)"
                class="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-900 outline-none">
            </div>
          </div>

          <div class="text-xs font-bold text-slate-600">
            Delivery Route: <span class="text-purple-700 font-black">${routeObj ? routeObj.name : 'Selected Route'}</span>
          </div>
        </div>

        <!-- Summary KPI Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="bg-gradient-to-r from-purple-800 to-indigo-900 rounded-2xl p-5 text-white shadow-lg shadow-purple-900/20">
            <div class="text-xs font-bold text-purple-200 uppercase tracking-wider mb-1">Total Cargo Worth</div>
            <div class="text-2xl font-black mt-1 font-mono">₹${loadingData.totalValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
            <div class="text-[11px] text-purple-100 mt-1">${loadingData.ordersCount} Customer Bills</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Units to Load</div>
            <div class="text-2xl font-black text-slate-900 font-mono">${loadingData.totalUnits.toLocaleString('en-IN')}</div>
            <div class="text-[11px] text-slate-500 mt-1">Total physical packets/bags</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-purple-600 uppercase tracking-wider mb-1">Distinct Products</div>
            <div class="text-2xl font-black text-purple-700 font-mono">${loadingData.items.length} SKUs</div>
            <div class="text-[11px] text-slate-500 mt-1">Food & Cleaning catalog</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div class="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">Covered Outlets</div>
            <div class="text-2xl font-black text-emerald-600 font-mono">${new Set(loadingData.orders.map(o => o.shopId)).size} Stores</div>
            <div class="text-[11px] text-slate-500 mt-1">Receiving orders on ${vanDate}</div>
          </div>
        </div>

        <!-- Consolidated Loading Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div>
              <h3 class="font-bold text-slate-900 text-base flex items-center gap-2">
                <i data-lucide="package-check" class="w-5 h-5 text-purple-600"></i>
                <span>Vehicle Loading Cargo Table</span>
              </h3>
              <p class="text-xs text-slate-500 mt-0.5">Physical items to pack in delivery van before starting route</p>
            </div>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
              ${loadingData.items.length} Product Lines
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50/70 text-slate-500 text-xs font-semibold border-b border-slate-100">
                <tr>
                  <th class="px-6 py-3.5 w-16">#</th>
                  <th class="px-6 py-3.5">Product Name</th>
                  <th class="px-6 py-3.5">Category</th>
                  <th class="px-6 py-3.5">SKU / Code</th>
                  <th class="px-6 py-3.5 text-center font-bold text-purple-700">Units to Load</th>
                  <th class="px-6 py-3.5 text-right">Unit Wholesale Price</th>
                  <th class="px-6 py-3.5 text-right font-bold text-slate-900">Total Value</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${loadingData.items.length > 0 ? loadingData.items.map((it, idx) => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-3.5 text-slate-400 font-bold">${idx + 1}</td>
                    <td class="px-6 py-3.5 font-bold text-slate-900">${it.name}</td>
                    <td class="px-6 py-3.5 text-xs text-slate-500">${it.category}</td>
                    <td class="px-6 py-3.5 text-xs font-mono text-slate-600">${it.sku}</td>
                    <td class="px-6 py-3.5 text-center font-mono font-black text-purple-700 text-base">
                      ${it.quantity} <span class="text-xs font-normal text-slate-400">${it.unit}</span>
                    </td>
                    <td class="px-6 py-3.5 text-right font-mono text-slate-600">₹${it.price.toFixed(2)}</td>
                    <td class="px-6 py-3.5 text-right font-mono font-bold text-slate-900">₹${it.totalValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="7" class="px-6 py-10 text-center text-slate-400 text-xs">
                      No orders scheduled for this route on ${vanDate}.
                    </td>
                  </tr>
                `}
              </tbody>
              <tfoot class="bg-slate-50 font-bold border-t border-slate-200">
                <tr>
                  <td colspan="4" class="px-6 py-3.5 text-right text-xs uppercase text-slate-600">Total Delivery Van Load:</td>
                  <td class="px-6 py-3.5 text-center text-purple-700 font-black font-mono text-base">${loadingData.totalUnits} Units</td>
                  <td></td>
                  <td class="px-6 py-3.5 text-right text-slate-900 font-black font-mono text-base">₹${loadingData.totalValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

      </div>
    `;

    window.setBillingVanRoute = function(rId) {
      window.billingSelectedRouteId = rId;
      selectedRouteId = rId;
      renderVanLoadingSheetTab(area);
    };

    window.setBillingVanDate = function(dStr) {
      window.billingVanDate = dStr;
      vanDate = dStr;
      renderVanLoadingSheetTab(area);
    };

    window.downloadVanLoadingPDF = function() {
      window.downloadVanLoadingSheetPDF(loadingData);
    };

    window.printVanLoadingManifest = function() {
      const html = `
        <div style="max-width: 800px; margin: 0 auto; padding: 20px; font-family: Arial, Helvetica, sans-serif; color: #0f172a;">
          <div style="border-bottom: 2px solid #7c3aed; padding-bottom: 15px; margin-bottom: 20px; display: flex; justify-content: space-between;">
            <div>
              <h1 style="font-size: 22px; font-weight: bold; color: #5b21b6; margin: 0;">VEHICLE DISPATCH LOADING MANIFEST</h1>
              <p style="color: #64748b; font-size: 12px; margin: 4px 0 0 0;">Spanish Trading &bull; Route Sales Distribution Hub</p>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 14px; font-weight: bold;">Route: ${loadingData.routeName}</div>
              <div style="font-size: 12px; color: #64748b;">Dispatch Date: ${loadingData.dateStr}</div>
            </div>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <thead>
              <tr style="background: #f1f5f9; border-bottom: 2px solid #cbd5e1; text-align: left;">
                <th style="padding: 8px; font-size: 11px;">#</th>
                <th style="padding: 8px; font-size: 11px;">Product Name</th>
                <th style="padding: 8px; font-size: 11px;">SKU</th>
                <th style="padding: 8px; font-size: 11px; text-align: center;">Qty to Load</th>
                <th style="padding: 8px; font-size: 11px; text-align: right;">Unit Rate</th>
                <th style="padding: 8px; font-size: 11px; text-align: right;">Total Worth</th>
              </tr>
            </thead>
            <tbody>
              ${loadingData.items.map((it, idx) => `
                <tr style="border-bottom: 1px solid #e2e8f0; font-size: 12px;">
                  <td style="padding: 8px;">${idx + 1}</td>
                  <td style="padding: 8px; font-weight: bold;">${it.name}</td>
                  <td style="padding: 8px; font-family: monospace;">${it.sku}</td>
                  <td style="padding: 8px; text-align: center; font-weight: bold;">${it.quantity} ${it.unit}</td>
                  <td style="padding: 8px; text-align: right;">Rs. ${it.price.toFixed(2)}</td>
                  <td style="padding: 8px; text-align: right; font-weight: bold;">Rs. ${it.totalValue.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              <tr style="border-top: 2px solid #5b21b6; font-size: 14px; font-weight: bold;">
                <td colspan="3" style="padding: 10px; text-align: right;">Total Units:</td>
                <td style="padding: 10px; text-align: center;">${loadingData.totalUnits}</td>
                <td style="padding: 10px; text-align: right;">Total Worth:</td>
                <td style="padding: 10px; text-align: right; color: #5b21b6;">Rs. ${loadingData.totalValue.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>

          <div style="margin-top: 40px; display: flex; justify-content: space-between; font-size: 12px; color: #64748b;">
            <div>Warehouse Dispatcher: ___________________</div>
            <div>Driver / Salesman Sign: ___________________</div>
          </div>
        </div>
      `;
      window.printHTMLDocument(`Loading_Manifest_${loadingData.routeName}`, html, "@page { size: A4 portrait; margin: 8mm; }");
    };
  }

  // ==========================================
  // 3. ROUTE BATCH PRINTING (Page-by-Page & PDF)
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
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Full Route Invoices Batch Print & PDF</h2>
            <p class="text-xs text-slate-500 mt-0.5">Select a route to view total route orders, print page-by-page or download unified PDF bundle</p>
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

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Batch Operations</span>
            <button onclick="window.downloadRouteBatchPDF()"
              class="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-purple-600/25 transition-all">
              <i data-lucide="file-down" class="w-4 h-4"></i>
              <span>Download Batch Invoices PDF</span>
            </button>
            <button onclick="window.printRouteBatch('${routeObj ? routeObj.id : ''}')"
              class="w-full py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all">
              <i data-lucide="printer" class="w-4 h-4"></i>
              <span>Print All ${routeOrders.length} Invoices</span>
            </button>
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
                  <th class="py-3 px-6">Discount</th>
                  <th class="py-3 px-6">Tax Status</th>
                  <th class="py-3 px-6 text-right">Amount</th>
                  <th class="py-3 px-6 text-center">PDF</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${routeOrders.length > 0 ? routeOrders.map(ord => `
                  <tr class="hover:bg-slate-50/60 transition-colors">
                    <td class="py-3.5 px-6 font-mono font-bold text-purple-700">${ord.invoiceNumber}</td>
                    <td class="py-3.5 px-6 font-bold text-slate-900">${ord.shopName}</td>
                    <td class="py-3.5 px-6 text-slate-600 font-medium">${ord.agentName}</td>
                    <td class="py-3.5 px-6 text-slate-600">${ord.items.length} line items</td>
                    <td class="py-3.5 px-6 font-mono ${ord.discountAmount > 0 ? 'text-amber-600 font-bold' : 'text-slate-400'}">
                      ${ord.discountAmount > 0 ? `₹${ord.discountAmount.toFixed(0)}` : '—'}
                    </td>
                    <td class="py-3.5 px-6">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${ord.isGst ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}">
                        ${ord.isGst ? `GST ${ord.gstRate || 18}%` : 'Non-GST'}
                      </span>
                    </td>
                    <td class="py-3.5 px-6 text-right font-mono font-bold text-slate-900">₹${ord.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                    <td class="py-3.5 px-6 text-center">
                      <button onclick="window.downloadSingleInvoicePDF('${ord.id}')"
                        class="p-1 rounded-lg hover:bg-purple-50 text-purple-600 transition-all" title="Download PDF">
                        <i data-lucide="file-down" class="w-4 h-4"></i>
                      </button>
                    </td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="8" class="py-10 text-center text-slate-400">No active orders placed on this route yet.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    window.downloadRouteBatchPDF = function() {
      if (routeOrders.length === 0) {
        alert("No active orders found on this route to download.");
        return;
      }
      window.downloadBatchInvoicesPDF(routeOrders);
    };
  }

  // ==========================================
  // 4. SALESMAN DASHBOARDS & MONTHLY STATEMENTS
  // ==========================================
  function renderSalesmanDashboards(area) {
    const agents = state.users.filter(u => u.role === "FIELD_AGENT");
    const activeAgent = agents.find(a => a.id === selectedAgentId) || agents[0];
    const agentOrders = activeOrders.filter(o => o.agentId === (activeAgent ? activeAgent.id : ""));
    const agentTotalSales = agentOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const agentShops = new Set(agentOrders.map(o => o.shopId)).size;
    const totalDiscountsGiven = agentOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);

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
            <p class="text-xs text-slate-500 mt-0.5">Track collections, daily booked stock, discount records, and attendance calendar</p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <button onclick="window.downloadCurrentStaffStatementPDF()"
              class="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-500/20 flex items-center gap-1.5 transition-all">
              <i data-lucide="file-down" class="w-4 h-4"></i>
              <span>Download Monthly Statement (PDF)</span>
            </button>

            <button onclick="window.openStaffDetailsModal('${activeAgent ? activeAgent.id : ''}')"
              class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all">
              <i data-lucide="calendar" class="w-4 h-4"></i>
              <span>View Attendance Calendar</span>
            </button>
          </div>
        </div>

        <!-- Select Salesman Dropdown -->
        <div class="flex items-center gap-2 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
          <span class="text-xs font-bold text-slate-500 px-2 flex items-center gap-1">
            <i data-lucide="user-check" class="w-4 h-4 text-purple-600"></i>
            <span>Select Sales Agent:</span>
          </span>
          <select onchange="window.setBillingAgentFilter(this.value)"
            class="bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold rounded-xl px-3 py-1.5 outline-none">
            ${agents.map(a => `
              <option value="${a.id}" ${activeAgent && activeAgent.id === a.id ? 'selected' : ''}>${a.fullName} (${a.username})</option>
            `).join('')}
          </select>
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
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Discounts Negotiated</span>
            <div class="text-2xl font-black text-amber-600 font-mono mt-2">₹${totalDiscountsGiven.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
            <div class="text-xs text-slate-500 mt-1">Total rep price deductions</div>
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
                  <th class="py-3 px-6">Discount</th>
                  <th class="py-3 px-6">Tax</th>
                  <th class="py-3 px-6 text-right">Amount</th>
                  <th class="py-3 px-6 text-center">PDF</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${agentOrders.length > 0 ? agentOrders.map(ord => `
                  <tr class="hover:bg-slate-50/60 transition-colors">
                    <td class="py-3.5 px-6 font-mono font-bold text-purple-700">${ord.invoiceNumber}</td>
                    <td class="py-3.5 px-6 text-slate-500 font-mono">${new Date(ord.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                    <td class="py-3.5 px-6 font-bold text-slate-900">${ord.shopName}</td>
                    <td class="py-3.5 px-6 text-slate-600">${ord.routeName || 'Assigned Route'}</td>
                    <td class="py-3.5 px-6 font-mono ${ord.discountAmount > 0 ? 'text-amber-600 font-bold' : 'text-slate-400'}">
                      ${ord.discountAmount > 0 ? `₹${ord.discountAmount.toFixed(0)}` : '—'}
                    </td>
                    <td class="py-3.5 px-6">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${ord.isGst ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}">
                        ${ord.isGst ? `GST ${ord.gstRate || 18}%` : 'Non-GST'}
                      </span>
                    </td>
                    <td class="py-3.5 px-6 text-right font-mono font-bold text-slate-900">₹${ord.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                    <td class="py-3.5 px-6 text-center">
                      <button onclick="window.downloadSingleInvoicePDF('${ord.id}')"
                        class="p-1 rounded-lg hover:bg-purple-50 text-purple-600 transition-all" title="Download PDF">
                        <i data-lucide="file-down" class="w-4 h-4"></i>
                      </button>
                    </td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="8" class="py-10 text-center text-slate-400">No orders recorded for this sales representative yet.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    window.downloadCurrentStaffStatementPDF = function() {
      if (!activeAgent) return;
      const staffData = state.getStaffDetails(activeAgent.id);
      window.downloadStaffStatementPDF(staffData);
    };
  }

  // ==========================================
  // 5. TODAY'S LIVE SALES TRACKER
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
  // FILTERS, SELECTION & MODAL ACTIONS
  // ==========================================
  window.setBillingFilter = function(status) {
    window.billingFilterStatus = status;
    filterStatus = status;
    renderActiveScreen();
  };

  window.setBillingRouteFilter = function(rId) {
    window.billingSelectedRouteId = rId;
    selectedRouteId = rId;
    renderActiveScreen();
  };

  window.setBillingAgentFilter = function(aId) {
    window.billingSelectedAgentId = aId;
    selectedAgentId = aId;
    renderActiveScreen();
  };

  window.setBillingDateFilter = function(dStr) {
    window.billingSelectedDate = dStr || "ALL";
    selectedDateFilter = window.billingSelectedDate;
    renderActiveScreen();
  };

  window.resetBillingFilters = function() {
    window.billingFilterStatus = "ALL";
    window.billingSelectedRouteId = "ALL";
    window.billingSelectedAgentId = "ALL";
    window.billingSelectedDate = "ALL";
    filterStatus = "ALL";
    selectedRouteId = "ALL";
    selectedAgentId = "ALL";
    selectedDateFilter = "ALL";
    renderActiveScreen();
  };

  window.toggleOrderGstPreview = function(orderId, checked) {
    const ord = state.orders.find(o => o.id === orderId);
    if (!ord) return;
    if (!window.billingGstOverrides) window.billingGstOverrides = {};
    const cur = getGstOptsForOrder(ord);
    window.billingGstOverrides[orderId] = {
      withGst: Boolean(checked),
      gstRate: cur.gstRate || 18,
      gstNumber: cur.gstNumber || "32AABCS1429B1Z5"
    };
    const detailPane = document.getElementById("billingOrderDetailPane");
    if (detailPane) {
      detailPane.innerHTML = buildOrderDetailHTML(ord);
      if (window.lucide) lucide.createIcons();
    }
  };

  window.updateOrderGstField = function(orderId, field, value, rerender = true) {
    const ord = state.orders.find(o => o.id === orderId);
    if (!ord) return;
    if (!window.billingGstOverrides) window.billingGstOverrides = {};
    const cur = { ...getGstOptsForOrder(ord) };
    cur[field] = field === "gstRate" ? parseFloat(value) : value;
    window.billingGstOverrides[orderId] = cur;
    if (rerender) {
      const detailPane = document.getElementById("billingOrderDetailPane");
      if (detailPane) {
        detailPane.innerHTML = buildOrderDetailHTML(ord);
        if (window.lucide) lucide.createIcons();
      }
    }
  };

  window.saveOrderGstSettings = async function(orderId) {
    const ord = state.orders.find(o => o.id === orderId);
    if (!ord) return;
    const gstOpts = getGstOptsForOrder(ord);
    const tax = window.computeInvoiceTaxView(ord, gstOpts);
    ord.isGst = tax.useGst;
    ord.gstType = tax.useGst ? "b2b" : "b2c";
    ord.gstRate = tax.gstRate;
    ord.gstNumber = tax.gstNumber;
    ord.subtotalAmount = tax.taxable;
    ord.gstAmount = tax.gstAmount;
    ord.totalAmount = tax.grandTotal;
    ord.balanceAmount = Math.max(0, Math.round((tax.grandTotal - (parseFloat(ord.collectedAmount) || 0)) * 100) / 100);
    await window.storageService.setItem("orders", ord);
    window.showToast(tax.useGst ? `GST (${tax.gstRate}%) saved to ${ord.invoiceNumber}!` : `Saved as Non-GST bill.`);
    state.notify();
  };

  // In-place selection update (ZERO scroll jump, ZERO jerking!)
  window.selectBillingOrder = function(oId) {
    window.billingSelectedOrderId = oId;
    selectedOrderId = oId;
    selectedOrder = state.orders.find(o => o.id === oId) || null;
    document.querySelectorAll("[data-order-card]").forEach(card => {
      const isSel = card.getAttribute("data-order-card") === oId;
      card.classList.toggle("border-purple-600", isSel);
      card.classList.toggle("ring-2", isSel);
      card.classList.toggle("ring-purple-500/20", isSel);
      card.classList.toggle("shadow-md", isSel);
      card.classList.toggle("border-slate-200/80", !isSel);
    });
    const detailPane = document.getElementById("billingOrderDetailPane");
    if (detailPane) {
      detailPane.innerHTML = buildOrderDetailHTML(selectedOrder);
      if (window.lucide) lucide.createIcons();
    } else {
      renderActiveScreen();
    }
  };

  window.toggleSelectOrder = function(id) {
    if (!window.selectedOrderIds) window.selectedOrderIds = new Set();
    if (window.selectedOrderIds.has(id)) {
      window.selectedOrderIds.delete(id);
    } else {
      window.selectedOrderIds.add(id);
    }
    renderActiveScreen();
  };

  window.toggleSelectAllOrders = function(checked) {
    if (!window.selectedOrderIds) window.selectedOrderIds = new Set();
    const { list } = computeQueueData();
    if (checked) {
      list.forEach(o => window.selectedOrderIds.add(o.id));
    } else {
      list.forEach(o => window.selectedOrderIds.delete(o.id));
      if (list.length === 0) window.selectedOrderIds.clear();
    }
    renderActiveScreen();
  };

  window.clearSelectedOrders = function() {
    window.selectedOrderIds = new Set();
    selectedOrderIds = window.selectedOrderIds;
    renderActiveScreen();
  };

  window.downloadSelectedOrdersPDF = function() {
    const list = state.orders.filter(o => window.selectedOrderIds && window.selectedOrderIds.has(o.id));
    if (list.length === 0) {
      alert("No orders selected.");
      return;
    }
    window.downloadBatchInvoicesPDF(list);
  };

  window.downloadSingleInvoicePDF = function(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (order) {
      window.downloadInvoicePDF(order, getGstOptsForOrder(order));
    }
  };

  window.batchPrintSelectedOrders = function() {
    const list = state.orders.filter(o => window.selectedOrderIds && window.selectedOrderIds.has(o.id));
    if (list.length === 0) {
      alert("No orders selected for printing.");
      return;
    }
    const html = list.map((ord, idx) => {
      const tax = window.computeInvoiceTaxView(ord, getGstOptsForOrder(ord));
      return `
      <div class="page-break" style="max-width: 780px; margin: 0 auto; padding: 14mm 12mm; font-family: Arial, Helvetica, sans-serif; color: #0f172a;">
        <div style="display: flex; justify-content: space-between; border-bottom: 3px solid #1e3a8a; padding-bottom: 12px; margin-bottom: 16px;">
          <div>
            <h1 style="font-size: 22px; font-weight: bold; color: #1e3a8a; margin: 0;">SPANISH TRADING</h1>
            <p style="color: #334155; font-size: 11px; font-weight: bold; margin: 3px 0 0 0;">${tax.useGst ? 'TAX INVOICE' : 'COMMERCIAL INVOICE'} &bull; Route: ${ord.routeName || 'Assigned'} (Bill ${idx + 1} of ${list.length})</p>
            ${tax.useGst ? `<p style="font-size: 10.5px; font-weight: bold; color: #1d4ed8; margin: 2px 0 0 0;">GSTIN: ${tax.gstNumber}</p>` : ''}
          </div>
          <div style="text-align: right;">
            <div style="font-size: 16px; font-weight: bold; font-family: monospace;">${ord.invoiceNumber}</div>
            <div style="font-size: 11px; color: #64748b;">Date: ${new Date(ord.createdAt).toLocaleDateString()}</div>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; margin-bottom: 18px;">
          <div>
            <div style="font-size: 10.5px; font-weight: bold; color: #64748b; text-transform: uppercase;">Customer Outlet:</div>
            <div style="font-size: 15px; font-weight: bold; margin-top: 2px;">${ord.shopName}</div>
            <div style="font-size: 12px; color: #475569;">${ord.shopAddress || ''} &bull; Tel: ${ord.shopPhone || 'N/A'}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 10.5px; font-weight: bold; color: #64748b; text-transform: uppercase;">Booked By:</div>
            <div style="font-size: 13px; font-weight: bold; margin-top: 2px;">${ord.agentName}</div>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
          <thead>
            <tr style="background: #1e40af; color: #fff; text-align: left;">
              <th style="padding: 8px; font-size: 11px; border: 1px solid #1e40af;">Item Description</th>
              <th style="padding: 8px; font-size: 11px; text-align: center; border: 1px solid #1e40af;">Qty</th>
              <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Rate</th>
              ${tax.useGst ? `
                <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Rate+GST</th>
                <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">GST (${tax.gstRate}%)</th>
                <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Total (Incl.)</th>
              ` : `
                <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Amount</th>
              `}
            </tr>
          </thead>
          <tbody>
            ${tax.lineItems.map(it => `
              <tr style="font-size: 12px;">
                <td style="padding: 8px; border: 1px solid #cbd5e1;">
                  <b>${it.productName}</b>
                  ${tax.useGst ? `<div style="font-size: 10px; color: #1d4ed8;">+ Rs. ${it.gstPerUnit.toFixed(2)} GST per unit</div>` : ''}
                </td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: center;">${it.quantity}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right;">Rs. ${it.unitRate.toFixed(2)}</td>
                ${tax.useGst ? `
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; font-weight: bold; color: #1d4ed8;">Rs. ${it.unitInclGst.toFixed(2)}</td>
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; color: #1e40af;">Rs. ${it.lineGstAmt.toFixed(2)}</td>
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; font-weight: bold;">Rs. ${it.lineTotalInclGst.toFixed(2)}</td>
                ` : `
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; font-weight: bold;">Rs. ${it.lineTaxable.toFixed(2)}</td>
                `}
              </tr>
            `).join('')}
          </tbody>
        </table>

        <table style="width: 300px; margin-left: auto; border-collapse: collapse; font-size: 12px;">
          ${tax.useGst ? `
            <tr>
              <td style="padding: 5px 8px; color: #475569;">Taxable Subtotal:</td>
              <td style="padding: 5px 8px; text-align: right; font-weight: bold;">Rs. ${tax.taxable.toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 5px 8px; color: #475569;">CGST (${(tax.gstRate/2).toFixed(1)}%):</td>
              <td style="padding: 5px 8px; text-align: right; font-weight: bold; color: #2563eb;">Rs. ${tax.cgst.toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 5px 8px; color: #475569;">SGST (${(tax.gstRate/2).toFixed(1)}%):</td>
              <td style="padding: 5px 8px; text-align: right; font-weight: bold; color: #2563eb;">Rs. ${tax.sgst.toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 8px; color: #1e3a8a; font-weight: bold; border-top: 1px solid #cbd5e1;">Total GST Added (${tax.gstRate}%):</td>
              <td style="padding: 6px 8px; text-align: right; font-weight: bold; color: #1e3a8a; border-top: 1px solid #cbd5e1;">Rs. ${tax.gstAmount.toFixed(2)}</td>
            </tr>
          ` : ''}
          <tr style="background: #eff6ff; border: 2px solid #1e3a8a; font-size: 14px; font-weight: bold;">
            <td style="padding: 8px 10px; color: #1e3a8a;">Grand Total:</td>
            <td style="padding: 8px 10px; text-align: right; color: #1e3a8a;">Rs. ${tax.grandTotal.toFixed(2)}</td>
          </tr>
        </table>
      </div>
    `;
    }).join('');
    window.printHTMLDocument(
      `Batch_Invoices_${list.length}`,
      html,
      "@page { size: A4 portrait; margin: 8mm; } .page-break { page-break-after: always; break-after: page; } .page-break:last-child { page-break-after: auto; break-after: auto; }"
    );
  };

  window.deleteSelectedOrders = async function() {
    if (!window.selectedOrderIds || window.selectedOrderIds.size === 0) return;
    if (confirm(`Completely delete and remove ${window.selectedOrderIds.size} selected orders from cards and database? Inventory will be rolled back.`)) {
      const ids = Array.from(window.selectedOrderIds);
      await state.bulkDeleteOrders(ids);
      window.selectedOrderIds.clear();
      window.billingSelectedOrderId = null;
      window.showToast("Selected orders completely deleted and stock restored!");
      renderActiveScreen();
    }
  };

  window.markCurrentOrderBilled = async function() {
    const cur = state.orders.find(o => o.id === window.billingSelectedOrderId) || selectedOrder;
    if (!cur) return;
    try {
      await state.markOrderBilled(cur.id);
      window.showToast("Order #" + cur.invoiceNumber + " marked as BILLED!");
      renderActiveScreen();
    } catch (err) {
      alert("Error marking as billed: " + err.message);
    }
  };

  window.printSingleThermal = function(orderId) {
    const ord = state.orders.find(o => o.id === orderId);
    if (!ord) return;
    window.billingSelectedOrderId = orderId;
    selectedOrderId = orderId;
    selectedOrder = ord;
    window.printThermalReceipt();
  };

  window.printSingleA4 = function(orderId) {
    const ord = state.orders.find(o => o.id === orderId);
    if (!ord) return;
    window.billingSelectedOrderId = orderId;
    selectedOrderId = orderId;
    selectedOrder = ord;
    window.printA4Invoice();
  };

  // Thermal Receipt Printing (Isolated iframe — NEVER blank! Shows per-product GST-inclusive rate & Total GST)
  window.printThermalReceipt = function() {
    selectedOrder = state.orders.find(o => o.id === window.billingSelectedOrderId) || selectedOrder;
    if (!selectedOrder) return;
    const tax = window.computeInvoiceTaxView(selectedOrder, getGstOptsForOrder(selectedOrder));

    const html = `
      <div style="width: 72mm; margin: 0 auto; padding: 3mm; font-family: 'Courier New', Courier, monospace; font-size: 11px; line-height: 1.3; color: #000;">
        <div style="text-align: center; margin-bottom: 5px;">
          <div style="font-size: 14px; font-weight: bold;">SPANISH TRADING</div>
          <div style="font-size: 10px; font-weight: bold;">${tax.useGst ? 'TAX INVOICE' : 'COMMERCIAL BILL'}</div>
          <div style="font-size: 9px;">Route: ${selectedOrder.routeName || 'General'}</div>
          <div style="font-size: 9px;">Agent: ${selectedOrder.agentName}</div>
          ${tax.useGst ? `<div style="font-size: 9px; font-weight: bold;">GSTIN: ${tax.gstNumber}</div>` : ''}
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

        <table style="width: 100%; border-top: 1px dashed #000; border-bottom: 1px dashed #000; font-size: 9.5px; margin: 5px 0;">
          <thead>
            <tr style="text-align: left; border-bottom: 1px dashed #000;">
              <th style="padding: 2px 0;">Item</th>
              <th style="text-align: center; padding: 2px;">Qty</th>
              <th style="text-align: right; padding: 2px;">${tax.useGst ? 'Rate+GST' : 'Rate'}</th>
              <th style="text-align: right; padding: 2px 0;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${tax.lineItems.map(it => `
              <tr>
                <td style="padding: 2px 0;">
                  ${it.productName}${it.freeQty > 0 ? ` (+${it.freeQty}F)` : ''}${it.isShortage ? '*' : ''}
                  ${tax.useGst ? `<div style="font-size: 8.5px;">Base ${it.unitRate.toFixed(2)} + GST ${it.gstPerUnit.toFixed(2)}</div>` : ''}
                </td>
                <td style="text-align: center; vertical-align: top; padding: 2px;">${it.quantity}</td>
                <td style="text-align: right; vertical-align: top; padding: 2px;">${(tax.useGst ? it.unitInclGst : it.unitRate).toFixed(2)}</td>
                <td style="text-align: right; vertical-align: top; padding: 2px 0; font-weight: bold;">${(tax.useGst ? it.lineTotalInclGst : it.lineTaxable).toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        ${tax.totalDisc > 0 ? `<div style="font-size: 10px; text-align: right; margin: 2px 0;">Discount: - Rs.${tax.totalDisc.toFixed(2)}</div>` : ''}

        ${tax.useGst ? `
          <div style="font-size: 10px; text-align: right; margin: 3px 0; line-height: 1.4;">
            Taxable Subtotal: Rs.${tax.taxable.toFixed(2)}<br>
            CGST (${(tax.gstRate/2).toFixed(1)}%): Rs.${tax.cgst.toFixed(2)}<br>
            SGST (${(tax.gstRate/2).toFixed(1)}%): Rs.${tax.sgst.toFixed(2)}<br>
            <b>Total GST Added: Rs.${tax.gstAmount.toFixed(2)}</b>
          </div>
        ` : ''}

        <div style="text-align: right; font-weight: bold; font-size: 12px; margin: 5px 0; border-top: 1px dashed #000; padding-top: 4px;">
          Grand Total: Rs.${tax.grandTotal.toFixed(2)}
        </div>

        <div style="text-align: center; font-size: 9px; margin-top: 8px; border-top: 1px dashed #000; padding-top: 5px;">
          Thank you for your business!
        </div>
      </div>
    `;

    window.printHTMLDocument(`Thermal_${selectedOrder.invoiceNumber}`, html, "@page { size: 80mm auto; margin: 2mm; }");
  };

  // A4 Standard Invoice Print (Isolated iframe — NEVER blank! Shows per-product GST-inclusive rate & Total GST)
  window.printA4Invoice = function() {
    selectedOrder = state.orders.find(o => o.id === window.billingSelectedOrderId) || selectedOrder;
    if (!selectedOrder) return;
    const tax = window.computeInvoiceTaxView(selectedOrder, getGstOptsForOrder(selectedOrder));

    const html = `
      <div style="max-width: 780px; margin: 0 auto; padding: 14mm 12mm; font-family: Arial, Helvetica, sans-serif; color: #0f172a;">
        <div style="display: flex; justify-content: space-between; border-bottom: 3px solid #1e3a8a; padding-bottom: 12px; margin-bottom: 18px;">
          <div>
            <h1 style="font-size: 24px; font-weight: 900; color: #1e3a8a; margin: 0;">SPANISH TRADING</h1>
            <p style="color: #334155; font-size: 12px; font-weight: bold; margin: 3px 0 0 0;">${tax.useGst ? 'TAX INVOICE' : 'COMMERCIAL INVOICE'} &bull; Route: ${selectedOrder.routeName || 'Assigned'}</p>
            ${tax.useGst ? `<p style="font-size: 11px; font-weight: bold; color: #1d4ed8; margin: 3px 0 0 0;">GSTIN: ${tax.gstNumber}</p>` : ''}
          </div>
          <div style="text-align: right;">
            <div style="font-size: 18px; font-weight: bold; font-family: monospace;">${selectedOrder.invoiceNumber}</div>
            <div style="font-size: 12px; color: #475569;">Date: ${new Date(selectedOrder.createdAt).toLocaleDateString()}</div>
            <div style="font-size: 11px; color: #475569;">Vehicle: ${selectedOrder.vehicle || '-'}</div>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
          <div>
            <div style="font-size: 11px; font-weight: bold; color: #64748b; text-transform: uppercase;">Billed To:</div>
            <div style="font-size: 15px; font-weight: bold; margin-top: 3px;">${selectedOrder.shopName}</div>
            <div style="font-size: 12px; color: #334155;">${selectedOrder.shopAddress || ''}</div>
            <div style="font-size: 12px; color: #334155;">Phone: ${selectedOrder.shopPhone || 'N/A'}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 11px; font-weight: bold; color: #64748b; text-transform: uppercase;">Sales Representative:</div>
            <div style="font-size: 13px; font-weight: bold; margin-top: 3px;">${selectedOrder.agentName}</div>
            <div style="font-size: 12px; color: #334155;">Payment: ${selectedOrder.paymentMode || 'Cash'} &bull; Status: ${selectedOrder.status}</div>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
          <thead>
            <tr style="background: #1e40af; color: #fff; text-align: left;">
              <th style="padding: 8px; font-size: 11px; border: 1px solid #1e40af;">#</th>
              <th style="padding: 8px; font-size: 11px; border: 1px solid #1e40af;">Item Description</th>
              <th style="padding: 8px; font-size: 11px; text-align: center; border: 1px solid #1e40af;">Qty</th>
              <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Rate</th>
              ${tax.useGst ? `
                <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Rate+GST</th>
                <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">GST (${tax.gstRate}%)</th>
                <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Total (Incl.)</th>
              ` : `
                <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Amount</th>
              `}
            </tr>
          </thead>
          <tbody>
            ${tax.lineItems.map((it, idx) => `
              <tr style="font-size: 12px;">
                <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: center;">${idx + 1}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1;">
                  <b>${it.productName}</b>${it.freeQty > 0 ? ` (+${it.freeQty} Free)` : ''} ${it.isShortage ? '<b style="color: #dc2626;">[Shortage]</b>' : ''}
                  ${tax.useGst ? `<div style="font-size: 10px; color: #1d4ed8;">+ Rs. ${it.gstPerUnit.toFixed(2)} GST per unit</div>` : ''}
                </td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: center;">${it.quantity} ${it.unit || ''}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right;">Rs. ${it.unitRate.toFixed(2)}</td>
                ${tax.useGst ? `
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; font-weight: bold; color: #1d4ed8;">Rs. ${it.unitInclGst.toFixed(2)}</td>
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; color: #1e40af;">Rs. ${it.lineGstAmt.toFixed(2)}</td>
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; font-weight: bold;">Rs. ${it.lineTotalInclGst.toFixed(2)}</td>
                ` : `
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; font-weight: bold;">Rs. ${it.lineTaxable.toFixed(2)}</td>
                `}
              </tr>
            `).join('')}
          </tbody>
        </table>

        <table style="width: 300px; margin-left: auto; border-collapse: collapse; font-size: 12px;">
          ${tax.totalDisc > 0 ? `
            <tr>
              <td style="padding: 5px 8px; color: #b45309; font-weight: bold;">Discount:</td>
              <td style="padding: 5px 8px; text-align: right; color: #b45309; font-weight: bold;">- Rs. ${tax.totalDisc.toFixed(2)}</td>
            </tr>
          ` : ''}
          <tr>
            <td style="padding: 5px 8px; color: #475569;">Taxable Subtotal:</td>
            <td style="padding: 5px 8px; text-align: right; font-weight: bold;">Rs. ${tax.taxable.toFixed(2)}</td>
          </tr>
          ${tax.useGst ? `
            <tr>
              <td style="padding: 5px 8px; color: #475569;">CGST (${(tax.gstRate/2).toFixed(1)}%):</td>
              <td style="padding: 5px 8px; text-align: right; font-weight: bold; color: #2563eb;">Rs. ${tax.cgst.toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 5px 8px; color: #475569;">SGST (${(tax.gstRate/2).toFixed(1)}%):</td>
              <td style="padding: 5px 8px; text-align: right; font-weight: bold; color: #2563eb;">Rs. ${tax.sgst.toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 8px; color: #1e3a8a; font-weight: bold; border-top: 1px solid #cbd5e1;">Total GST Added (${tax.gstRate}%):</td>
              <td style="padding: 6px 8px; text-align: right; font-weight: bold; color: #1e3a8a; border-top: 1px solid #cbd5e1;">Rs. ${tax.gstAmount.toFixed(2)}</td>
            </tr>
          ` : ''}
          <tr style="background: #eff6ff; border: 2px solid #1e3a8a; font-size: 15px; font-weight: bold;">
            <td style="padding: 9px 10px; color: #1e3a8a;">Grand Total:</td>
            <td style="padding: 9px 10px; text-align: right; color: #1e3a8a;">Rs. ${tax.grandTotal.toFixed(2)}</td>
          </tr>
        </table>

        <div style="margin-top: 48px; display: flex; justify-content: space-between; font-size: 12px; color: #475569;">
          <div>Prepared by: ${user ? user.fullName : 'Billing Desk'}</div>
          <div>Authorized Signature: ___________________</div>
        </div>
      </div>
    `;

    window.printHTMLDocument(`Invoice_${selectedOrder.invoiceNumber}`, html, "@page { size: A4 portrait; margin: 8mm; }");
  };

  // Route Batch Printing (Page-by-Page via isolated iframe)
  window.printRouteBatch = function(routeId) {
    const routeObj = state.routes.find(r => r.id === routeId);
    const routeOrders = activeOrders.filter(o => o.routeId === routeId);

    if (routeOrders.length === 0) {
      alert("No active orders found on this route to print.");
      return;
    }

    const html = routeOrders.map((ord, idx) => {
      const tax = window.computeInvoiceTaxView(ord, getGstOptsForOrder(ord));
      return `
      <div class="page-break" style="max-width: 780px; margin: 0 auto; padding: 14mm 12mm; font-family: Arial, Helvetica, sans-serif; color: #0f172a;">
        <div>
          <div style="display: flex; justify-content: space-between; border-bottom: 3px solid #1e3a8a; padding-bottom: 12px; margin-bottom: 16px;">
            <div>
              <h1 style="font-size: 22px; font-weight: bold; color: #1e3a8a; margin: 0;">SPANISH TRADING</h1>
              <p style="color: #334155; font-size: 11px; font-weight: bold; margin: 3px 0 0 0;">${tax.useGst ? 'TAX INVOICE' : 'COMMERCIAL INVOICE'} &bull; Route: ${routeObj ? routeObj.name : ord.routeName} (Bill ${idx + 1} of ${routeOrders.length})</p>
              ${tax.useGst ? `<p style="font-size: 10.5px; font-weight: bold; color: #1d4ed8; margin: 2px 0 0 0;">GSTIN: ${tax.gstNumber}</p>` : ''}
            </div>
            <div style="text-align: right;">
              <div style="font-size: 16px; font-weight: bold; font-family: monospace;">${ord.invoiceNumber}</div>
              <div style="font-size: 11px; color: #64748b;">Date: ${new Date(ord.createdAt).toLocaleDateString()}</div>
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; margin-bottom: 18px;">
            <div>
              <div style="font-size: 10.5px; font-weight: bold; color: #64748b; text-transform: uppercase;">Customer Outlet:</div>
              <div style="font-size: 15px; font-weight: bold; margin-top: 2px;">${ord.shopName}</div>
              <div style="font-size: 12px; color: #475569;">${ord.shopAddress || ''} &bull; Tel: ${ord.shopPhone || 'N/A'}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 10.5px; font-weight: bold; color: #64748b; text-transform: uppercase;">Booked By:</div>
              <div style="font-size: 13px; font-weight: bold; margin-top: 2px;">${ord.agentName}</div>
              <div style="font-size: 11px; color: #64748b;">Agent ID: ${ord.agentId}</div>
            </div>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
            <thead>
              <tr style="background: #1e40af; color: #fff; text-align: left;">
                <th style="padding: 8px; font-size: 11px; border: 1px solid #1e40af;">Item Description</th>
                <th style="padding: 8px; font-size: 11px; text-align: center; border: 1px solid #1e40af;">Qty</th>
                <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Rate</th>
                ${tax.useGst ? `
                  <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Rate+GST</th>
                  <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">GST (${tax.gstRate}%)</th>
                  <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Total (Incl.)</th>
                ` : `
                  <th style="padding: 8px; font-size: 11px; text-align: right; border: 1px solid #1e40af;">Amount</th>
                `}
              </tr>
            </thead>
            <tbody>
              ${tax.lineItems.map(it => `
                <tr style="font-size: 12px;">
                  <td style="padding: 8px; border: 1px solid #cbd5e1;">
                    <b>${it.productName}</b> ${it.isShortage ? '<b style="color: #dc2626;">[Shortage]</b>' : ''}
                    ${tax.useGst ? `<div style="font-size: 10px; color: #1d4ed8;">+ Rs. ${it.gstPerUnit.toFixed(2)} GST per unit</div>` : ''}
                  </td>
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: center;">${it.quantity}</td>
                  <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right;">Rs. ${it.unitRate.toFixed(2)}</td>
                  ${tax.useGst ? `
                    <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; font-weight: bold; color: #1d4ed8;">Rs. ${it.unitInclGst.toFixed(2)}</td>
                    <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; color: #1e40af;">Rs. ${it.lineGstAmt.toFixed(2)}</td>
                    <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; font-weight: bold;">Rs. ${it.lineTotalInclGst.toFixed(2)}</td>
                  ` : `
                    <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; font-weight: bold;">Rs. ${it.lineTaxable.toFixed(2)}</td>
                  `}
                </tr>
              `).join('')}
            </tbody>
          </table>

          <table style="width: 300px; margin-left: auto; border-collapse: collapse; font-size: 12px;">
            ${tax.totalDisc > 0 ? `
              <tr>
                <td style="padding: 5px 8px; color: #b45309; font-weight: bold;">Negotiated Discount:</td>
                <td style="padding: 5px 8px; text-align: right; font-weight: bold; color: #b45309;">- Rs. ${tax.totalDisc.toFixed(2)}</td>
              </tr>
            ` : ''}
            ${tax.useGst ? `
              <tr>
                <td style="padding: 5px 8px; color: #475569;">Taxable Subtotal:</td>
                <td style="padding: 5px 8px; text-align: right; font-weight: bold;">Rs. ${tax.taxable.toFixed(2)}</td>
              </tr>
              <tr>
                <td style="padding: 5px 8px; color: #475569;">CGST (${(tax.gstRate/2).toFixed(1)}%):</td>
                <td style="padding: 5px 8px; text-align: right; font-weight: bold; color: #2563eb;">Rs. ${tax.cgst.toFixed(2)}</td>
              </tr>
              <tr>
                <td style="padding: 5px 8px; color: #475569;">SGST (${(tax.gstRate/2).toFixed(1)}%):</td>
                <td style="padding: 5px 8px; text-align: right; font-weight: bold; color: #2563eb;">Rs. ${tax.sgst.toFixed(2)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 8px; color: #1e3a8a; font-weight: bold; border-top: 1px solid #cbd5e1;">Total GST Added (${tax.gstRate}%):</td>
                <td style="padding: 6px 8px; text-align: right; font-weight: bold; color: #1e3a8a; border-top: 1px solid #cbd5e1;">Rs. ${tax.gstAmount.toFixed(2)}</td>
              </tr>
            ` : ''}
            <tr style="background: #eff6ff; border: 2px solid #1e3a8a; font-size: 14px; font-weight: bold;">
              <td style="padding: 8px 10px; color: #1e3a8a;">Grand Total:</td>
              <td style="padding: 8px 10px; text-align: right; color: #1e3a8a;">Rs. ${tax.grandTotal.toFixed(2)}</td>
            </tr>
          </table>
        </div>

        <div style="margin-top: 40px; display: flex; justify-content: space-between; font-size: 11px; color: #64748b; border-top: 1px dashed #cbd5e1; padding-top: 10px;">
          <div>Prepared by: ${user ? user.fullName : 'Billing Officer'}</div>
          <div>Authorized Receiver Sign: ___________________</div>
        </div>
      </div>
    `;
    }).join('');

    window.printHTMLDocument(
      `Route_Batch_${routeObj ? routeObj.name : routeId}`,
      html,
      "@page { size: A4 portrait; margin: 8mm; } .page-break { page-break-after: always; break-after: page; } .page-break:last-child { page-break-after: auto; break-after: auto; }"
    );
  };

  // Initial render
  renderActiveScreen();
};

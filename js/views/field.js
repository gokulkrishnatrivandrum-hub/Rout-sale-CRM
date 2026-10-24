/**
 * Field Sales Mobile & Desktop View (Field Sales Operations)
 * - Sidebar Navigation Layout taking Full Screen Space
 * - Route Selection & Shops List
 * - Add New Store with GPS Geolocation
 * - Live Stock Search & Order Taking
 * - Shortage / Out-of-Stock Force Pre-ordering
 * - Daily Route Log & Sales Summary
 * - Order Editing & Cancellation (with stock rollback)
 */

window.renderFieldView = function() {
  const container = document.getElementById("mainContent");
  const state = window.appState;
  const user = state.currentUser;

  let selectedRouteId = window.fieldSelectedRouteId || (state.routes.length > 0 ? state.routes[0].id : null);
  let activeShop = window.fieldActiveShop || null;
  let cart = window.fieldCart || []; // [{productId, quantity, isShortage}]
  let activeTab = window.fieldActiveTab || "route"; // 'route', 'order', 'orders', 'summary'
  let isMobileSidebarOpen = window.fieldMobileSidebarOpen || false;

  const today = new Date().toISOString().split("T")[0];
  const myTodayOrders = state.orders.filter(o => {
    return o.agentId === (user ? user.id : '') && 
           o.createdAt.startsWith(today) && 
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
              <div class="text-sm font-black text-white tracking-tight">Route Sales CRM</div>
              <p class="text-[11px] text-blue-300 font-medium">Field Sales Operations</p>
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
              <button onclick="window.switchFieldTab('route')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'route' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="store" class="w-4 h-4"></i>
                  <span>Route & Stores</span>
                </div>
              </button>

              <button onclick="window.switchFieldTab('order')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'order' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="shopping-cart" class="w-4 h-4"></i>
                  <span>Product Catalog & Cart</span>
                </div>
                ${cart.length > 0 ? `
                  <span class="px-2 py-0.5 rounded-md text-[10px] font-black bg-red-600 text-white animate-pulse">
                    ${cart.length}
                  </span>
                ` : ''}
              </button>

              <button onclick="window.switchFieldTab('orders')" 
                class="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${activeTab === 'orders' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="file-text" class="w-4 h-4"></i>
                  <span>My Placed Orders</span>
                </div>
              </button>

              <button onclick="window.switchFieldTab('summary')" 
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
            <span>Add New Store (GPS)</span>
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
              <div class="text-right hidden sm:block">
                <span class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Today's Sales</span>
                <div class="text-xs font-black text-slate-900 font-mono">₹${totalTodaySales.toLocaleString('en-IN')}</div>
              </div>

              <button onclick="window.openAddShopModal()"
                class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span class="hidden sm:inline">Add Store</span>
              </button>
            </div>

          </div>
        </header>

        <!-- Main Full Width Content Canvas -->
        <main class="w-full px-6 sm:px-8 py-6 pb-24 md:pb-6 flex-1 min-w-0" id="fieldContentArea">
          <!-- Rendered dynamically -->
        </main>

      </div>

      <!-- ================= MOBILE BOTTOM NAVIGATION ================= -->
      <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-3 py-2 flex justify-around items-center text-slate-400 shadow-2xl">
        <button onclick="window.switchFieldTab('route')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'route' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="store" class="w-4 h-4"></i>
          <span class="text-[10px]">Routes</span>
        </button>

        <button onclick="window.switchFieldTab('order')" class="relative flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'order' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="shopping-cart" class="w-4 h-4"></i>
          <span class="text-[10px]">Cart</span>
          ${cart.length > 0 ? `<span class="absolute top-0 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping"></span>` : ''}
        </button>

        <button onclick="window.switchFieldTab('orders')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'orders' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
          <i data-lucide="file-text" class="w-4 h-4"></i>
          <span class="text-[10px]">Orders</span>
        </button>

        <button onclick="window.switchFieldTab('summary')" class="flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all ${activeTab === 'summary' ? 'text-blue-400 font-bold' : 'hover:text-slate-200'}">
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

  window.switchFieldTab = function(tab) {
    window.fieldActiveTab = tab;
    activeTab = tab;
    window.toggleFieldSidebar(false);
    window.renderFieldView();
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
  // 1. ROUTE SELECTOR & SHOPS LIST
  // ==========================================
  function renderRouteAndShops(container) {
    const shopsInRoute = state.shops.filter(s => s.routeId === selectedRouteId);
    const selectedRoute = state.routes.find(r => r.id === selectedRouteId);

    container.innerHTML = `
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
              <span class="font-bold text-slate-800">Route & Stores</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Territory Route & Outlets</h2>
            <p class="text-xs text-slate-500 mt-0.5">Select your assigned sales route to view client stores and book orders</p>
          </div>

          <!-- Route Selector Dropdown -->
          <div class="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-500 px-2 flex items-center gap-1">
              <i data-lucide="map" class="w-4 h-4 text-blue-600"></i>
              <span>Active Route:</span>
            </span>
            <select id="routeSelectField"
              class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50 cursor-pointer">
              ${state.routes.map(r => `
                <option value="${r.id}" ${r.id === selectedRouteId ? 'selected' : ''}>${r.name}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <!-- Route Info Summary Banner -->
        ${selectedRoute ? `
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div class="text-xs font-bold text-blue-600 uppercase tracking-wider">Territory Details</div>
              <h3 class="text-lg font-bold text-slate-900 mt-0.5">${selectedRoute.name}</h3>
              <p class="text-xs text-slate-500 mt-0.5">Coverage: ${selectedRoute.area || 'All commercial centers'}</p>
            </div>
            <span class="px-3.5 py-1.5 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs border border-blue-200/60">
              ${shopsInRoute.length} Registered Outlets
            </span>
          </div>
        ` : ''}

        <!-- Stores Grid in Full Space -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${shopsInRoute.length > 0 ? shopsInRoute.map(shop => {
            const isSelected = activeShop && activeShop.id === shop.id;
            return `
              <div onclick="window.selectShopForOrder('${shop.id}')"
                class="bg-white p-5 rounded-2xl border ${isSelected ? 'border-blue-600 ring-2 ring-blue-500/20 shadow-md' : 'border-slate-200/80'} shadow-xs hover:border-blue-400 cursor-pointer transition-all flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-start mb-2">
                    <div class="font-bold text-slate-900 text-base flex items-center gap-2">
                      <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <i data-lucide="store" class="w-4 h-4"></i>
                      </div>
                      <span class="leading-tight">${shop.name}</span>
                    </div>
                  </div>

                  <div class="text-xs text-slate-500 mt-2 space-y-1">
                    <div>Manager: <b>${shop.ownerName || 'N/A'}</b> • Phone: ${shop.phone || 'N/A'}</div>
                    <div class="text-slate-400 flex items-center gap-1">
                      <i data-lucide="map-pin" class="w-3.5 h-3.5 text-red-500 shrink-0"></i>
                      <span class="truncate">${shop.address || 'No physical address'}</span>
                    </div>
                    ${shop.latitude ? `
                      <div class="text-[11px] text-emerald-600 font-mono flex items-center gap-1 pt-1">
                        <i data-lucide="crosshair" class="w-3 h-3"></i>
                        <span>GPS: ${shop.latitude.toFixed(4)}, ${shop.longitude.toFixed(4)}</span>
                      </div>
                    ` : ''}
                  </div>
                </div>

                <div class="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span class="text-xs font-semibold text-slate-400">Tap to start order</span>
                  <button class="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center gap-1 shadow-xs hover:bg-blue-700 transition-all">
                    <span>Order</span>
                    <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
            `;
          }).join('') : `
            <div class="col-span-full bg-white p-12 rounded-2xl border border-slate-200/80 text-center text-slate-400 text-xs">
              <i data-lucide="store" class="w-10 h-10 mx-auto mb-2 text-slate-300"></i>
              <p class="font-bold text-slate-700">No stores found in this route</p>
              <p class="text-slate-400 mt-1">Use the <b>'Add Store'</b> button to register outlets with live GPS coordinates.</p>
            </div>
          `}
        </div>

      </div>
    `;

    document.getElementById("routeSelectField").addEventListener("change", (e) => {
      selectedRouteId = e.target.value;
      window.fieldSelectedRouteId = selectedRouteId;
      renderRouteAndShops(container);
    });

    window.selectShopForOrder = function(shopId) {
      activeShop = state.shops.find(s => s.id === shopId);
      window.fieldActiveShop = activeShop;
      window.switchFieldTab("order");
    };
  }

  // ==========================================
  // 2. ORDER TAKING & CATALOG
  // ==========================================
  function renderOrderTaking(container) {
    if (!activeShop) {
      container.innerHTML = `
        <div class="bg-white p-12 rounded-2xl border border-slate-200/80 text-center max-w-md mx-auto my-12 shadow-xs">
          <i data-lucide="store" class="w-12 h-12 text-slate-300 mx-auto mb-3"></i>
          <h4 class="font-bold text-slate-900 text-base">No Client Store Selected</h4>
          <p class="text-xs text-slate-500 mt-1 mb-5">Please pick a store from your assigned route before opening the product catalog.</p>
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

    let cartTotal = 0;
    cart.forEach(item => {
      const prod = state.products.find(p => p.id === item.productId);
      if (prod) cartTotal += prod.price * item.quantity;
    });

    container.innerHTML = `
      <div class="space-y-6">
        
        <!-- Active Store Banner & Search -->
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div class="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Booking Order For:</div>
            <h3 class="text-lg font-black text-slate-900 flex items-center gap-2 mt-0.5">
              <i data-lucide="store" class="w-5 h-5 text-blue-600"></i>
              <span>${activeShop.name}</span>
            </h3>
            <p class="text-xs text-slate-500 mt-0.5">${activeShop.address || 'No address'} • Phone: ${activeShop.phone || 'N/A'}</p>
          </div>

          <div class="flex items-center gap-3 w-full sm:w-auto">
            <div class="relative flex-1 sm:w-64">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none"></i>
              <input type="text" id="productSearchInput" value="${searchQuery}" placeholder="Search products..."
                class="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
            </div>
            <button onclick="window.switchFieldTab('route')" class="text-xs text-slate-500 hover:text-slate-800 font-bold underline">
              Switch
            </button>
          </div>
        </div>

        <!-- Products Grid in Full Space -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${filteredProducts.map(prod => {
            const isOutOfStock = prod.currentStock <= 0;
            const inCartItem = cart.find(c => c.productId === prod.id);

            return `
              <div class="bg-white p-5 rounded-2xl border ${isOutOfStock ? 'border-red-200 bg-red-50/15' : 'border-slate-200/80'} shadow-xs flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-start">
                    <div>
                      <h4 class="font-bold text-slate-900 text-sm leading-snug">${prod.name}</h4>
                      <p class="text-xs text-slate-400 mt-0.5">${prod.category} • ${prod.unit}</p>
                    </div>
                    <span class="text-sm font-black text-slate-900 font-mono">₹${prod.price}</span>
                  </div>

                  <!-- Stock Status Pill -->
                  <div class="mt-3">
                    ${isOutOfStock ? `
                      <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold ring-1 ring-red-600/20 pulse-shortage">
                        <i data-lucide="alert-triangle" class="w-3 h-3"></i>
                        <span>Depleted (Out of Stock)</span>
                      </span>
                    ` : `
                      <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold ring-1 ring-emerald-600/20">
                        <i data-lucide="check" class="w-3 h-3"></i>
                        <span>${prod.currentStock} ${prod.unit} Available</span>
                      </span>
                    `}
                  </div>
                </div>

                <!-- Add / Quantity Controls -->
                <div class="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span class="text-xs font-mono text-slate-400 font-semibold">${prod.sku || prod.id}</span>

                  <div>
                    ${inCartItem ? `
                      <div class="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
                        <button onclick="window.updateCartQty('${prod.id}', -1)"
                          class="w-7 h-7 rounded-lg bg-white text-slate-700 font-bold flex items-center justify-center shadow-xs hover:bg-slate-200 text-xs">-</button>
                        <span class="text-xs font-black px-2">${inCartItem.quantity}</span>
                        <button onclick="window.updateCartQty('${prod.id}', 1)"
                          class="w-7 h-7 rounded-lg bg-white text-slate-700 font-bold flex items-center justify-center shadow-xs hover:bg-slate-200 text-xs">+</button>
                      </div>
                    ` : `
                      ${isOutOfStock ? `
                        <button onclick="window.addToCartAsShortage('${prod.id}')"
                          class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all">
                          <i data-lucide="alert-circle" class="w-3.5 h-3.5"></i>
                          <span>Pre-Order Shortage</span>
                        </button>
                      ` : `
                        <button onclick="window.addToCart('${prod.id}')"
                          class="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all">
                          <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                          <span>Add to Cart</span>
                        </button>
                      `}
                    `}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Sticky Cart Checkout Footer Bar -->
        ${cart.length > 0 ? `
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xl space-y-3 sticky bottom-6 z-20">
            
            <!-- GST Billing Options -->
            <div class="flex flex-wrap items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
              <div class="flex items-center gap-3">
                <span class="font-bold text-slate-700 flex items-center gap-1.5">
                  <i data-lucide="percent" class="w-3.5 h-3.5 text-blue-600"></i>
                  <span>Tax Mode:</span>
                </span>
                <div class="inline-flex rounded-lg border border-slate-300 p-0.5 bg-white">
                  <button type="button" onclick="window.toggleGstMode(false)"
                    class="px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${!window.isGstBill ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}">
                    Non-GST
                  </button>
                  <button type="button" onclick="window.toggleGstMode(true)"
                    class="px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${window.isGstBill ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'}">
                    GST Bill
                  </button>
                </div>
              </div>

              ${window.isGstBill ? `
                <div class="flex items-center gap-2">
                  <span class="text-slate-500 font-medium text-[11px]">GST Rate:</span>
                  <select onchange="window.setGstRate(this.value)" class="text-[11px] font-bold bg-white border border-slate-300 rounded-lg px-2 py-1 outline-none">
                    <option value="5" ${window.fieldGstRate === 5 ? 'selected' : ''}>5%</option>
                    <option value="12" ${window.fieldGstRate === 12 ? 'selected' : ''}>12%</option>
                    <option value="18" ${(!window.fieldGstRate || window.fieldGstRate === 18) ? 'selected' : ''}>18%</option>
                    <option value="28" ${window.fieldGstRate === 28 ? 'selected' : ''}>28%</option>
                  </select>
                  <span class="font-mono text-blue-700 font-bold text-[11px]">+₹${((cartTotal * (window.fieldGstRate || 18)) / 100).toFixed(2)}</span>
                </div>
              ` : ''}
            </div>

            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Cart Summary</span>
                <div class="text-base font-black text-slate-900">${cart.length} Product Types Selected</div>
              </div>

              <div class="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                <div class="text-right">
                  <span class="text-[10px] text-slate-400 uppercase font-bold">${window.isGstBill ? 'Total with GST' : 'Total Amount'}</span>
                  <div class="text-xl font-black text-slate-900 font-mono">
                    ₹${(window.isGstBill ? (cartTotal + (cartTotal * (window.fieldGstRate || 18)) / 100) : cartTotal).toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                  </div>
                </div>

                <button onclick="window.submitFieldOrder()"
                  class="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/25 text-xs flex items-center gap-2 transition-all">
                  <i data-lucide="send" class="w-4 h-4"></i>
                  <span>Submit Order Now</span>
                </button>
              </div>
            </div>

            ${cart.some(c => c.isShortage) ? `
              <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium flex items-center gap-2">
                <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600 shrink-0"></i>
                <span>Contains items currently out of stock. These will be highlighted as shortage pre-orders on the billing desk.</span>
              </div>
            ` : ''}
          </div>
        ` : ''}

      </div>
    `;

    document.getElementById("productSearchInput").addEventListener("input", (e) => {
      window.productSearchQuery = e.target.value;
      searchQuery = e.target.value;
      renderOrderTaking(container);
    });

    window.addToCart = function(productId) {
      cart.push({ productId, quantity: 1, isShortage: false });
      window.fieldCart = cart;
      renderOrderTaking(container);
    };

    window.addToCartAsShortage = function(productId) {
      const prod = state.products.find(p => p.id === productId);
      const qtyStr = prompt(`'${prod ? prod.name : 'Product'}' is out of stock in warehouse.\nEnter requested quantity to pre-order:`, "1");
      if (qtyStr) {
        const q = parseInt(qtyStr, 10);
        if (!isNaN(q) && q > 0) {
          cart.push({ productId, quantity: q, isShortage: true });
          window.fieldCart = cart;
          renderOrderTaking(container);
          window.showToast("Added as shortage pre-order!");
        }
      }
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

    window.isGstBill = window.isGstBill || false;
    window.fieldGstRate = window.fieldGstRate || 18;

    window.toggleGstMode = function(enabled) {
      window.isGstBill = enabled;
      renderOrderTaking(container);
    };

    window.setGstRate = function(rate) {
      window.fieldGstRate = parseInt(rate, 10);
      renderOrderTaking(container);
    };

    window.submitFieldOrder = async function() {
      if (cart.length === 0 || !activeShop) return;
      try {
        await state.createOrder({
          shopId: activeShop.id,
          items: cart,
          isGst: window.isGstBill,
          gstRate: window.fieldGstRate
        });
        window.fieldCart = [];
        cart = [];
        window.showToast("Order booked successfully! Warehouse stock deducted.");
        window.switchFieldTab("orders");
      } catch (err) {
        alert("Failed to submit order: " + err.message);
      }
    };
  }

  // ==========================================
  // 3. MY ORDERS & REVISIONS
  // ==========================================
  function renderMyOrders(container) {
    const myOrders = state.orders.filter(o => o.agentId === (user ? user.id : '') && o.status !== "CANCELLED");

    container.innerHTML = `
      <div class="space-y-6">
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <span class="flex items-center gap-1">
                <i data-lucide="home" class="w-3.5 h-3.5"></i>
                <span>Home</span>
              </span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400"></i>
              <span class="font-bold text-slate-800">My Orders</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Order Activity History</h2>
            <p class="text-xs text-slate-500 mt-0.5">Review booked customer invoices and make quantity amendments</p>
          </div>

          <span class="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
            ${myOrders.length} Total Orders Booked
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${myOrders.length > 0 ? myOrders.map(ord => {
            const isCancelled = ord.status === "CANCELLED";
            const isBilled = ord.status === "BILLED";

            return `
              <div class="bg-white p-5 rounded-2xl border ${isCancelled ? 'border-red-200 bg-red-50/20 opacity-75' : 'border-slate-200/80'} shadow-xs space-y-3 flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-start">
                    <div>
                      <div class="font-mono text-xs font-bold text-blue-600">${ord.invoiceNumber}</div>
                      <h4 class="font-bold text-slate-900 text-base mt-0.5">${ord.shopName}</h4>
                      <p class="text-[11px] text-slate-400">${new Date(ord.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
                    </div>

                    <div class="text-right">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${isCancelled ? 'bg-red-50 text-red-700 ring-1 ring-red-600/20' : isBilled ? 'bg-purple-50 text-purple-700 ring-1 ring-purple-600/20' : 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20'}">
                        ${isCancelled ? 'Cancelled' : isBilled ? 'Billed' : 'Pending'}
                      </span>
                      <div class="font-black text-slate-900 text-base mt-1 font-mono">₹${ord.totalAmount.toLocaleString('en-IN')}</div>
                    </div>
                  </div>

                  ${ord.hasShortageItems ? `
                    <div class="text-[11px] text-amber-700 font-bold bg-amber-50 p-2 rounded-xl border border-amber-200 flex items-center gap-1.5 mt-2">
                      <i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-amber-600 shrink-0"></i>
                      <span>Contains warehouse shortage pre-orders</span>
                    </div>
                  ` : ''}

                  <!-- Click to Expand Items -->
                  <div class="mt-3">
                    <button type="button" onclick="const el = document.getElementById('field-ord-items-${ord.id}'); el.classList.toggle('hidden');" 
                      class="w-full py-1.5 px-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200/80 text-[11px] font-bold text-slate-700 flex items-center justify-between transition-colors">
                      <span class="flex items-center gap-1.5">
                        <i data-lucide="package" class="w-3.5 h-3.5 text-blue-600"></i>
                        <span>${ord.items.length} Products Added • Click to View Details</span>
                      </span>
                      <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400"></i>
                    </button>
                    <div id="field-ord-items-${ord.id}" class="hidden text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5 mt-2">
                      ${ord.items.map(it => `
                        <div class="flex justify-between items-center py-0.5 border-b border-slate-200/40 last:border-0">
                          <div>
                            <span class="font-medium text-slate-800">${it.productName}</span>
                            <span class="text-slate-400 ml-1">× ${it.quantity}</span>
                            ${it.isShortage ? '<span class="ml-1 text-[10px] text-red-600 font-bold bg-red-50 px-1.5 py-0.2 rounded border border-red-200">[Shortage]</span>' : ''}
                          </div>
                          <span class="font-mono font-bold text-slate-900">₹${it.subtotal.toLocaleString('en-IN')}</span>
                        </div>
                      `).join('')}
                      ${ord.isGst ? `
                        <div class="pt-1.5 border-t border-slate-200 flex justify-between text-[11px] text-slate-500 font-medium">
                          <span>Subtotal: ₹${(ord.subtotalAmount || (ord.totalAmount - (ord.gstAmount||0))).toLocaleString('en-IN')}</span>
                          <span>GST (${ord.gstRate || 18}%): ₹${(ord.gstAmount || 0).toLocaleString('en-IN')}</span>
                        </div>
                      ` : ''}
                    </div>
                  </div>
                </div>

                <!-- Actions: Edit / Cancel -->
                ${!isCancelled ? `
                  <div class="flex gap-2 pt-3 border-t border-slate-100">
                    <button onclick="window.cancelFieldOrder('${ord.id}')"
                      class="flex-1 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold flex items-center justify-center gap-1 transition-all">
                      <i data-lucide="x" class="w-3.5 h-3.5"></i>
                      <span>Cancel</span>
                    </button>
                    <button onclick="window.editFieldOrder('${ord.id}')"
                      class="flex-1 py-2 rounded-xl border border-blue-200 text-blue-600 hover:bg-blue-50 text-xs font-bold flex items-center justify-center gap-1 transition-all">
                      <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                      <span>Edit Order</span>
                    </button>
                  </div>
                ` : `
                  <div class="text-[11px] text-red-600 font-medium">Cancellation Reason: ${ord.cancelReason || 'Cancelled'}</div>
                `}
              </div>
            `;
          }).join('') : `
            <div class="col-span-full bg-white p-12 rounded-2xl border border-slate-200/80 text-center text-slate-400 text-xs">
              No orders recorded by your account yet.
            </div>
          `}
        </div>

      </div>
    `;

    window.cancelFieldOrder = async function(orderId) {
      if (confirm("Are you sure you want to cancel this order? Items will be returned to inventory stock.")) {
        await state.cancelOrder(orderId, "Cancelled by field sales agent");
        window.showToast("Order cancelled and inventory restored!");
        renderMyOrders(container);
      }
    };

    window.editFieldOrder = function(orderId) {
      const order = state.orders.find(o => o.id === orderId);
      if (!order) return;
      activeShop = state.shops.find(s => s.id === order.shopId);
      window.fieldActiveShop = activeShop;
      cart = order.items.map(it => ({
        productId: it.productId,
        quantity: it.quantity,
        isShortage: it.isShortage
      }));
      window.fieldCart = cart;
      state.cancelOrder(orderId, "Editing into revised order");
      window.showToast("Order loaded back into cart for edits.");
      window.switchFieldTab("order");
    };
  }

  // ==========================================
  // 4. DAILY SALES LOG & PERFORMANCE
  // ==========================================
  function renderDailySummary(container) {
    container.innerHTML = `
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
              <span class="font-bold text-slate-800">Daily Log</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Daily Activity & Route Log</h2>
            <p class="text-xs text-slate-500 mt-0.5">Summary of today's store visits, booked orders, and outlet growth</p>
          </div>
        </div>

        <!-- Metric KPI Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div class="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20 flex flex-col justify-between">
            <span class="text-xs font-bold text-blue-200 uppercase tracking-wider">Today's Total Sales</span>
            <div class="text-3xl font-black mt-2 font-mono">₹${totalTodaySales.toLocaleString('en-IN')}</div>
            <div class="text-xs text-blue-100 mt-2">${myTodayOrders.length} Completed Invoices</div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Stores Visited</span>
            <div class="text-3xl font-black text-slate-900 font-mono mt-2">${distinctShopsCount} Outlets</div>
            <div class="text-xs text-slate-400 mt-2">Active customer touchpoints</div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">New Stores Added</span>
            <div class="text-3xl font-black text-emerald-600 font-mono mt-2">+${newShopsToday}</div>
            <div class="text-xs text-slate-400 mt-2">New accounts created today</div>
          </div>
        </div>

        <!-- Today's Visits Timeline -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h4 class="font-bold text-slate-900 text-base flex items-center gap-2">
              <i data-lucide="clock" class="w-4 h-4 text-blue-600"></i>
              <span>Today's Order Sequence</span>
            </h4>
            <span class="text-xs font-bold text-slate-500">${myTodayOrders.length} orders logged</span>
          </div>

          <div class="divide-y divide-slate-100">
            ${myTodayOrders.length > 0 ? myTodayOrders.map(ord => `
              <div class="px-6 py-4 flex justify-between items-center hover:bg-slate-50/80 transition-colors text-xs">
                <div>
                  <div class="font-bold text-slate-900 text-sm">${ord.shopName}</div>
                  <div class="text-[11px] text-slate-400 font-mono mt-0.5">${new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • ${ord.invoiceNumber}</div>
                </div>
                <div class="text-right">
                  <div class="font-black text-slate-900 text-sm font-mono">₹${ord.totalAmount}</div>
                  <span class="text-[10px] text-emerald-600 font-bold">Recorded</span>
                </div>
              </div>
            `).join('') : `
              <p class="text-xs text-slate-400 text-center py-10">No orders logged today yet.</p>
            `}
          </div>
        </div>

      </div>
    `;
  }

  // Initial render
  renderFieldScreen();
};

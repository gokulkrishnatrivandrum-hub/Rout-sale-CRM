/**
 * Main Application Controller & Router
 * FMCG Distribution CRM Suite
 */

class Router {
  constructor() {
    this._isPopping = false;
  }

  navigate() {
    const user = window.appState.currentUser;
    if (!user) {
      window.renderAuthView();
      return;
    }

    if (user.role === "SUPER_ADMIN") {
      window.pushNavState("admin", window.adminCurrentTab || "dashboard", true);
      window.renderAdminView();
    } else if (user.role === "FIELD_AGENT") {
      window.pushNavState("field", window.fieldActiveTab || "route", true);
      window.renderFieldView();
    } else if (user.role === "BILLING_STAFF") {
      window.pushNavState("billing", window.billingActiveTab || "sales_bill", true);
      window.renderBillingView();
    } else {
      window.renderAuthView();
    }
  }
}

window.router = new Router();

// In-app Browser History Navigation (Prevents closing app or forcing re-login on Back)
window.pushNavState = function(role, tab, replace = false) {
  if (window._navIsPopping) return;
  const hash = `#${role}/${tab}`;
  const current = window.history.state;
  const payload = { app: "spanish_crm", role, tab };
  try {
    if (replace) {
      if (!current || current.app !== "spanish_crm") {
        // Seed a root guard entry so Back from first tab stays inside app
        window.history.replaceState({ app: "spanish_crm_root", role, tab }, "", hash);
        window.history.pushState(payload, "", hash);
      }
    } else if (!current || current.role !== role || current.tab !== tab) {
      window.history.pushState(payload, "", hash);
    }
  } catch (e) {
    // Ignore history restrictions in sandboxed file:// contexts
  }
};

window.addEventListener("popstate", (e) => {
  const user = window.appState ? window.appState.currentUser : null;
  if (!user) return;
  const st = e.state;
  window._navIsPopping = true;
  try {
    if (st && st.app === "spanish_crm" && st.tab) {
      if (user.role === "SUPER_ADMIN" && window.switchAdminTab) {
        window.switchAdminTab(st.tab, { fromHistory: true });
      } else if (user.role === "BILLING_STAFF" && window.switchBillingTab) {
        window.switchBillingTab(st.tab, { fromHistory: true });
      } else if (user.role === "FIELD_AGENT" && window.switchFieldTab) {
        window.switchFieldTab(st.tab, { fromHistory: true });
      }
    } else {
      // Re-push current screen so Back never exits the app or logs out
      const curRole = user.role === "SUPER_ADMIN" ? "admin" : user.role === "BILLING_STAFF" ? "billing" : "field";
      const curTab = user.role === "SUPER_ADMIN" ? (window.adminCurrentTab || "dashboard")
        : user.role === "BILLING_STAFF" ? (window.billingActiveTab || "sales_bill")
        : (window.fieldActiveTab || "route");
      try {
        window.history.pushState({ app: "spanish_crm", role: curRole, tab: curTab }, "", `#${curRole}/${curTab}`);
      } catch (err) {}
      if (window.showToast) window.showToast("Use Sign Out button to exit.");
    }
  } finally {
    window._navIsPopping = false;
  }
});

// Logout Confirmation Popup
window.confirmLogout = function() {
  window.openModal("confirmLogoutModal");
};

window.executeLogout = function() {
  window.closeModal("confirmLogoutModal");
  window.adminCurrentTab = null;
  window.billingActiveTab = null;
  window.fieldActiveTab = null;
  try {
    window.history.replaceState(null, "", "#login");
  } catch (e) {}
  window.appState.logout();
  window.router.navigate();
};

// Shared helper: restore focus & caret position after live-search re-renders
window.restoreInputFocus = function(inputId, valueLen) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.focus();
  const pos = valueLen !== undefined ? valueLen : (el.value || "").length;
  try { el.setSelectionRange(pos, pos); } catch (e) {}
};

// Toast Notifications
window.showToast = function(msg, duration = 3000) {
  const toast = document.getElementById("globalToast");
  const toastText = document.getElementById("globalToastText");
  if (!toast || !toastText) return;
  toastText.textContent = msg;
  toast.classList.remove("translate-y-20", "opacity-0");
  toast.classList.add("translate-y-0", "opacity-100");
  setTimeout(() => {
    toast.classList.add("translate-y-20", "opacity-0");
    toast.classList.remove("translate-y-0", "opacity-100");
  }, duration);
};

// Global Modals Controller
window.openModal = function(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.remove("hidden");
  if (window.lucide) lucide.createIcons();
};

window.closeModal = function(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.add("hidden");
};

// Add Shop Modal
window.openAddShopModal = function() {
  const routeSelect = document.getElementById("shopRouteSelect");
  if (routeSelect) {
    routeSelect.innerHTML = window.appState.routes.map(r => `
      <option value="${r.id}">${r.name}</option>
    `).join('');
  }
  document.getElementById("shopNameInput").value = "";
  document.getElementById("shopOwnerInput").value = "";
  document.getElementById("shopPhoneInput").value = "";
  document.getElementById("shopAddressInput").value = "";
  document.getElementById("shopLatInput").value = "";
  document.getElementById("shopLngInput").value = "";
  const gpsText = document.getElementById("gpsStatusText");
  if (gpsText) {
    gpsText.textContent = "Location not captured yet";
    gpsText.className = "text-[11px] text-slate-500 mt-1 font-mono";
  }
  window.openModal("addShopModal");
};

window.captureCurrentGPS = function() {
  const status = document.getElementById("gpsStatusText");
  status.textContent = "📍 Detecting GPS coordinates...";
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        document.getElementById("shopLatInput").value = pos.coords.latitude;
        document.getElementById("shopLngInput").value = pos.coords.longitude;
        status.textContent = `✅ Location captured: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
        status.className = "text-[11px] font-bold text-emerald-600 mt-1";
      },
      (err) => {
        status.textContent = "⚠️ GPS capture failed: " + err.message;
        status.className = "text-[11px] font-bold text-amber-600 mt-1";
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  } else {
    status.textContent = "⚠️ Geolocation is not supported on this browser/device.";
  }
};

// Edit Shop Modal
window.openEditShopModal = function(shopId) {
  const shop = window.appState.shops.find(s => s.id === shopId);
  if (!shop) return;
  document.getElementById("editShopId").value = shop.id;
  const routeSelect = document.getElementById("editShopRouteSelect");
  routeSelect.innerHTML = window.appState.routes.map(r => `
    <option value="${r.id}" ${r.id === shop.routeId ? 'selected' : ''}>${r.name}</option>
  `).join('');
  document.getElementById("editShopNameInput").value = shop.name || "";
  document.getElementById("editShopOwnerInput").value = shop.ownerName || "";
  document.getElementById("editShopPhoneInput").value = shop.phone || "";
  document.getElementById("editShopAddressInput").value = shop.address || "";
  document.getElementById("editShopLatInput").value = shop.latitude || "";
  document.getElementById("editShopLngInput").value = shop.longitude || "";
  window.openModal("editShopModal");
};

// Shop Details & Order History Modal
window.openShopDetailsModal = function(shopId) {
  const details = window.appState.getShopDetails(shopId);
  if (!details) return;
  const { shop, route, orders, totalSales } = details;
  const container = document.getElementById("shopDetailsContent");
  container.innerHTML = `
    <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider">${route ? route.name : 'Unassigned Route'}</div>
        <h4 class="text-xl font-black text-slate-900 mt-0.5">${shop.name}</h4>
        <div class="text-xs text-slate-500 mt-1 flex flex-wrap gap-x-4 gap-y-1">
          <span>Manager: <b>${shop.ownerName || 'N/A'}</b></span>
          <span>Phone: <b>${shop.phone || 'N/A'}</b></span>
          <span>Address: ${shop.address || 'Local Market'}</span>
        </div>
        ${shop.latitude ? `
          <div class="text-xs text-emerald-600 font-mono mt-1 flex items-center gap-1 font-bold">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-red-500"></i>
            <span>GPS: ${shop.latitude.toFixed(4)}, ${shop.longitude.toFixed(4)}</span>
            <a href="https://www.google.com/maps?q=${shop.latitude},${shop.longitude}" target="_blank" class="text-blue-600 underline ml-2">Open in Maps</a>
          </div>
        ` : ''}
      </div>

      <div class="flex items-center gap-2">
        <button onclick="window.closeModal('shopDetailsModal'); window.openEditShopModal('${shop.id}');"
          class="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all">
          <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
          <span>Edit Store</span>
        </button>
        <button onclick="window.closeModal('shopDetailsModal'); window.deleteShop('${shop.id}');"
          class="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold transition-all" title="Delete Store">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    </div>

    <!-- Store KPI Metrics -->
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
      <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Lifetime Bookings</span>
        <div class="text-lg font-black text-slate-900 font-mono mt-0.5">₹${totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
      </div>
      <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Total Orders Booked</span>
        <div class="text-lg font-black text-blue-600 font-mono mt-0.5">${orders.length} Invoices</div>
      </div>
      <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs col-span-2 sm:col-span-1">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Last Order Date</span>
        <div class="text-xs font-bold text-slate-700 mt-1">${orders.length > 0 ? new Date(orders[0].createdAt).toLocaleDateString([], { dateStyle: 'medium' }) : 'No Orders Yet'}</div>
      </div>
    </div>

    <!-- Past Orders List -->
    <div>
      <div class="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between">
        <span>Order History (${orders.length})</span>
        <span class="text-[11px] text-slate-400 font-normal">Recent orders</span>
      </div>

      <div class="overflow-x-auto rounded-xl border border-slate-200 max-h-60">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-500 font-bold border-b border-slate-200 sticky top-0">
            <tr>
              <th class="py-2.5 px-3">Invoice #</th>
              <th class="py-2.5 px-3">Date</th>
              <th class="py-2.5 px-3">Salesman</th>
              <th class="py-2.5 px-3">Items</th>
              <th class="py-2.5 px-3 text-right">Amount</th>
              <th class="py-2.5 px-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${orders.length > 0 ? orders.map(ord => `
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="py-2 px-3 font-mono font-bold text-purple-700">${ord.invoiceNumber}</td>
                <td class="py-2 px-3 text-slate-500 font-mono text-[11px]">${ord.createdAt.split('T')[0]}</td>
                <td class="py-2 px-3 text-slate-700 font-medium">${ord.agentName}</td>
                <td class="py-2 px-3 text-slate-600">${ord.items.length} lines</td>
                <td class="py-2 px-3 text-right font-mono font-bold text-slate-900">₹${ord.totalAmount.toLocaleString('en-IN')}</td>
                <td class="py-2 px-3 text-center">
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${ord.status === 'BILLED' ? 'bg-purple-50 text-purple-700' : 'bg-amber-50 text-amber-700'}">
                    ${ord.status}
                  </span>
                </td>
              </tr>
            `).join('') : `
              <tr>
                <td colspan="6" class="py-8 text-center text-slate-400">No order history recorded for this store yet.</td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;
  window.openModal("shopDetailsModal");
};

// Add Product Modal
window.openAddProductModal = function() {
  document.getElementById("prodNameInput").value = "";
  document.getElementById("prodSkuInput").value = "";
  document.getElementById("prodDistributorInput").value = "";
  document.getElementById("prodUnitInput").value = "Bottle";
  document.getElementById("prodCostPriceInput").value = "";
  document.getElementById("prodPriceInput").value = "";
  document.getElementById("prodStockInput").value = "100";
  document.getElementById("prodAlertInput").value = "20";
  if (document.getElementById("prodBarcodeInput")) document.getElementById("prodBarcodeInput").value = "";
  if (document.getElementById("prodHsnInput")) document.getElementById("prodHsnInput").value = "";
  if (document.getElementById("prodBrandInput")) document.getElementById("prodBrandInput").value = "Spanish Trading";
  if (document.getElementById("prodGodownInput")) document.getElementById("prodGodownInput").value = "Main Location";
  if (document.getElementById("prodMaterialTypeInput")) document.getElementById("prodMaterialTypeInput").value = "Finished Goods";
  if (document.getElementById("prodMrpInput")) document.getElementById("prodMrpInput").value = "";
  if (document.getElementById("prodOpeningStockInput")) document.getElementById("prodOpeningStockInput").value = "";
  if (document.getElementById("prodOpeningRateInput")) document.getElementById("prodOpeningRateInput").value = "";
  window.openModal("addProductModal");
};

// Edit Product Modal
window.openEditProductModal = function(productId) {
  const p = window.appState.products.find(prod => prod.id === productId);
  if (!p) return;
  document.getElementById("editProdId").value = p.id;
  document.getElementById("editProdNameInput").value = p.name || "";
  document.getElementById("editProdSkuInput").value = p.sku || "";
  document.getElementById("editProdDistributorInput").value = p.distributor || "";
  document.getElementById("editProdCategoryInput").value = p.category || "Food Products";
  document.getElementById("editProdUnitInput").value = p.unit || "Pcs";
  document.getElementById("editProdCostPriceInput").value = p.costPrice || Math.round(p.price * 0.8) || "";
  document.getElementById("editProdPriceInput").value = p.price || "";
  document.getElementById("editProdGstRateInput").value = p.gstRate !== undefined ? p.gstRate : 5;
  document.getElementById("editProdStockInput").value = p.currentStock || 0;
  document.getElementById("editProdAlertInput").value = p.minAlertLevel || 10;
  if (document.getElementById("editProdBarcodeInput")) document.getElementById("editProdBarcodeInput").value = p.barcode || "";
  if (document.getElementById("editProdHsnInput")) document.getElementById("editProdHsnInput").value = p.hsn || "";
  if (document.getElementById("editProdBrandInput")) document.getElementById("editProdBrandInput").value = p.brand || "Spanish Trading";
  if (document.getElementById("editProdGodownInput")) document.getElementById("editProdGodownInput").value = p.godown || "Main Location";
  if (document.getElementById("editProdMaterialTypeInput")) document.getElementById("editProdMaterialTypeInput").value = p.materialType || "Finished Goods";
  if (document.getElementById("editProdMrpInput")) document.getElementById("editProdMrpInput").value = p.mrp || "";
  if (document.getElementById("editProdOpeningStockInput")) document.getElementById("editProdOpeningStockInput").value = p.openingStock !== undefined ? p.openingStock : (p.currentStock || 0);
  if (document.getElementById("editProdOpeningRateInput")) document.getElementById("editProdOpeningRateInput").value = p.openingStockRate !== undefined ? p.openingStockRate : (p.costPrice || 0);
  window.openModal("editProductModal");
};

// Voucher Modal
window.openVoucherModal = function(type = "PAYMENT") {
  document.getElementById("vchTypeInput").value = type;
  document.getElementById("voucherModalTitle").textContent = type === "PAYMENT" ? "New Payment Voucher" : "New Receipt Voucher";
  document.getElementById("vchDateInput").value = new Date().toISOString().split("T")[0];
  document.getElementById("vchLedgerInput").value = "";
  document.getElementById("vchAmountInput").value = "";
  document.getElementById("vchNarrationInput").value = "";
  window.openModal("voucherModal");
};

// Collection & Signature Modal
window.openCollectionModal = function(orderId) {
  const ord = window.appState.orders.find(o => o.id === orderId);
  if (!ord) return;
  document.getElementById("colOrderIdInput").value = ord.id;
  document.getElementById("colInvoiceDisplay").textContent = ord.invoiceNumber;
  document.getElementById("colShopDisplay").textContent = ord.shopName;
  document.getElementById("colTotalDisplay").textContent = `Bill Amount: ₹${(ord.totalAmount || 0).toFixed(2)} | Balance: ₹${(ord.balanceAmount !== undefined ? ord.balanceAmount : (ord.totalAmount || 0)).toFixed(2)}`;
  document.getElementById("colAmountInput").value = ord.collectedAmount !== undefined ? ord.collectedAmount : 0;
  document.getElementById("colSignatureInput").value = ord.signature || "";
  window.openModal("collectionModal");
};

// ERP Purchase/Return/PO Modal
window.openErpTxModal = function(kind, label) {
  document.getElementById("erpTxKindInput").value = kind;
  document.getElementById("erpTxModalTitle").textContent = `New ${label}`;
  document.getElementById("erpTxDateInput").value = new Date().toISOString().split("T")[0];
  document.getElementById("erpTxPartyInput").value = "";
  document.getElementById("erpTxAmountInput").value = "";
  document.getElementById("erpTxNotesInput").value = "";
  window.openModal("erpTxModal");
};

// Add Supplier Modal
window.openSupplierModal = function() {
  document.getElementById("supNameInput").value = "";
  document.getElementById("supPhoneInput").value = "";
  document.getElementById("supGstInput").value = "";
  document.getElementById("supAddressInput").value = "";
  window.openModal("supplierModal");
};

// Edit Staff Modal
window.openEditStaffModal = function(staffId) {
  const u = window.appState.users.find(user => user.id === staffId);
  if (!u) return;
  document.getElementById("editStaffId").value = u.id;
  document.getElementById("editStaffNameInput").value = u.fullName || "";
  document.getElementById("editStaffPhoneInput").value = u.phone || "";
  document.getElementById("editStaffRoleInput").value = u.role || "FIELD_AGENT";
  document.getElementById("editStaffBaseSalaryInput").value = u.baseSalary || 20000;
  document.getElementById("editStaffPasswordInput").value = "";
  window.openModal("editStaffModal");
};

// Staff Comprehensive Details, Collections & Attendance Calendar
window.openStaffDetailsModal = function(staffId, targetYear = new Date().getFullYear(), targetMonth = new Date().getMonth()) {
  const details = window.appState.getStaffDetails(staffId, targetYear, targetMonth);
  if (!details) return;
  const { user, totalSales, ordersCount, totalDiscounts, uniqueShops, dailyLog, calendarDays, monthName } = details;

  const container = document.getElementById("staffDetailsContent");
  container.innerHTML = `
    <!-- Top Staff Overview -->
    <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div class="flex items-center gap-3.5">
        <div class="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black text-lg flex items-center justify-center shadow-md shadow-blue-500/20">
          ${user.fullName.charAt(0).toUpperCase()}
        </div>
        <div>
          <h4 class="text-xl font-black text-slate-900">${user.fullName}</h4>
          <div class="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
            <span class="font-bold text-blue-700">${user.role === 'FIELD_AGENT' ? 'Field Sales Representative' : 'Billing & Operations'}</span>
            <span>•</span>
            <span class="font-mono">${user.phone || user.username}</span>
            <span>•</span>
            <span class="font-semibold">Base: ₹${(user.baseSalary || 20000).toLocaleString('en-IN')}/mo</span>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <button onclick="window.downloadStaffStatementPDF(window.currentViewingStaffData)"
          class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all">
          <i data-lucide="file-down" class="w-4 h-4"></i>
          <span>Download Statement (PDF)</span>
        </button>
        <button onclick="window.closeModal('staffDetailsModal'); window.openEditStaffModal('${user.id}');"
          class="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl text-xs transition-all">
          Edit Profile
        </button>
      </div>
    </div>

    <!-- Overall Staff KPIs -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Total Sales Generated</span>
        <div class="text-xl font-black text-slate-900 font-mono mt-1">₹${totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
        <div class="text-[11px] text-slate-500 mt-0.5">${ordersCount} Lifetime Orders</div>
      </div>

      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Total Discounts Given</span>
        <div class="text-xl font-black text-red-600 font-mono mt-1">₹${totalDiscounts.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
        <div class="text-[11px] text-slate-500 mt-0.5">Price reductions applied</div>
      </div>

      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Outlets Visited</span>
        <div class="text-xl font-black text-purple-600 font-mono mt-1">${uniqueShops} Stores</div>
        <div class="text-[11px] text-slate-500 mt-0.5">Retail customer touchpoints</div>
      </div>

      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Work Days This Month</span>
        <div class="text-xl font-black text-emerald-600 font-mono mt-1">${dailyLog.length} Days Active</div>
        <div class="text-[11px] text-slate-500 mt-0.5">In ${monthName}</div>
      </div>
    </div>

    <!-- Attendance & Sales Booking Calendar -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-slate-100">
        <div>
          <h5 class="text-sm font-bold text-slate-900 flex items-center gap-2">
            <i data-lucide="calendar" class="w-4 h-4 text-blue-600"></i>
            <span>Monthly Attendance & Route Sales Activity Calendar</span>
          </h5>
          <p class="text-xs text-slate-500">Days highlighted in green indicate verified route work with sales collections</p>
        </div>

        <div class="flex items-center gap-2 text-xs">
          <button onclick="window.openStaffDetailsModal('${user.id}', ${targetMonth === 0 ? targetYear - 1 : targetYear}, ${targetMonth === 0 ? 11 : targetMonth - 1})"
            class="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 font-bold text-slate-700">
            <i data-lucide="chevron-left" class="w-4 h-4"></i>
          </button>
          <span class="font-bold text-slate-800 px-2">${monthName}</span>
          <button onclick="window.openStaffDetailsModal('${user.id}', ${targetMonth === 11 ? targetYear + 1 : targetYear}, ${targetMonth === 11 ? 0 : targetMonth + 1})"
            class="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 font-bold text-slate-700">
            <i data-lucide="chevron-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>

      <!-- Calendar Grid -->
      <div class="grid grid-cols-7 gap-2 text-center text-xs">
        <div class="font-bold text-slate-400 py-1">Sun</div>
        <div class="font-bold text-slate-400 py-1">Mon</div>
        <div class="font-bold text-slate-400 py-1">Tue</div>
        <div class="font-bold text-slate-400 py-1">Wed</div>
        <div class="font-bold text-slate-400 py-1">Thu</div>
        <div class="font-bold text-slate-400 py-1">Fri</div>
        <div class="font-bold text-slate-400 py-1">Sat</div>

        ${calendarDays.map(cell => {
          if (!cell.dayNumber) {
            return `<div class="h-16 rounded-xl bg-slate-50/50 border border-transparent"></div>`;
          }
          if (cell.hasWork) {
            return `
              <div class="h-16 rounded-xl bg-emerald-50 border border-emerald-300 p-1.5 flex flex-col justify-between hover:bg-emerald-100/70 transition-all cursor-pointer shadow-xs"
                title="${cell.dateStr}: ₹${cell.salesAmount.toLocaleString('en-IN')} (${cell.ordersCount} orders)">
                <div class="flex justify-between items-center text-[10px] font-bold text-emerald-900">
                  <span>${cell.dayNumber}</span>
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                </div>
                <div class="text-[10px] font-mono font-black text-emerald-800 leading-tight">
                  ₹${cell.salesAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
                <div class="text-[9px] font-medium text-emerald-700">
                  ${cell.ordersCount} orders
                </div>
              </div>
            `;
          }
          return `
            <div class="h-16 rounded-xl bg-white border border-slate-100 p-1.5 flex flex-col justify-between text-slate-400">
              <span class="text-[10px] font-bold text-left">${cell.dayNumber}</span>
              <span class="text-[10px] text-slate-300">-</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Daily Collections Table for Month -->
    <div>
      <h5 class="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
        Daily Collections Log (${dailyLog.length} Active Days in ${monthName})
      </h5>

      <div class="overflow-x-auto rounded-xl border border-slate-200 max-h-60">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-500 font-bold border-b border-slate-200 sticky top-0">
            <tr>
              <th class="py-2.5 px-3">Date</th>
              <th class="py-2.5 px-3">Shops Serviced</th>
              <th class="py-2.5 px-3 text-center">Invoices</th>
              <th class="py-2.5 px-3 text-right">Discount Given</th>
              <th class="py-2.5 px-3 text-right">Daily Sales Amount</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${dailyLog.length > 0 ? dailyLog.map(d => `
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="py-2.5 px-3 font-mono font-bold text-slate-900">${d.date}</td>
                <td class="py-2.5 px-3 text-slate-700 font-medium">${d.outletsVisited} Outlets</td>
                <td class="py-2.5 px-3 text-center font-bold text-blue-700">${d.ordersCount}</td>
                <td class="py-2.5 px-3 text-right font-mono font-bold text-red-600">
                  ${d.discountsGiven > 0 ? `₹${d.discountsGiven.toLocaleString('en-IN')}` : '-'}
                </td>
                <td class="py-2.5 px-3 text-right font-mono font-black text-slate-900">
                  ₹${d.salesAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </td>
              </tr>
            `).join('') : `
              <tr>
                <td colspan="5" class="py-8 text-center text-slate-400">No route collections recorded for this month.</td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;

  window.currentViewingStaffData = details;
  window.openModal("staffDetailsModal");
};

// Van Dispatch & Vehicle Loading Sheet Manifest (വാഹനം ലോഡിംഗ് ഫോം)
window.openVanLoadingModal = function(routeId = "ALL", targetDate = new Date().toISOString().split("T")[0]) {
  const data = window.appState.getVanLoadingSheet(routeId, targetDate);
  const container = document.getElementById("vanLoadingModalContent");
  
  container.innerHTML = `
    <!-- Top Action & Meta Banner -->
    <div class="bg-slate-900 text-white p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <div class="text-xs font-bold text-purple-400 uppercase tracking-wider">Territory Route Dispatch</div>
        <h4 class="text-xl font-black text-white mt-0.5">${data.routeName}</h4>
        <div class="text-xs text-slate-300 mt-1 flex flex-wrap gap-x-4 gap-y-1">
          <span>Date: <b>${data.dateStr}</b></span>
          <span>Outlets Scheduled: <b>${data.totalShops} Stores</b></span>
          <span>Total Van Stock: <b>${data.totalUnits} Units</b></span>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <button onclick="window.downloadVanLoadingSheetPDF(window.currentVanLoadingData)"
          class="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-600/30 flex items-center gap-1.5 transition-all">
          <i data-lucide="file-down" class="w-4 h-4"></i>
          <span>Download Loading Sheet (PDF)</span>
        </button>
      </div>
    </div>

    <!-- Van Total Worth Pill -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Total Items to Load</span>
        <div class="text-xl font-black text-purple-700 font-mono mt-0.5">${data.items.length} Product Lines</div>
      </div>
      <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Physical Quantity</span>
        <div class="text-xl font-black text-blue-700 font-mono mt-0.5">${data.totalUnits} Packages / Bags</div>
      </div>
      <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[10px] font-bold text-slate-400 uppercase">Total Delivery Value</span>
        <div class="text-xl font-black text-emerald-600 font-mono mt-0.5">₹${data.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
      </div>
    </div>

    <!-- Product Loading Checklist Table -->
    <div>
      <div class="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between">
        <span>Van Packing Checklist</span>
        <span class="text-slate-400 text-[11px] font-normal">Check off as goods are loaded into vehicle</span>
      </div>

      <div class="overflow-x-auto rounded-xl border border-slate-200 max-h-72">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-500 font-bold border-b border-slate-200 sticky top-0">
            <tr>
              <th class="py-2.5 px-3 w-8">#</th>
              <th class="py-2.5 px-3">SKU</th>
              <th class="py-2.5 px-3">Product Description</th>
              <th class="py-2.5 px-3">Category</th>
              <th class="py-2.5 px-3 text-center">Qty to Load</th>
              <th class="py-2.5 px-3">Outlets</th>
              <th class="py-2.5 px-3 text-center">Verify</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${data.items.length > 0 ? data.items.map((it, idx) => `
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="py-2.5 px-3 text-slate-400 text-center">${idx + 1}</td>
                <td class="py-2.5 px-3 font-mono text-[11px] font-semibold text-slate-600">${it.sku}</td>
                <td class="py-2.5 px-3 font-bold text-slate-900">${it.name}</td>
                <td class="py-2.5 px-3 text-slate-500">${it.category} • ${it.unit}</td>
                <td class="py-2.5 px-3 text-center">
                  <span class="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 font-black font-mono text-sm border border-purple-200">
                    ${it.totalQty} ${it.unit}
                  </span>
                </td>
                <td class="py-2.5 px-3 text-slate-600 font-medium">${it.shopsCount} stores</td>
                <td class="py-2.5 px-3 text-center">
                  <input type="checkbox" class="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500 cursor-pointer">
                </td>
              </tr>
            `).join('') : `
              <tr>
                <td colspan="7" class="py-8 text-center text-slate-400">No goods scheduled for delivery on this date.</td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;

  window.currentVanLoadingData = data;
  window.openModal("vanLoadingModal");
};

// Deletion Handlers
window.deleteShop = async function(shopId) {
  if (confirm("Are you sure you want to delete this store from CRM?")) {
    await window.appState.deleteShop(shopId);
    window.showToast("Store deleted successfully!");
  }
};

window.bulkDeleteShops = async function(shopIds) {
  if (confirm(`Are you sure you want to delete ${shopIds.length} selected stores?`)) {
    await window.appState.bulkDeleteShops(shopIds);
    window.showToast(`${shopIds.length} stores deleted successfully!`);
  }
};

window.deleteProduct = async function(productId) {
  if (confirm("Are you sure you want to remove this product from the master catalog?")) {
    await window.appState.deleteProduct(productId);
    window.showToast("Product deleted successfully!");
  }
};

window.bulkDeleteProducts = async function(productIds) {
  if (confirm(`Are you sure you want to delete ${productIds.length} selected products?`)) {
    await window.appState.bulkDeleteProducts(productIds);
    window.showToast(`${productIds.length} products deleted!`);
  }
};

window.deleteStaff = async function(staffId) {
  try {
    if (confirm("Are you sure you want to delete this staff account?")) {
      await window.appState.deleteUser(staffId);
      window.showToast("Staff account deleted successfully!");
    }
  } catch (err) {
    alert(err.message);
  }
};

window.bulkDeleteStaff = async function(staffIds) {
  try {
    if (confirm(`Are you sure you want to delete ${staffIds.length} selected staff accounts?`)) {
      await window.appState.bulkDeleteUsers(staffIds);
      window.showToast("Staff accounts deleted successfully!");
    }
  } catch (err) {
    alert(err.message);
  }
};

window.deleteOrder = async function(orderId) {
  if (confirm("Are you sure you want to delete this order? Inventory stock will be restored.")) {
    await window.appState.deleteOrder(orderId);
    window.showToast("Order completely removed!");
  }
};

// Log Rejection / Return Modal
window.openLogRejectionModal = function(defaultProductId = null) {
  const select = document.getElementById("rejectionProductSelect");
  if (select && window.appState) {
    select.innerHTML = '<option value="">-- General / Select Product --</option>' + 
      window.appState.products.map(p => `
        <option value="${p.id}" ${p.id === defaultProductId ? 'selected' : ''}>${p.name} (${p.sku || p.id})</option>
      `).join('');
  }
  document.getElementById("rejectionQtyInput").value = "";
  document.getElementById("rejectionNotesInput").value = "";
  window.openModal("logRejectionModal");
};

// Restock Modal
window.openRestockModal = function(productId, productName, unit) {
  document.getElementById("restockProductId").value = productId;
  document.getElementById("restockProductNameDisplay").textContent = productName;
  document.getElementById("restockUnitDisplay").textContent = unit || "Pcs";
  document.getElementById("restockQtyInput").value = "";
  document.getElementById("restockNotesInput").value = "";
  window.openModal("restockModal");
};

// Firebase Config Modal
window.openFirebaseModal = function() {
  const cfg = window.storageService.firebaseConfig;
  document.getElementById("fbApiKey").value = cfg.apiKey || "";
  document.getElementById("fbProjectId").value = cfg.projectId || "";
  document.getElementById("fbAppId").value = cfg.appId || "";
  document.getElementById("fbAuthDomain").value = cfg.authDomain || "";
  document.getElementById("fbStorageBucket").value = cfg.storageBucket || "";
  window.openModal("firebaseModal");
};

// Edit Order Modal
window.openEditOrderModal = function(orderId) {
  const order = window.appState.orders.find(o => o.id === orderId);
  if (!order) return;
  document.getElementById("editOrderIdInput").value = orderId;
  document.getElementById("editOrderInvoiceDisplay").textContent = order.invoiceNumber;
  document.getElementById("editOrderShopDisplay").textContent = order.shopName;
  if (document.getElementById("editOrderRefNoInput")) document.getElementById("editOrderRefNoInput").value = order.refNo || "";
  if (document.getElementById("editOrderVehicleInput")) document.getElementById("editOrderVehicleInput").value = order.vehicle || "KL21V2875";
  if (document.getElementById("editOrderBillTypeInput")) document.getElementById("editOrderBillTypeInput").value = order.billType || "TVM B2C";
  if (document.getElementById("editOrderRemarksInput")) document.getElementById("editOrderRemarksInput").value = order.remarks || "";

  const itemsContainer = document.getElementById("editOrderItemsContainer");
  itemsContainer.innerHTML = order.items.map((it) => `
    <div class="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs gap-2">
      <div class="min-w-0 flex-1">
        <div class="font-bold text-slate-800 truncate">${it.productName}</div>
        <div class="text-[10px] text-slate-500">Rate: ₹${it.unitPrice} • ${it.unit || 'Pcs'}</div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <label class="text-[10px] font-bold text-slate-600">Qty</label>
        <input type="number" min="1" data-product-id="${it.productId}" value="${it.quantity}"
          class="edit-item-qty w-14 px-1.5 py-1 rounded-lg border border-slate-300 bg-white font-bold text-center focus:outline-none">
        <label class="text-[10px] font-bold text-emerald-700">Free</label>
        <input type="number" min="0" data-product-id="${it.productId}" value="${it.freeQty || 0}"
          class="edit-item-free w-12 px-1.5 py-1 rounded-lg border border-slate-300 bg-white font-bold text-center focus:outline-none">
      </div>
    </div>
  `).join('');

  window.openModal("editOrderModal");
};

// Global App Initialization
document.addEventListener("DOMContentLoaded", async () => {
  // Initialize App State & Persistent Storage
  await window.appState.init();

  // Listen to state changes
  window.appState.subscribe(() => {
    if (window.appState.currentUser) {
      window.router.navigate();
    }
  });

  // Modal Form Submissions Setup
  document.getElementById("addShopForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    await window.appState.createShop({
      routeId: document.getElementById("shopRouteSelect").value,
      name: document.getElementById("shopNameInput").value,
      ownerName: document.getElementById("shopOwnerInput").value,
      phone: document.getElementById("shopPhoneInput").value,
      address: document.getElementById("shopAddressInput").value,
      latitude: parseFloat(document.getElementById("shopLatInput").value) || null,
      longitude: parseFloat(document.getElementById("shopLngInput").value) || null
    });
    window.closeModal("addShopModal");
    window.showToast("New store outlet added successfully!");
  });

  document.getElementById("editShopForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const shopId = document.getElementById("editShopId").value;
    await window.appState.updateShop(shopId, {
      routeId: document.getElementById("editShopRouteSelect").value,
      name: document.getElementById("editShopNameInput").value,
      ownerName: document.getElementById("editShopOwnerInput").value,
      phone: document.getElementById("editShopPhoneInput").value,
      address: document.getElementById("editShopAddressInput").value,
      latitude: parseFloat(document.getElementById("editShopLatInput").value) || null,
      longitude: parseFloat(document.getElementById("editShopLngInput").value) || null
    });
    window.closeModal("editShopModal");
    window.showToast("Store details updated successfully!");
  });

  document.getElementById("addProductForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    await window.appState.addProduct({
      name: document.getElementById("prodNameInput").value,
      sku: document.getElementById("prodSkuInput").value,
      distributor: document.getElementById("prodDistributorInput").value,
      category: document.getElementById("prodCategoryInput").value,
      unit: document.getElementById("prodUnitInput").value,
      costPrice: document.getElementById("prodCostPriceInput").value,
      price: document.getElementById("prodPriceInput").value,
      gstRate: document.getElementById("prodGstRateInput").value,
      currentStock: document.getElementById("prodStockInput").value,
      minAlertLevel: document.getElementById("prodAlertInput").value,
      barcode: document.getElementById("prodBarcodeInput")?.value || "",
      hsn: document.getElementById("prodHsnInput")?.value || "",
      brand: document.getElementById("prodBrandInput")?.value || "",
      godown: document.getElementById("prodGodownInput")?.value || "Main Location",
      materialType: document.getElementById("prodMaterialTypeInput")?.value || "Finished Goods",
      mrp: document.getElementById("prodMrpInput")?.value || "",
      openingStock: document.getElementById("prodOpeningStockInput")?.value || "",
      openingStockRate: document.getElementById("prodOpeningRateInput")?.value || ""
    });
    window.closeModal("addProductModal");
    window.showToast("New product added to inventory!");
  });

  document.getElementById("editProductForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const prodId = document.getElementById("editProdId").value;
    await window.appState.updateProduct(prodId, {
      name: document.getElementById("editProdNameInput").value,
      sku: document.getElementById("editProdSkuInput").value,
      distributor: document.getElementById("editProdDistributorInput").value,
      category: document.getElementById("editProdCategoryInput").value,
      unit: document.getElementById("editProdUnitInput").value,
      costPrice: document.getElementById("editProdCostPriceInput").value,
      price: document.getElementById("editProdPriceInput").value,
      gstRate: document.getElementById("editProdGstRateInput").value,
      currentStock: document.getElementById("editProdStockInput").value,
      minAlertLevel: document.getElementById("editProdAlertInput").value,
      barcode: document.getElementById("editProdBarcodeInput")?.value,
      hsn: document.getElementById("editProdHsnInput")?.value,
      brand: document.getElementById("editProdBrandInput")?.value,
      godown: document.getElementById("editProdGodownInput")?.value,
      materialType: document.getElementById("editProdMaterialTypeInput")?.value,
      mrp: document.getElementById("editProdMrpInput")?.value,
      openingStock: document.getElementById("editProdOpeningStockInput")?.value,
      openingStockRate: document.getElementById("editProdOpeningRateInput")?.value
    });
    window.closeModal("editProductModal");
    window.showToast("Product master updated successfully!");
  });

  document.getElementById("editStaffForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const staffId = document.getElementById("editStaffId").value;
    await window.appState.updateUser(staffId, {
      fullName: document.getElementById("editStaffNameInput").value,
      phone: document.getElementById("editStaffPhoneInput").value,
      role: document.getElementById("editStaffRoleInput").value,
      baseSalary: document.getElementById("editStaffBaseSalaryInput").value,
      password: document.getElementById("editStaffPasswordInput").value
    });
    window.closeModal("editStaffModal");
    window.showToast("Staff account updated successfully!");
  });

  document.getElementById("logRejectionForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const channel = document.getElementById("rejectionChannelSelect").value;
      const count = document.getElementById("rejectionQtyInput").value;
      const notes = document.getElementById("rejectionNotesInput").value;
      await window.appState.logRejection({
        channel,
        count,
        reason: "Return / Damage",
        notes
      });
      window.closeModal("logRejectionModal");
      window.showToast("Return / Rejection logged successfully!");
    } catch (err) {
      alert(err.message);
    }
  });

  // Global Command/Ctrl + F shortcut to jump straight to product search
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f") {
      const searchBox = document.getElementById("productSearchInput") || document.getElementById("globalSearchInput");
      if (searchBox) {
        e.preventDefault();
        searchBox.focus();
        searchBox.select();
      }
    }
  });

  document.getElementById("restockForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const prodId = document.getElementById("restockProductId").value;
    const qty = document.getElementById("restockQtyInput").value;
    const notes = document.getElementById("restockNotesInput").value;
    await window.appState.restockProduct(prodId, qty, notes);
    window.closeModal("restockModal");
    window.showToast("Stock added to inventory successfully!");
  });

  document.getElementById("firebaseConfigForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const cfg = {
      apiKey: document.getElementById("fbApiKey").value.trim(),
      projectId: document.getElementById("fbProjectId").value.trim(),
      appId: document.getElementById("fbAppId").value.trim(),
      authDomain: document.getElementById("fbAuthDomain").value.trim(),
      storageBucket: document.getElementById("fbStorageBucket").value.trim()
    };
    window.storageService.saveFirebaseConfig(cfg);
    window.closeModal("firebaseModal");
    window.showToast("Firebase Cloud credentials saved successfully!");
  });

  document.getElementById("editOrderForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const orderId = document.getElementById("editOrderIdInput").value;
    const order = window.appState.orders.find(o => o.id === orderId);
    if (!order) return;

    const qtyInputs = document.querySelectorAll(".edit-item-qty");
    const freeInputs = document.querySelectorAll(".edit-item-free");
    const freeMap = {};
    freeInputs.forEach(inp => { freeMap[inp.getAttribute("data-product-id")] = parseFloat(inp.value) || 0; });

    const updatedItems = [];
    qtyInputs.forEach(input => {
      const prodId = input.getAttribute("data-product-id");
      const q = parseInt(input.value, 10);
      const oldItem = order.items.find(it => it.productId === prodId);
      if (oldItem && q > 0) {
        updatedItems.push({
          ...oldItem,
          productId: prodId,
          productName: oldItem.productName,
          quantity: q,
          freeQty: freeMap[prodId] !== undefined ? freeMap[prodId] : (oldItem.freeQty || 0),
          originalPrice: oldItem.originalPrice || oldItem.unitPrice,
          unitPrice: oldItem.unitPrice,
          isShortage: oldItem.isShortage
        });
      }
    });

    await window.appState.updateOrder(orderId, {
      items: updatedItems,
      refNo: document.getElementById("editOrderRefNoInput")?.value ?? order.refNo,
      vehicle: document.getElementById("editOrderVehicleInput")?.value ?? order.vehicle,
      billType: document.getElementById("editOrderBillTypeInput")?.value ?? order.billType,
      remarks: document.getElementById("editOrderRemarksInput")?.value ?? order.remarks
    });
    window.closeModal("editOrderModal");
    window.showToast("Order updated successfully!");
  });

  // Voucher Form Submit
  const voucherForm = document.getElementById("voucherForm");
  if (voucherForm) {
    voucherForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await window.appState.createVoucher({
        type: document.getElementById("vchTypeInput").value,
        date: document.getElementById("vchDateInput").value,
        billType: document.getElementById("vchBillTypeInput").value,
        ledger: document.getElementById("vchLedgerInput").value,
        amount: document.getElementById("vchAmountInput").value,
        paymentMode: document.getElementById("vchPayModeInput").value,
        narration: document.getElementById("vchNarrationInput").value
      });
      window.closeModal("voucherModal");
      window.showToast("Voucher saved successfully!");
    });
  }

  // Collection & Signature Form Submit
  const collectionForm = document.getElementById("collectionForm");
  if (collectionForm) {
    collectionForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await window.appState.updateOrderCollection(
        document.getElementById("colOrderIdInput").value,
        document.getElementById("colAmountInput").value,
        document.getElementById("colSignatureInput").value
      );
      window.closeModal("collectionModal");
      window.showToast("Collection & signature updated!");
    });
  }

  // ERP Purchase / Return / PO Form Submit
  const erpTxForm = document.getElementById("erpTxForm");
  if (erpTxForm) {
    erpTxForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await window.appState.createErpTransaction(
        document.getElementById("erpTxKindInput").value,
        {
          date: document.getElementById("erpTxDateInput").value,
          partyName: document.getElementById("erpTxPartyInput").value,
          totalAmount: document.getElementById("erpTxAmountInput").value,
          notes: document.getElementById("erpTxNotesInput").value
        }
      );
      window.closeModal("erpTxModal");
      window.showToast("Transaction record saved!");
    });
  }

  // Supplier Form Submit
  const supplierForm = document.getElementById("supplierForm");
  if (supplierForm) {
    supplierForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await window.appState.addSupplier({
        name: document.getElementById("supNameInput").value,
        phone: document.getElementById("supPhoneInput").value,
        gstNumber: document.getElementById("supGstInput").value,
        address: document.getElementById("supAddressInput").value
      });
      window.closeModal("supplierModal");
      window.showToast("Supplier added successfully!");
    });
  }

  const salaryForm = document.getElementById("salaryConfigForm");
  if (salaryForm) {
    salaryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const baseAgent = parseFloat(document.getElementById("baseFieldAgent").value) || 20000;
      const baseBilling = parseFloat(document.getElementById("baseBillingStaff").value) || 28000;
      const t4Sales = parseFloat(document.getElementById("t4Sales").value) || 200000;
      const t4Inc = parseFloat(document.getElementById("t4Inc").value) || 15000;
      const t3Sales = parseFloat(document.getElementById("t3Sales").value) || 120000;
      const t3Inc = parseFloat(document.getElementById("t3Inc").value) || 8000;
      const t2Sales = parseFloat(document.getElementById("t2Sales").value) || 75000;
      const t2Inc = parseFloat(document.getElementById("t2Inc").value) || 4500;
      const t1Sales = parseFloat(document.getElementById("t1Sales").value) || 50000;
      const t1Inc = parseFloat(document.getElementById("t1Inc").value) || 2500;

      await window.appState.updateSalaryConfig({
        baseSalaries: {
          SUPER_ADMIN: 50000,
          BILLING_STAFF: baseBilling,
          FIELD_AGENT: baseAgent
        },
        tiers: [
          { minSales: t4Sales, incentiveAmount: t4Inc, label: `Tier 4: Elite (> ₹${(t4Sales/100000).toFixed(1)}L)` },
          { minSales: t3Sales, incentiveAmount: t3Inc, label: `Tier 3: Gold (> ₹${(t3Sales/100000).toFixed(1)}L)` },
          { minSales: t2Sales, incentiveAmount: t2Inc, label: `Tier 2: Silver (> ₹${(t2Sales/1000).toFixed(0)}k)` },
          { minSales: t1Sales, incentiveAmount: t1Inc, label: `Tier 1: Bronze (> ₹${(t1Sales/1000).toFixed(0)}k)` }
        ]
      });

      window.closeModal("salaryConfigModal");
      window.showToast("Salary & Incentive configuration updated successfully!");
      if (window.switchAdminTab) window.switchAdminTab("salary");
    });
  }

  // Navigate to initial view
  window.router.navigate();
});

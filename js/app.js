/**
 * Main Application Controller & Router
 */

class Router {
  navigate() {
    const user = window.appState.currentUser;
    if (!user) {
      window.renderAuthView();
      return;
    }

    if (user.role === "SUPER_ADMIN") {
      window.renderAdminView();
    } else if (user.role === "FIELD_AGENT") {
      window.renderFieldView();
    } else if (user.role === "BILLING_STAFF") {
      window.renderBillingView();
    } else {
      window.renderAuthView();
    }
  }
}

window.router = new Router();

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
  const modal = document.getElementById("addShopModal");
  const routeSelect = document.getElementById("shopRouteSelect");
  routeSelect.innerHTML = window.appState.routes.map(r => `
    <option value="${r.id}">${r.name}</option>
  `).join('');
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

// Add Product Modal
window.openAddProductModal = function() {
  window.openModal("addProductModal");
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

  const itemsContainer = document.getElementById("editOrderItemsContainer");
  itemsContainer.innerHTML = order.items.map((it) => `
    <div class="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs">
      <div>
        <div class="font-bold text-slate-800">${it.productName}</div>
        <div class="text-[10px] text-slate-500">Unit Price: ₹${it.unitPrice}</div>
      </div>
      <div class="flex items-center gap-2">
        <label class="text-[11px] font-bold text-slate-600">Qty:</label>
        <input type="number" min="1" data-product-id="${it.productId}" value="${it.quantity}"
          class="edit-item-qty w-16 px-2 py-1 rounded-lg border border-slate-300 bg-white font-bold text-center focus:outline-none">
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
    // Re-render current view if user is logged in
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

  document.getElementById("addProductForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    await window.appState.addProduct({
      name: document.getElementById("prodNameInput").value,
      sku: document.getElementById("prodSkuInput").value,
      distributor: document.getElementById("prodDistributorInput").value,
      category: document.getElementById("prodCategoryInput").value,
      unit: document.getElementById("prodUnitInput").value,
      price: document.getElementById("prodPriceInput").value,
      currentStock: document.getElementById("prodStockInput").value,
      minAlertLevel: document.getElementById("prodAlertInput").value
    });
    window.closeModal("addProductModal");
    window.showToast("New product added to inventory!");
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
    const updatedItems = [];
    qtyInputs.forEach(input => {
      const prodId = input.getAttribute("data-product-id");
      const q = parseInt(input.value, 10);
      const oldItem = order.items.find(it => it.productId === prodId);
      if (oldItem && q > 0) {
        updatedItems.push({
          productId: prodId,
          productName: oldItem.productName,
          quantity: q,
          unitPrice: oldItem.unitPrice,
          isShortage: oldItem.isShortage
        });
      }
    });

    await window.appState.updateOrderItems(orderId, updatedItems);
    window.closeModal("editOrderModal");
    window.showToast("Order quantities updated successfully!");
  });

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

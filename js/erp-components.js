/**
 * Spanish Trading ERP Shared UI Components
 * Used by both Super Admin Panel and Billing Desk
 * Implements: Dashboard, Quick Search, Stock Report, Sales Register,
 * Sales Bill, Payment & Receipt Vouchers, Area Wise Item Report,
 * Route Customer Bill Details, My Menu, and Purchases/Returns Hub
 */

(function() {
  const esc = (v) => String(v === undefined || v === null ? "" : v)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmt = (n) => (parseFloat(n) || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmt0 = (n) => (parseFloat(n) || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

  function exportCSV(filename, headers, rows) {
    const csvLines = [
      headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(","),
      ...rows.map(r => r.map(c => `"${String(c === undefined || c === null ? "" : c).replace(/"/g, '""')}"`).join(","))
    ];
    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (window.showToast) window.showToast(`Exported ${filename}`);
  }

  function exportTablePDF(title, headers, rows, filename) {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      window.print();
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: headers.length > 7 ? "l" : "p", unit: "mm", format: "a4" });
    doc.setFillColor(12, 74, 110);
    doc.rect(0, 0, doc.internal.pageSize.getWidth(), 22, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Spanish Trading - " + title, 14, 11);
    doc.setFontSize(8.5);
    doc.setFont("helvetica", "normal");
    doc.text(`Branch: ${window.appState.activeBranch || "Trivandrum"}  |  Generated: ${new Date().toLocaleString()}`, 14, 17);
    doc.autoTable({
      startY: 26,
      head: [headers],
      body: rows,
      theme: "grid",
      headStyles: { fillColor: [2, 102, 165], textColor: 255, fontSize: 7.5 },
      styles: { fontSize: 7, cellPadding: 2 }
    });
    doc.save(filename);
    if (window.showToast) window.showToast(`Downloaded ${filename}`);
  }

  function paginate(list, page, pageSize) {
    const size = pageSize === "ALL" ? Math.max(1, list.length) : parseInt(pageSize, 10) || 10;
    const totalPages = Math.max(1, Math.ceil(list.length / size));
    const safePage = Math.min(Math.max(1, page || 1), totalPages);
    const start = (safePage - 1) * size;
    return {
      items: list.slice(start, start + size),
      page: safePage,
      totalPages,
      startIdx: list.length === 0 ? 0 : start + 1,
      endIdx: Math.min(list.length, start + size),
      total: list.length
    };
  }

  function renderPaginationBar(pg, onChangeFnName) {
    if (pg.total === 0) return "";
    return `
      <div class="px-4 py-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>Showing <b>${pg.startIdx}</b> to <b>${pg.endIdx}</b> of <b>${pg.total}</b> entries</span>
        <div class="flex items-center gap-1">
          <button onclick="${onChangeFnName}(${pg.page - 1})" ${pg.page <= 1 ? "disabled" : ""}
            class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 font-semibold">Previous</button>
          <span class="px-2.5 py-1 rounded-lg bg-sky-700 text-white font-bold">${pg.page} / ${pg.totalPages}</span>
          <button onclick="${onChangeFnName}(${pg.page + 1})" ${pg.page >= pg.totalPages ? "disabled" : ""}
            class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 font-semibold">Next</button>
        </div>
      </div>
    `;
  }

  function getUniqueAreas() {
    const set = new Set(window.ERP_MASTERS.areas);
    (window.appState.orders || []).forEach(o => { if (o.area) set.add(o.area); });
    return Array.from(set).sort();
  }

  // Persistent filter states
  const erpState = window._erpUiState || {
    quickType: "Sales",
    quickQuery: "",
    stock: { endDate: new Date().toISOString().split("T")[0], godown: "ALL", hsn: "", category: "ALL", brand: "ALL", tax: "ALL", item: "", materialType: "ALL", closingStk: "ALL", search: "", pageSize: "10", page: 1, hiddenCols: {} },
    salesReg: { startDate: "", endDate: "", vehicle: "ALL", area: "ALL", billType: "ALL", search: "", pageSize: "10", page: 1, selected: new Set() },
    voucherPay: { billType: "ALL", search: "", pageSize: "10", page: 1 },
    voucherRec: { billType: "ALL", search: "", pageSize: "10", page: 1 },
    areaItem: { startDate: "", endDate: "", area: "ALL", userId: "ALL", vehicle: "ALL", branch: "ALL", billType: "ALL", item: "", search: "", showFilters: true },
    routeBills: { startDate: "", endDate: "", area: "ALL", routeId: "ALL", userId: "ALL", vehicle: "ALL", branch: "ALL", billType: "ALL", search: "", pageSize: "10", page: 1 },
    bill: null
  };
  window._erpUiState = erpState;

  function initBillDraft() {
    const st = window.appState;
    const today = new Date().toISOString().split("T")[0];
    if (!erpState.bill) {
      const nextCount = st.orders.filter(o => (o.invoiceNumber || "").startsWith("TVM/C")).length;
      erpState.bill = {
        subTab: "sales",
        gstMode: "INCLUDED",
        gstType: "B2C",
        saleRateType: "Sale Rate",
        invoiceDate: today,
        billType: "TVM B2C",
        paymentMode: "Cash",
        shopId: "",
        billingName: "",
        billingPhone: "",
        billingAddress: "",
        refNo: "",
        invoicePreview: `TVM/C${11947 + nextCount}`,
        items: [],
        entry: { productId: "", productQuery: "", godown: "Main Location", qty: "", freeQty: "0", unit: "Bottle", gstRate: "18", uPrice: "", disAmt: "", disPct: "" },
        bankName: "",
        bankAmount: "",
        cashAmount: "",
        creditAmount: "",
        remarks: "",
        distance: "",
        vehicle: "KL21V2875",
        salesMan: st.currentUser ? st.currentUser.fullName : "Trivandrum",
        packedBy: "",
        packingDetails: "",
        extraDiscount: "0",
        additionalLedgerName: "",
        additionalLedgerAmount: "0",
        printSize: "FULL"
      };
    }
    return erpState.bill;
  }

  // -----------------------------------------
  // 1. QUICK SEARCH BAR (Screenshot 3)
  // -----------------------------------------
  function renderQuickSearchBar(onGo) {
    window._erpQuickGo = function() {
      const sel = document.getElementById("erpQuickTypeSel");
      const inp = document.getElementById("erpQuickSearchInp");
      erpState.quickType = sel ? sel.value : "Sales";
      erpState.quickQuery = inp ? inp.value.trim() : "";
      const t = erpState.quickType;
      if (t === "Sales" || t === "Sales Order") {
        erpState.salesReg.search = erpState.quickQuery;
        erpState.salesReg.page = 1;
        onGo("sales_register");
      } else if (t === "Item") {
        erpState.stock.search = erpState.quickQuery;
        erpState.stock.item = erpState.quickQuery;
        erpState.stock.page = 1;
        onGo("stock_report");
      } else if (t === "Customers") {
        erpState.routeBills.search = erpState.quickQuery;
        erpState.routeBills.page = 1;
        onGo("route_customer_bills");
      } else if (t === "Purchase" || t === "Purchase Order" || t === "Purchase Return" || t === "Sales Return" || t === "Suppliers") {
        window._erpTxSubTab = t;
        onGo("purchases_returns");
      }
    };

    const opts = ["Sales", "Purchase", "Customers", "Suppliers", "Item", "Sales Order", "Sales Return", "Purchase Order", "Purchase Return"];
    return `
      <div class="hidden lg:flex items-center bg-slate-100 rounded-xl border border-slate-200 overflow-hidden shadow-inner">
        <select id="erpQuickTypeSel" class="bg-white text-xs font-bold text-slate-700 px-2.5 py-2 border-r border-slate-200 outline-none cursor-pointer">
          ${opts.map(o => `<option value="${o}" ${erpState.quickType === o ? "selected" : ""}>${o}</option>`).join("")}
        </select>
        <input id="erpQuickSearchInp" type="text" value="${esc(erpState.quickQuery)}"
          placeholder="Search ${esc(erpState.quickType)}..."
          onkeydown="if(event.key==='Enter') window._erpQuickGo()"
          class="bg-white px-3 py-2 text-xs text-slate-800 w-52 xl:w-72 outline-none">
        <button onclick="window._erpQuickGo()"
          class="px-3.5 py-2 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-black transition-colors">Go!</button>
      </div>
    `;
  }

  // -----------------------------------------
  // 2. DASHBOARD SUMMARY (Screenshot 2)
  // -----------------------------------------
  function renderDashboardView(container, onNavigate) {
    const st = window.appState;
    const sum = st.getDashboardSummary();
    const activeMenus = sum.activeMenus || [];

    const cards = [
      { title: "TODAY'S SALES", icon: "list", color: "bg-emerald-600", tab: "sales_register", lines: [`Cash : ${sum.todaySalesCashCount} (₹${fmt0(sum.todaySalesCashAmt)})`, `Credit : ${sum.todaySalesCreditCount} (₹${fmt0(sum.todaySalesCreditAmt)})`] },
      { title: "TODAY'S PURCHASE", icon: "shopping-bag", color: "bg-amber-500", tab: "purchases_returns", sub: "Purchase", lines: [`${sum.todayPurchaseCount}`, `₹${fmt0(sum.todayPurchaseAmt)}`] },
      { title: "SALES ORDER", icon: "clipboard-list", color: "bg-emerald-600", tab: "sales_register", lines: [`${sum.salesOrderCount} Pending`, `₹${fmt0(sum.salesOrderAmt)}`] },
      { title: "PURCHASE ORDER", icon: "package-plus", color: "bg-amber-500", tab: "purchases_returns", sub: "Purchase Order", lines: [`${sum.purchaseOrderCount}`] },
      { title: "SALES RETURN", icon: "rotate-ccw", color: "bg-rose-600", tab: "purchases_returns", sub: "Sales Return", lines: [`${sum.salesReturnCount}`] },
      { title: "PURCHASE RETURN", icon: "undo-2", color: "bg-rose-600", tab: "purchases_returns", sub: "Purchase Return", lines: [`${sum.purchaseReturnCount}`] }
    ];

    window._erpDashClick = function(tab, sub) {
      if (sub) window._erpTxSubTab = sub;
      onNavigate(tab);
    };

    container.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">Spanish Trading — Dashboard</h2>
            <p class="text-xs text-slate-500 mt-0.5">
              Branch: <b>${esc(st.activeBranch || "Trivandrum")}</b>
              ${sum.showingLatest ? ` • Showing latest active day (<b>${esc(sum.referenceDate)}</b>)` : ` • Date: <b>${esc(sum.referenceDate)}</b>`}
            </p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="window._erpDashClick('sales_bill')" class="px-3.5 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm">
              <i data-lucide="file-plus-2" class="w-4 h-4"></i><span>New Sales Bill</span>
            </button>
            <button onclick="window._erpDashClick('stock_report')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm">
              <i data-lucide="boxes" class="w-4 h-4"></i><span>Stock Report</span>
            </button>
          </div>
        </div>

        <!-- 6 Core ERP Dashboard Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${cards.map(c => `
            <div onclick="window._erpDashClick('${c.tab}', '${c.sub || ""}')"
              class="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden flex items-stretch min-h-[104px]">
              <div class="${c.color} w-20 flex items-center justify-center text-white shrink-0">
                <i data-lucide="${c.icon}" class="w-9 h-9"></i>
              </div>
              <div class="p-4 flex flex-col justify-center min-w-0">
                <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">${c.title}</div>
                ${c.lines.map((ln, idx) => `<div class="${idx === 0 ? 'text-lg font-black text-slate-900' : 'text-xs font-bold text-slate-600'} font-mono leading-tight mt-0.5">${ln}</div>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>

        <!-- Active My Menu Shortcuts -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="text-sm font-black text-slate-900 flex items-center gap-2">
                <i data-lucide="layout-grid" class="w-4 h-4 text-sky-700"></i>
                <span>Quick Menu Shortcuts (From My Menu Settings)</span>
              </h3>
              <p class="text-[11px] text-slate-500">Toggle active shortcuts anytime in Settings → My Menu</p>
            </div>
            <button onclick="window._erpDashClick('my_menu')" class="text-xs font-bold text-sky-700 hover:underline">Manage My Menu →</button>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            ${activeMenus.length > 0 ? activeMenus.map(m => `
              <button onclick="window._erpDashClick('${m.key}')"
                class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 text-left transition-all flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-lg bg-sky-700 text-white flex items-center justify-center shrink-0">
                  <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">${esc(m.label)}</div>
                  <div class="text-[10px] text-slate-500">${esc(m.section)}</div>
                </div>
              </button>
            `).join("") : `<div class="col-span-full text-xs text-slate-400 py-4 text-center">No shortcuts active. Enable them in Settings → My Menu.</div>`}
          </div>
        </div>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
  }

  // -----------------------------------------
  // 3. STOCK REPORT (Screenshot 1)
  // -----------------------------------------
  function renderStockReportView(container) {
    const st = window.appState;
    const f = erpState.stock;
    const godowns = Array.from(new Set([...window.ERP_MASTERS.godowns, ...st.products.map(p => p.godown).filter(Boolean)]));
    const categories = Array.from(new Set(st.products.map(p => p.category).filter(Boolean)));
    const brands = Array.from(new Set(st.products.map(p => p.brand).filter(Boolean)));
    const matTypes = Array.from(new Set([...window.ERP_MASTERS.materialTypes, ...st.products.map(p => p.materialType).filter(Boolean)]));

    const { rows, totals } = st.getStockReport(f);
    const pg = paginate(rows, f.page, f.pageSize);

    const cols = [
      { key: "barcode", label: "Barcode" },
      { key: "taxPct", label: "Tax%" },
      { key: "godown", label: "Godown" },
      { key: "openingStock", label: "Opening Stock" },
      { key: "openingStockRate", label: "Opening Stock Rate" },
      { key: "openingStockValue", label: "Opening Stock Value" },
      { key: "closingStock", label: "Closing Stock" },
      { key: "closingStockRate", label: "Closing Stock Rate" },
      { key: "closingStockValue", label: "Closing Stock Value" },
      { key: "closingStockValueTaxInc", label: "Closing Stock Value (Tax Included)" }
    ];
    const vis = (k) => !f.hiddenCols[k];

    container.innerHTML = `
      <div class="space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 class="text-xl font-black text-slate-900">Stock Report</h2>
              <p class="text-xs text-slate-500">Opening & Closing stock valuation with Barcode, Godown, HSN, Brand & GST calculation</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="window._erpToggleColPanel()" class="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold">Set InVisible</button>
              <button onclick="window.openAddProductModal()" class="px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold flex items-center gap-1">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i><span>Add Item</span>
              </button>
            </div>
          </div>

          <div id="erpStockColPanel" class="hidden bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap gap-3 text-xs">
            ${cols.map(c => `
              <label class="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-slate-700">
                <input type="checkbox" ${vis(c.key) ? "checked" : ""} onchange="window._erpToggleStockCol('${c.key}')">
                <span>${c.label}</span>
              </label>
            `).join("")}
          </div>

          <!-- Filter Row -->
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-10 gap-2 text-xs items-end">
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">End Date</label>
              <input id="stkEndDate" type="date" value="${esc(f.endDate)}" class="w-full px-2 py-1.5 rounded-lg border border-slate-200">
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">Godown</label>
              <select id="stkGodown" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
                <option value="ALL">All Locations</option>
                ${godowns.map(g => `<option value="${esc(g)}" ${f.godown === g ? "selected" : ""}>${esc(g)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">HSN</label>
              <input id="stkHsn" type="text" value="${esc(f.hsn)}" placeholder="Hsn" class="w-full px-2 py-1.5 rounded-lg border border-slate-200">
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">Category</label>
              <select id="stkCategory" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
                <option value="ALL">All</option>
                ${categories.map(c => `<option value="${esc(c)}" ${f.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">Brand</label>
              <select id="stkBrand" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
                <option value="ALL">Select</option>
                ${brands.map(b => `<option value="${esc(b)}" ${f.brand === b ? "selected" : ""}>${esc(b)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">Tax</label>
              <select id="stkTax" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
                <option value="ALL">All</option>
                ${["0", "5", "12", "18", "28"].map(t => `<option value="${t}" ${String(f.tax) === t ? "selected" : ""}>${t}%</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">Item</label>
              <input id="stkItem" type="text" value="${esc(f.item)}" placeholder="Item name" class="w-full px-2 py-1.5 rounded-lg border border-slate-200">
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">Material Type</label>
              <select id="stkMat" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
                <option value="ALL">All</option>
                ${matTypes.map(m => `<option value="${esc(m)}" ${f.materialType === m ? "selected" : ""}>${esc(m)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">Closing Stk</label>
              <select id="stkClose" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
                <option value="ALL" ${f.closingStk === "ALL" ? "selected" : ""}>All</option>
                <option value="POSITIVE" ${f.closingStk === "POSITIVE" ? "selected" : ""}>Positive (&gt;0)</option>
                <option value="ZERO" ${f.closingStk === "ZERO" ? "selected" : ""}>Zero (=0)</option>
                <option value="NEGATIVE" ${f.closingStk === "NEGATIVE" ? "selected" : ""}>Negative (&lt;0)</option>
              </select>
            </div>
            <div class="flex gap-1">
              <button onclick="window._erpApplyStockFilter()" class="flex-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold">Search</button>
              <button onclick="window._erpResetStockFilter()" class="px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">↺</button>
            </div>
          </div>

          <!-- Table Toolbar -->
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2">
              <span>Show</span>
              <select onchange="window._erpSetStockPageSize(this.value)" class="border border-slate-200 rounded-lg px-2 py-1 bg-white">
                ${["10", "25", "50", "ALL"].map(s => `<option value="${s}" ${String(f.pageSize) === s ? "selected" : ""}>${s}</option>`).join("")}
              </select>
              <span>entries</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button onclick="window.print()" title="Print" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"><i data-lucide="printer" class="w-4 h-4"></i></button>
              <button onclick="window._erpExportStockPDF()" title="Export PDF" class="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white"><i data-lucide="file-text" class="w-4 h-4"></i></button>
              <button onclick="window._erpExportStockCSV()" title="Export Excel/CSV" class="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"><i data-lucide="file-spreadsheet" class="w-4 h-4"></i></button>
            </div>
            <div class="flex items-center gap-1.5">
              <span>Search:</span>
              <input id="erpStockSearchInp" type="text" value="${esc(f.search)}" oninput="window._erpStockSearch(this.value, this.selectionStart)" class="border border-slate-200 rounded-lg px-2.5 py-1 text-xs">
            </div>
          </div>

          <!-- Stock Report Table -->
          <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-left text-xs">
              <thead class="bg-sky-700 text-white font-bold">
                <tr>
                  <th class="px-3 py-2.5">SNo</th>
                  <th class="px-3 py-2.5">Name</th>
                  ${vis("barcode") ? `<th class="px-3 py-2.5">Barcode</th>` : ""}
                  ${vis("taxPct") ? `<th class="px-3 py-2.5 text-center">Tax%</th>` : ""}
                  ${vis("godown") ? `<th class="px-3 py-2.5">Godown</th>` : ""}
                  ${vis("openingStock") ? `<th class="px-3 py-2.5 text-right">Opening Stock</th>` : ""}
                  ${vis("openingStockRate") ? `<th class="px-3 py-2.5 text-right">Opening Stock Rate</th>` : ""}
                  ${vis("openingStockValue") ? `<th class="px-3 py-2.5 text-right">Opening Stock Value</th>` : ""}
                  ${vis("closingStock") ? `<th class="px-3 py-2.5 text-right">Closing Stock</th>` : ""}
                  ${vis("closingStockRate") ? `<th class="px-3 py-2.5 text-right">Closing Stock Rate</th>` : ""}
                  ${vis("closingStockValue") ? `<th class="px-3 py-2.5 text-right">Closing Stock Value</th>` : ""}
                  ${vis("closingStockValueTaxInc") ? `<th class="px-3 py-2.5 text-right">Closing Stock Value(Tax Included)</th>` : ""}
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 bg-white">
                ${pg.items.length > 0 ? pg.items.map((r, i) => `
                  <tr class="hover:bg-sky-50/40">
                    <td class="px-3 py-2 text-slate-500">${pg.startIdx + i}</td>
                    <td class="px-3 py-2 font-semibold text-sky-700 hover:underline cursor-pointer" onclick="window.openEditProductModal('${r.id}')">${esc(r.name)}</td>
                    ${vis("barcode") ? `<td class="px-3 py-2 font-mono text-slate-700">${esc(r.barcode)}</td>` : ""}
                    ${vis("taxPct") ? `<td class="px-3 py-2 text-center font-bold">${r.taxPct}</td>` : ""}
                    ${vis("godown") ? `<td class="px-3 py-2 text-slate-600">${esc(r.godown)}</td>` : ""}
                    ${vis("openingStock") ? `<td class="px-3 py-2 text-right font-mono">${fmt(r.openingStock)}</td>` : ""}
                    ${vis("openingStockRate") ? `<td class="px-3 py-2 text-right font-mono">${fmt0(r.openingStockRate)}</td>` : ""}
                    ${vis("openingStockValue") ? `<td class="px-3 py-2 text-right font-mono">${fmt(r.openingStockValue)}</td>` : ""}
                    ${vis("closingStock") ? `<td class="px-3 py-2 text-right font-mono font-bold ${r.closingStock <= 0 ? 'text-red-600' : 'text-slate-900'}">${fmt(r.closingStock)}</td>` : ""}
                    ${vis("closingStockRate") ? `<td class="px-3 py-2 text-right font-mono">${fmt(r.closingStockRate)}</td>` : ""}
                    ${vis("closingStockValue") ? `<td class="px-3 py-2 text-right font-mono font-bold">${fmt(r.closingStockValue)}</td>` : ""}
                    ${vis("closingStockValueTaxInc") ? `<td class="px-3 py-2 text-right font-mono font-bold text-emerald-700">${fmt(r.closingStockValueTaxInc)}</td>` : ""}
                  </tr>
                `).join("") : `<tr><td colspan="12" class="py-8 text-center text-slate-400">No matching stock items found.</td></tr>`}
              </tbody>
              <tfoot class="bg-slate-100 font-black text-slate-900 border-t-2 border-slate-300">
                <tr>
                  <td class="px-3 py-2.5">${rows.length + 1}</td>
                  <td class="px-3 py-2.5" colspan="${1 + (vis('barcode')?1:0) + (vis('taxPct')?1:0) + (vis('godown')?1:0)}">Total</td>
                  ${vis("openingStock") ? `<td class="px-3 py-2.5 text-right font-mono">${fmt(totals.openingStock)}</td>` : ""}
                  ${vis("openingStockRate") ? `<td class="px-3 py-2.5"></td>` : ""}
                  ${vis("openingStockValue") ? `<td class="px-3 py-2.5 text-right font-mono">${fmt(totals.openingStockValue)}</td>` : ""}
                  ${vis("closingStock") ? `<td class="px-3 py-2.5 text-right font-mono">${fmt(totals.closingStock)}</td>` : ""}
                  ${vis("closingStockRate") ? `<td class="px-3 py-2.5"></td>` : ""}
                  ${vis("closingStockValue") ? `<td class="px-3 py-2.5 text-right font-mono">${fmt(totals.closingStockValue)}</td>` : ""}
                  ${vis("closingStockValueTaxInc") ? `<td class="px-3 py-2.5 text-right font-mono text-emerald-800">${fmt(totals.closingStockValueTaxInc)}</td>` : ""}
                </tr>
              </tfoot>
            </table>
          </div>
          ${renderPaginationBar(pg, "window._erpStockPage")}
        </div>
      </div>
    `;

    window._erpToggleColPanel = () => {
      const p = document.getElementById("erpStockColPanel");
      if (p) p.classList.toggle("hidden");
    };
    window._erpToggleStockCol = (k) => {
      f.hiddenCols[k] = !f.hiddenCols[k];
      renderStockReportView(container);
      const p = document.getElementById("erpStockColPanel");
      if (p) p.classList.remove("hidden");
    };
    window._erpApplyStockFilter = () => {
      f.endDate = document.getElementById("stkEndDate").value;
      f.godown = document.getElementById("stkGodown").value;
      f.hsn = document.getElementById("stkHsn").value;
      f.category = document.getElementById("stkCategory").value;
      f.brand = document.getElementById("stkBrand").value;
      f.tax = document.getElementById("stkTax").value;
      f.item = document.getElementById("stkItem").value;
      f.materialType = document.getElementById("stkMat").value;
      f.closingStk = document.getElementById("stkClose").value;
      f.page = 1;
      renderStockReportView(container);
    };
    window._erpResetStockFilter = () => {
      erpState.stock = { ...erpState.stock, godown: "ALL", hsn: "", category: "ALL", brand: "ALL", tax: "ALL", item: "", materialType: "ALL", closingStk: "ALL", search: "", page: 1 };
      renderStockReportView(container);
    };
    window._erpStockSearch = (v, pos) => { f.search = v; f.page = 1; renderStockReportView(container); if (window.restoreInputFocus) window.restoreInputFocus("erpStockSearchInp", pos); };
    window._erpSetStockPageSize = (v) => { f.pageSize = v; f.page = 1; renderStockReportView(container); };
    window._erpStockPage = (p) => { f.page = p; renderStockReportView(container); };
    window._erpExportStockCSV = () => exportCSV("stock_report.csv",
      ["SNo", "Name", "Barcode", "Tax%", "Godown", "Opening Stock", "Opening Rate", "Opening Value", "Closing Stock", "Closing Rate", "Closing Value", "Closing Value (Tax Inc)"],
      rows.map((r, i) => [i + 1, r.name, r.barcode, r.taxPct, r.godown, r.openingStock, r.openingStockRate, r.openingStockValue, r.closingStock, r.closingStockRate, r.closingStockValue, r.closingStockValueTaxInc])
    );
    window._erpExportStockPDF = () => exportTablePDF("Stock Report",
      ["#", "Name", "Code", "Tax%", "Godown", "Open Stk", "Open Val", "Close Stk", "Close Val", "Tax Inc Val"],
      rows.map((r, i) => [i + 1, r.name, r.barcode, r.taxPct + "%", r.godown, fmt0(r.openingStock), fmt(r.openingStockValue), fmt0(r.closingStock), fmt(r.closingStockValue), fmt(r.closingStockValueTaxInc)]),
      "stock_report.pdf"
    );
    if (window.lucide) lucide.createIcons();
  }

  // -----------------------------------------
  // 4. SALES REGISTER (Screenshot 4)
  // -----------------------------------------
  function renderSalesRegisterView(container, onNavigate) {
    const st = window.appState;
    const f = erpState.salesReg;
    const rows = st.getSalesRegister(f);
    const pg = paginate(rows, f.page, f.pageSize);
    const areas = getUniqueAreas();
    const vehicles = Array.from(new Set([...window.ERP_MASTERS.vehicles, ...st.orders.map(o => o.vehicle).filter(Boolean)]));
    const billTypes = Array.from(new Set([...window.ERP_MASTERS.billTypes, ...st.orders.map(o => o.billType).filter(Boolean)]));
    const totalAmt = rows.reduce((s, o) => s + (parseFloat(o.totalAmount) || 0), 0);

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 class="text-xl font-black text-slate-900">Sales Register</h2>
            <p class="text-xs text-slate-500">${rows.length} invoices • Total ₹${fmt(totalAmt)}</p>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="window._erpGoSalesBill()" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1">
              <i data-lucide="plus" class="w-4 h-4"></i><span>New Bill</span>
            </button>
            <button onclick="window.print()" class="px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold">Print</button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs items-end">
          <div>
            <label class="block text-[10px] font-bold text-slate-500 mb-1">Start Date</label>
            <input id="srStart" type="date" value="${esc(f.startDate)}" class="w-full px-2 py-1.5 rounded-lg border border-slate-200">
          </div>
          <div>
            <label class="block text-[10px] font-bold text-slate-500 mb-1">End Date</label>
            <input id="srEnd" type="date" value="${esc(f.endDate)}" class="w-full px-2 py-1.5 rounded-lg border border-slate-200">
          </div>
          <div>
            <label class="block text-[10px] font-bold text-slate-500 mb-1">Vehicle</label>
            <select id="srVeh" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>
              ${vehicles.map(v => `<option value="${esc(v)}" ${f.vehicle === v ? "selected" : ""}>${esc(v)}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-slate-500 mb-1">Area</label>
            <select id="srArea" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>
              ${areas.map(a => `<option value="${esc(a)}" ${f.area === a ? "selected" : ""}>${esc(a)}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-slate-500 mb-1">Bill Type</label>
            <select id="srType" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">All</option>
              ${billTypes.map(b => `<option value="${esc(b)}" ${f.billType === b ? "selected" : ""}>${esc(b)}</option>`).join("")}
            </select>
          </div>
          <div class="flex gap-1">
            <button onclick="window._erpApplySR()" class="flex-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold">Search</button>
            <button onclick="window._erpResetSR()" class="px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold">↺</button>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-2">
            <span>Show</span>
            <select onchange="window._erpSRPageSize(this.value)" class="border border-slate-200 rounded-lg px-2 py-1 bg-white">
              ${["10", "25", "50", "ALL"].map(s => `<option value="${s}" ${String(f.pageSize) === s ? "selected" : ""}>${s}</option>`).join("")}
            </select>
            <span>entries</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="window._erpExportSRPDF()" class="p-1.5 rounded-lg bg-slate-800 text-white" title="PDF"><i data-lucide="file-text" class="w-4 h-4"></i></button>
            <button onclick="window._erpExportSRCSV()" class="p-1.5 rounded-lg bg-emerald-600 text-white" title="Excel/CSV"><i data-lucide="file-spreadsheet" class="w-4 h-4"></i></button>
          </div>
          <div class="flex items-center gap-1.5">
            <span>Search:</span>
            <input id="erpSRSearchInp" type="text" value="${esc(f.search)}" oninput="window._erpSRSearch(this.value, this.selectionStart)" class="border border-slate-200 rounded-lg px-2.5 py-1 text-xs">
          </div>
        </div>

        <div class="overflow-x-auto rounded-xl border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-sky-700 text-white font-bold">
              <tr>
                <th class="px-3 py-2.5 w-8"><input type="checkbox" ${pg.items.length > 0 && pg.items.every(o => f.selected.has(o.id)) ? "checked" : ""} onchange="window._erpSRToggleAll(this.checked)"></th>
                <th class="px-3 py-2.5">SNo</th>
                <th class="px-3 py-2.5">Invoice No</th>
                <th class="px-3 py-2.5">Ref No</th>
                <th class="px-3 py-2.5">GST Type</th>
                <th class="px-3 py-2.5">Invoice Date</th>
                <th class="px-3 py-2.5">Created Date</th>
                <th class="px-3 py-2.5">Customers</th>
                <th class="px-3 py-2.5">Vehicle</th>
                <th class="px-3 py-2.5 text-right">Total Amount</th>
                <th class="px-3 py-2.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              ${pg.items.length > 0 ? pg.items.map((o, i) => `
                <tr class="hover:bg-sky-50/40">
                  <td class="px-3 py-2"><input type="checkbox" ${f.selected.has(o.id) ? "checked" : ""} onchange="window._erpSRToggle('${o.id}')"></td>
                  <td class="px-3 py-2 text-slate-500">${pg.startIdx + i}</td>
                  <td class="px-3 py-2 font-mono font-bold text-sky-700">${esc(o.invoiceNumber)}</td>
                  <td class="px-3 py-2 text-slate-500">${esc(o.refNo || "-")}</td>
                  <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${o.gstType === 'b2b' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}">${esc(o.gstType || (o.isGst ? "b2b" : "b2c"))}</span></td>
                  <td class="px-3 py-2 font-mono">${esc(o.invoiceDate || (o.createdAt || "").split("T")[0])}</td>
                  <td class="px-3 py-2 font-mono text-[11px] text-slate-500">${esc((o.createdAt || "").replace("T", " ").slice(0, 19))}</td>
                  <td class="px-3 py-2 font-semibold text-slate-900">${esc(o.shopName)}</td>
                  <td class="px-3 py-2 font-mono text-slate-700">${esc(o.vehicle || "-")}</td>
                  <td class="px-3 py-2 text-right font-mono font-bold text-slate-900">${fmt(o.totalAmount)}</td>
                  <td class="px-3 py-2 text-center whitespace-nowrap">
                    <button onclick="window._erpPrintOrder('${o.id}')" title="PDF / Print" class="p-1 text-sky-700 hover:bg-sky-50 rounded"><i data-lucide="printer" class="w-3.5 h-3.5"></i></button>
                    <button onclick="window.openEditOrderModal('${o.id}')" title="Edit" class="p-1 text-emerald-700 hover:bg-emerald-50 rounded"><i data-lucide="edit-2" class="w-3.5 h-3.5"></i></button>
                    <button onclick="window.openCollectionModal('${o.id}')" title="Collect / Sign" class="p-1 text-amber-600 hover:bg-amber-50 rounded"><i data-lucide="wallet" class="w-3.5 h-3.5"></i></button>
                    <button onclick="window.deleteOrder('${o.id}')" title="Delete" class="p-1 text-red-600 hover:bg-red-50 rounded"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </td>
                </tr>
              `).join("") : `<tr><td colspan="11" class="py-8 text-center text-slate-400">No invoices matching filters.</td></tr>`}
            </tbody>
          </table>
        </div>
        ${renderPaginationBar(pg, "window._erpSRPage")}
      </div>
    `;

    window._erpGoSalesBill = () => onNavigate && onNavigate("sales_bill");
    window._erpApplySR = () => {
      f.startDate = document.getElementById("srStart").value;
      f.endDate = document.getElementById("srEnd").value;
      f.vehicle = document.getElementById("srVeh").value;
      f.area = document.getElementById("srArea").value;
      f.billType = document.getElementById("srType").value;
      f.page = 1;
      renderSalesRegisterView(container, onNavigate);
    };
    window._erpResetSR = () => {
      f.startDate = ""; f.endDate = ""; f.vehicle = "ALL"; f.area = "ALL"; f.billType = "ALL"; f.search = ""; f.page = 1;
      renderSalesRegisterView(container, onNavigate);
    };
    window._erpSRSearch = (v, pos) => { f.search = v; f.page = 1; renderSalesRegisterView(container, onNavigate); if (window.restoreInputFocus) window.restoreInputFocus("erpSRSearchInp", pos); };
    window._erpSRPageSize = (v) => { f.pageSize = v; f.page = 1; renderSalesRegisterView(container, onNavigate); };
    window._erpSRPage = (p) => { f.page = p; renderSalesRegisterView(container, onNavigate); };
    window._erpSRToggle = (id) => { f.selected.has(id) ? f.selected.delete(id) : f.selected.add(id); };
    window._erpSRToggleAll = (checked) => {
      if (checked) pg.items.forEach(o => f.selected.add(o.id));
      else f.selected.clear();
      renderSalesRegisterView(container, onNavigate);
    };
    window._erpPrintOrder = (id) => {
      const o = st.orders.find(x => x.id === id);
      if (o && window.downloadInvoicePDF) window.downloadInvoicePDF(o);
    };
    window._erpExportSRCSV = () => exportCSV("sales_register.csv",
      ["SNo", "Invoice No", "Ref No", "GST Type", "Invoice Date", "Created Date", "Customer", "Vehicle", "Bill Type", "Total Amount"],
      rows.map((o, i) => [i + 1, o.invoiceNumber, o.refNo || "", o.gstType || "", o.invoiceDate || "", o.createdAt || "", o.shopName, o.vehicle || "", o.billType || "", o.totalAmount])
    );
    window._erpExportSRPDF = () => exportTablePDF("Sales Register",
      ["#", "Invoice", "GST", "Date", "Customer", "Vehicle", "Bill Type", "Amount"],
      rows.map((o, i) => [i + 1, o.invoiceNumber, (o.gstType || "b2c").toUpperCase(), o.invoiceDate || "", o.shopName, o.vehicle || "", o.billType || "", fmt(o.totalAmount)]),
      "sales_register.pdf"
    );
    if (window.lucide) lucide.createIcons();
  }

  // -----------------------------------------
  // 5. SALES BILL (Screenshot 5)
  // -----------------------------------------
  function computeLineCalc(line, gstMode, gstType) {
    const qty = parseFloat(line.quantity) || 0;
    const price = parseFloat(line.unitPrice) || 0;
    const gross = qty * price;
    let disAmt = parseFloat(line.disAmt) || 0;
    let disPct = parseFloat(line.disPct) || 0;
    if (line._discSource === "pct") disAmt = Math.round((gross * disPct / 100) * 100) / 100;
    else if (line._discSource === "amt") disPct = gross > 0 ? Math.round((disAmt / gross) * 10000) / 100 : 0;
    const afterDisc = Math.max(0, gross - disAmt);
    const rate = gstType === "B2C" && gstMode === "EXCLUDED" ? 0 : (parseFloat(line.gstRate) || 0);
    let taxable = afterDisc, gstAmt = 0, total = afterDisc;
    if (rate > 0) {
      if (gstMode === "INCLUDED") {
        taxable = afterDisc / (1 + rate / 100);
        gstAmt = afterDisc - taxable;
        total = afterDisc;
      } else {
        taxable = afterDisc;
        gstAmt = afterDisc * (rate / 100);
        total = afterDisc + gstAmt;
      }
    }
    return {
      taxable: Math.round(taxable * 100) / 100,
      disAmt: Math.round(disAmt * 100) / 100,
      disPct: Math.round(disPct * 100) / 100,
      gstAmt: Math.round(gstAmt * 100) / 100,
      total: Math.round(total * 100) / 100
    };
  }

  function renderSalesBillView(container, onSaved) {
    const st = window.appState;
    const b = initBillDraft();
    const dayBalance = st.getDayBalance ? st.getDayBalance() : 0;
    const prefix = b.gstType === "B2B" ? "TVM/B" : "TVM/C";
    const baseSeq = b.gstType === "B2B" ? 2748 : 11947;
    b.invoicePreview = `${prefix}${baseSeq + st.orders.filter(o => (o.invoiceNumber || "").startsWith(prefix)).length}`;

    // Totals
    let sumQty = 0, sumFree = 0, sumDis = 0, sumTaxable = 0, sumGst = 0, sumTotal = 0;
    b.items.forEach(it => {
      const c = computeLineCalc(it, b.gstMode, b.gstType);
      it.disAmt = c.disAmt; it.disPct = c.disPct; it.gstAmt = c.gstAmt; it.subtotal = c.total;
      sumQty += parseFloat(it.quantity) || 0;
      sumFree += parseFloat(it.freeQty) || 0;
      sumDis += c.disAmt;
      sumTaxable += c.taxable;
      sumGst += c.gstAmt;
      sumTotal += c.total;
    });
    const extraDisc = parseFloat(b.extraDiscount) || 0;
    const addLedgerAmt = parseFloat(b.additionalLedgerAmount) || 0;
    const rawGrand = Math.max(0, sumTaxable + sumGst + addLedgerAmt - extraDisc);
    const grandTotal = Math.round(rawGrand);
    const roundOff = Math.round((grandTotal - rawGrand) * 100) / 100;

    const bankAmtNum = parseFloat(b.bankAmount) || 0;
    const cashAmtNum = b.cashAmount !== "" ? (parseFloat(b.cashAmount) || 0) : (b.paymentMode === "Cash" ? Math.max(0, grandTotal - bankAmtNum) : 0);
    const creditAmtNum = Math.max(0, Math.round((grandTotal - bankAmtNum - cashAmtNum) * 100) / 100);

    const agents = st.users.filter(u => u.role === "FIELD_AGENT" || u.role === "SUPER_ADMIN" || u.role === "BILLING_STAFF");

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <!-- Lime/Green ERP Header Bar (Screenshot 5 style) -->
        <div class="bg-lime-500 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-1 text-xs font-bold">
            ${[["sales", "Sales"], ["other", "Other Details"], ["ledger", "Additional Ledger"]].map(([k, lbl]) => `
              <button onclick="window._erpBillTab('${k}')"
                class="px-3 py-1.5 rounded-t-lg transition-all ${b.subTab === k ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-900/80 hover:bg-white/40'}">${lbl}</button>
            `).join("")}
          </div>
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <select onchange="window._erpBillSet('gstMode', this.value)" class="px-2 py-1 rounded border border-lime-700/30 bg-white font-semibold">
              <option value="INCLUDED" ${b.gstMode === "INCLUDED" ? "selected" : ""}>GST Included</option>
              <option value="EXCLUDED" ${b.gstMode === "EXCLUDED" ? "selected" : ""}>GST Excluded</option>
            </select>
            <select onchange="window._erpBillGstType(this.value)" class="px-2 py-1 rounded border border-lime-700/30 bg-white font-semibold">
              <option value="B2C" ${b.gstType === "B2C" ? "selected" : ""}>B2C</option>
              <option value="B2B" ${b.gstType === "B2B" ? "selected" : ""}>B2B</option>
            </select>
            <select onchange="window._erpBillSet('saleRateType', this.value)" class="px-2 py-1 rounded border border-lime-700/30 bg-white font-semibold">
              ${window.ERP_MASTERS.saleRateTypes.map(r => `<option value="${r}" ${b.saleRateType === r ? "selected" : ""}>${r}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="p-4 space-y-4">
          ${b.subTab === "sales" ? `
            <!-- Header Form Fields -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs">
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Invoice Date</label>
                <input type="date" value="${esc(b.invoiceDate)}" onchange="window._erpBillSet('invoiceDate', this.value, false)" class="w-full px-2.5 py-1.5 rounded border border-slate-300">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Bill Types</label>
                <select onchange="window._erpBillSet('billType', this.value, false)" class="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white">
                  ${window.ERP_MASTERS.billTypes.map(bt => `<option value="${bt}" ${b.billType === bt ? "selected" : ""}>${bt}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Cash/Credit</label>
                <select onchange="window._erpBillPayMode(this.value)" class="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white">
                  <option value="Cash" ${b.paymentMode === "Cash" ? "selected" : ""}>Cash</option>
                  <option value="Credit" ${b.paymentMode === "Credit" ? "selected" : ""}>Credit</option>
                  <option value="Bank" ${b.paymentMode === "Bank" ? "selected" : ""}>Bank</option>
                </select>
              </div>
              <div>
                <label class="flex items-center gap-1.5 text-[10px] font-bold text-slate-600 mb-1">
                  <button type="button" onclick="window.openAddShopModal()" class="px-1.5 py-0.5 bg-sky-600 text-white rounded text-[9px] font-bold">New</button>
                  <span>Customer</span>
                </label>
                <select onchange="window._erpBillSelectShop(this.value)" class="w-full px-2.5 py-1.5 rounded border border-sky-400 bg-white font-semibold">
                  <option value="">-- Select Customer --</option>
                  ${st.shops.map(s => `<option value="${s.id}" ${b.shopId === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Billing Name</label>
                <input type="text" value="${esc(b.billingName)}" oninput="window._erpBillSet('billingName', this.value, false)" placeholder="Billing Name" class="w-full px-2.5 py-1.5 rounded border border-slate-300">
              </div>
              <div class="grid grid-cols-2 gap-1.5">
                <div>
                  <label class="block text-[10px] font-bold text-slate-600 mb-1">Phone Number</label>
                  <input type="text" value="${esc(b.billingPhone)}" oninput="window._erpBillSet('billingPhone', this.value, false)" placeholder="Phone" class="w-full px-2 py-1.5 rounded border border-slate-300">
                </div>
                <div>
                  <label class="block text-[10px] font-bold text-slate-600 mb-1">Address</label>
                  <input type="text" value="${esc(b.billingAddress)}" oninput="window._erpBillSet('billingAddress', this.value, false)" placeholder="Address" class="w-full px-2 py-1.5 rounded border border-slate-300">
                </div>
              </div>
            </div>

            <!-- Invoice Preview & Day Balance -->
            <div class="flex flex-wrap items-center gap-6 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs">
              <span class="font-mono font-bold text-slate-800">${esc(b.invoicePreview)}</span>
              <span class="font-bold text-slate-900">Daybalance: <span class="font-mono text-emerald-700">${fmt(dayBalance)}</span></span>
              <span class="font-bold text-slate-700">Redeemable: <span class="font-mono">0.00</span></span>
            </div>

            <!-- Line Item Entry Table -->
            <div class="overflow-x-auto border border-slate-200 rounded-xl">
              <table class="w-full text-left text-xs min-w-[960px]">
                <thead class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th class="px-2 py-2 w-10">SNo</th>
                    <th class="px-2 py-2 w-60"><button type="button" onclick="window.openAddProductModal()" class="px-1.5 py-0.5 bg-sky-600 text-white rounded text-[9px] mr-1">New</button>Item Name</th>
                    <th class="px-2 py-2 w-36">Godown</th>
                    <th class="px-2 py-2 w-16 text-right">Qty</th>
                    <th class="px-2 py-2 w-16 text-right">Free qty</th>
                    <th class="px-2 py-2 w-20">Unit</th>
                    <th class="px-2 py-2 w-16 text-center">GST</th>
                    <th class="px-2 py-2 w-20 text-right">U Price</th>
                    <th class="px-2 py-2 w-20 text-right">Dis Amt</th>
                    <th class="px-2 py-2 w-16 text-right">Dis%</th>
                    <th class="px-2 py-2 w-20 text-right">GST Amt</th>
                    <th class="px-2 py-2 w-24 text-right">Total</th>
                    <th class="px-2 py-2 w-12 text-center">Act</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <!-- Add New Row -->
                  <tr class="bg-sky-50/40">
                    <td class="px-2 py-2 text-slate-400">0</td>
                    <td class="px-2 py-2">
                      <select id="billEntryProd" onchange="window._erpBillPickProduct(this.value)" class="w-full px-2 py-1 rounded border border-slate-300 bg-white">
                        <option value="">-- Select Item Name --</option>
                        ${st.products.map(p => `<option value="${p.id}" ${b.entry.productId === p.id ? "selected" : ""}>${esc(p.name)} (${esc(p.barcode || p.sku)}) - Stk: ${p.currentStock}</option>`).join("")}
                      </select>
                    </td>
                    <td class="px-2 py-2">
                      <select id="billEntryGodown" class="w-full px-1.5 py-1 rounded border border-slate-300 bg-white">
                        ${window.ERP_MASTERS.godowns.map(g => `<option value="${g}" ${b.entry.godown === g ? "selected" : ""}>${g === "Main Location" ? "ML (Main Location)" : g}</option>`).join("")}
                      </select>
                    </td>
                    <td class="px-2 py-2"><input id="billEntryQty" type="number" min="0" step="1" value="${esc(b.entry.qty)}" placeholder="Qty" class="w-full px-1.5 py-1 rounded border border-slate-300 text-right font-mono"></td>
                    <td class="px-2 py-2"><input id="billEntryFree" type="number" min="0" step="1" value="${esc(b.entry.freeQty)}" class="w-full px-1.5 py-1 rounded border border-slate-300 text-right font-mono"></td>
                    <td class="px-2 py-2"><input id="billEntryUnit" type="text" value="${esc(b.entry.unit)}" class="w-full px-1.5 py-1 rounded border border-slate-300"></td>
                    <td class="px-2 py-2">
                      <select id="billEntryGst" class="w-full px-1 py-1 rounded border border-slate-300 bg-white font-mono">
                        ${["0", "5", "12", "18", "28"].map(g => `<option value="${g}" ${String(b.entry.gstRate) === g ? "selected" : ""}>${g}%</option>`).join("")}
                      </select>
                    </td>
                    <td class="px-2 py-2"><input id="billEntryPrice" type="number" step="0.01" value="${esc(b.entry.uPrice)}" placeholder="Rate" class="w-full px-1.5 py-1 rounded border border-slate-300 text-right font-mono"></td>
                    <td class="px-2 py-2"><input id="billEntryDisAmt" type="number" step="0.01" value="${esc(b.entry.disAmt)}" placeholder="0" class="w-full px-1.5 py-1 rounded border border-slate-300 text-right font-mono"></td>
                    <td class="px-2 py-2"><input id="billEntryDisPct" type="number" step="0.01" value="${esc(b.entry.disPct)}" placeholder="0" class="w-full px-1.5 py-1 rounded border border-slate-300 text-right font-mono"></td>
                    <td class="px-2 py-2 text-right font-mono text-slate-400">Auto</td>
                    <td class="px-2 py-2 text-right font-mono text-slate-400">Auto</td>
                    <td class="px-2 py-2 text-center">
                      <button type="button" onclick="window._erpBillAddLine()" class="w-7 h-7 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-black inline-flex items-center justify-center">+</button>
                    </td>
                  </tr>

                  <!-- Added Rows -->
                  ${b.items.map((it, idx) => `
                    <tr class="hover:bg-slate-50">
                      <td class="px-2 py-2 text-slate-500">${idx + 1}</td>
                      <td class="px-2 py-2 font-bold text-slate-900">${esc(it.productName)}</td>
                      <td class="px-2 py-2 text-slate-600">${esc(it.godown)}</td>
                      <td class="px-2 py-2 text-right font-mono font-bold">${it.quantity}</td>
                      <td class="px-2 py-2 text-right font-mono text-emerald-700">${it.freeQty || 0}</td>
                      <td class="px-2 py-2">${esc(it.unit)}</td>
                      <td class="px-2 py-2 text-center font-mono">${it.gstRate}%</td>
                      <td class="px-2 py-2 text-right font-mono">${fmt(it.unitPrice)}</td>
                      <td class="px-2 py-2 text-right font-mono text-amber-700">${fmt(it.disAmt)}</td>
                      <td class="px-2 py-2 text-right font-mono">${fmt0(it.disPct)}%</td>
                      <td class="px-2 py-2 text-right font-mono text-sky-700">${fmt(it.gstAmt)}</td>
                      <td class="px-2 py-2 text-right font-mono font-black">${fmt(it.subtotal)}</td>
                      <td class="px-2 py-2 text-center">
                        <button type="button" onclick="window._erpBillRemoveLine(${idx})" class="text-red-500 hover:text-red-700 font-bold">✕</button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
                <tfoot class="bg-slate-100 font-bold border-t border-slate-300">
                  <tr>
                    <td colspan="3" class="px-2 py-2 text-right text-slate-600">Totals:</td>
                    <td class="px-2 py-2 text-right font-mono">${sumQty}</td>
                    <td class="px-2 py-2 text-right font-mono">${sumFree}</td>
                    <td colspan="3"></td>
                    <td class="px-2 py-2 text-right font-mono">${fmt(sumDis)}</td>
                    <td></td>
                    <td class="px-2 py-2 text-right font-mono">${fmt(sumGst)}</td>
                    <td class="px-2 py-2 text-right font-mono">${fmt(sumTotal)}</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          ` : b.subTab === "other" ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div>
                <label class="block font-bold text-slate-600 mb-1">Ref No</label>
                <input type="text" value="${esc(b.refNo)}" oninput="window._erpBillSet('refNo', this.value, false)" placeholder="PO / Reference No" class="w-full px-3 py-2 rounded-lg border border-slate-300">
              </div>
              <div>
                <label class="block font-bold text-slate-600 mb-1">Distance (KM)</label>
                <input type="text" value="${esc(b.distance)}" oninput="window._erpBillSet('distance', this.value, false)" placeholder="Distance" class="w-full px-3 py-2 rounded-lg border border-slate-300">
              </div>
              <div>
                <label class="block font-bold text-slate-600 mb-1">Packing Details</label>
                <input type="text" value="${esc(b.packingDetails)}" oninput="window._erpBillSet('packingDetails', this.value, false)" placeholder="Cartons / Boxes" class="w-full px-3 py-2 rounded-lg border border-slate-300">
              </div>
              <div class="sm:col-span-2 lg:col-span-3">
                <label class="block font-bold text-slate-600 mb-1">Remarks</label>
                <textarea rows="2" oninput="window._erpBillSet('remarks', this.value, false)" class="w-full px-3 py-2 rounded-lg border border-slate-300">${esc(b.remarks)}</textarea>
              </div>
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label class="block font-bold text-slate-600 mb-1">Additional Ledger (e.g. Freight / Loading Charge)</label>
                <input type="text" value="${esc(b.additionalLedgerName)}" oninput="window._erpBillSet('additionalLedgerName', this.value, false)" placeholder="Freight / Delivery Charge" class="w-full px-3 py-2 rounded-lg border border-slate-300">
              </div>
              <div>
                <label class="block font-bold text-slate-600 mb-1">Additional Ledger Amount (₹)</label>
                <input type="number" step="0.01" value="${esc(b.additionalLedgerAmount)}" onchange="window._erpBillSet('additionalLedgerAmount', this.value, true)" class="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono">
              </div>
            </div>
          `}

          <!-- Bottom 3-Column Summary (Screenshot 5 layout) -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-3 border-t border-slate-200 text-xs">
            <!-- Left: Bank / Cash / Credit / Remarks -->
            <div class="space-y-2">
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Select Bank</label>
                <select onchange="window._erpBillSet('bankName', this.value, false)" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300 bg-white">
                  <option value="">Bank</option>
                  ${window.ERP_MASTERS.banks.map(bk => `<option value="${bk}" ${b.bankName === bk ? "selected" : ""}>${bk}</option>`).join("")}
                </select>
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Bank Amount</label>
                <input type="number" step="0.01" value="${esc(b.bankAmount)}" onchange="window._erpBillSet('bankAmount', this.value, true)" placeholder="0.00" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300 text-right font-mono">
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Cash Amount</label>
                <input type="number" step="0.01" value="${b.cashAmount !== '' ? esc(b.cashAmount) : cashAmtNum.toFixed(2)}" onchange="window._erpBillSet('cashAmount', this.value, true)" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300 text-right font-mono">
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Credit Amount</label>
                <input type="text" readonly value="${creditAmtNum.toFixed(2)}" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-200 bg-slate-100 text-right font-mono font-bold">
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Remarks</label>
                <input type="text" value="${esc(b.remarks)}" oninput="window._erpBillSet('remarks', this.value, false)" placeholder="Remarks" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300">
              </div>
            </div>

            <!-- Middle: Distance / Vehicle / Sales Man / Packed By / Packing Details -->
            <div class="space-y-2">
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Distance</label>
                <input type="text" value="${esc(b.distance)}" oninput="window._erpBillSet('distance', this.value, false)" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300">
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Vehicle</label>
                <select onchange="window._erpBillSet('vehicle', this.value, false)" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300 bg-white">
                  ${window.ERP_MASTERS.vehicles.map(v => `<option value="${v}" ${b.vehicle === v ? "selected" : ""}>${v}</option>`).join("")}
                </select>
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Sales Man</label>
                <select onchange="window._erpBillSet('salesMan', this.value, false)" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300 bg-white">
                  ${agents.map(a => `<option value="${esc(a.fullName)}" ${b.salesMan === a.fullName ? "selected" : ""}>${esc(a.fullName)}</option>`).join("")}
                </select>
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Packed By</label>
                <select onchange="window._erpBillSet('packedBy', this.value, false)" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300 bg-white">
                  <option value="">Select</option>
                  ${window.ERP_MASTERS.packedByList.map(p => `<option value="${p}" ${b.packedBy === p ? "selected" : ""}>${p}</option>`).join("")}
                </select>
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Packing Details</label>
                <input type="text" value="${esc(b.packingDetails)}" oninput="window._erpBillSet('packingDetails', this.value, false)" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300">
              </div>
            </div>

            <!-- Right: Discount / Total Before GST / GST / Round Off / Grand Total -->
            <div class="space-y-2">
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Discount</label>
                <input type="number" step="0.01" value="${esc(b.extraDiscount)}" onchange="window._erpBillSet('extraDiscount', this.value, true)" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-300 text-right font-mono">
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Total Before GST</label>
                <input type="text" readonly value="${sumTaxable.toFixed(2)}" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-200 bg-slate-100 text-right font-mono">
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">GST</label>
                <input type="text" readonly value="${sumGst.toFixed(2)}" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-200 bg-slate-100 text-right font-mono">
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-bold text-slate-600">Round Off</label>
                <input type="text" readonly value="${roundOff.toFixed(2)}" class="col-span-2 px-2.5 py-1.5 rounded border border-slate-200 bg-slate-100 text-right font-mono">
              </div>
              <div class="grid grid-cols-3 items-center gap-2">
                <label class="font-black text-slate-900">Grand Total</label>
                <input type="text" readonly value="${grandTotal.toFixed(2)}" class="col-span-2 px-2.5 py-2 rounded border border-slate-300 bg-slate-100 text-right font-mono font-black text-base text-slate-900">
              </div>
            </div>
          </div>

          <!-- Footer: Print Size + Save -->
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div class="flex items-center gap-2 text-xs">
              <label class="font-bold text-slate-600">Print Size:</label>
              <select onchange="window._erpBillSet('printSize', this.value, false)" class="px-3 py-1.5 rounded border border-slate-300 bg-white font-bold">
                ${window.ERP_MASTERS.printSizes.map(ps => `<option value="${ps}" ${b.printSize === ps ? "selected" : ""}>${ps}</option>`).join("")}
              </select>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="window._erpBillClear()" class="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold">Clear</button>
              <button type="button" onclick="window._erpBillSave(true)" class="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-black flex items-center gap-1.5 shadow-sm">
                <i data-lucide="save" class="w-4 h-4"></i><span>Save & Download PDF</span>
              </button>
              <button type="button" onclick="window._erpBillSave(false)" class="px-5 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-black">Save Bill</button>
            </div>
          </div>
        </div>
      </div>
    `;

    window._erpBillTab = (k) => { b.subTab = k; renderSalesBillView(container, onSaved); };
    window._erpBillSet = (k, v, rerender = true) => { b[k] = v; if (rerender) renderSalesBillView(container, onSaved); };
    window._erpBillGstType = (v) => {
      b.gstType = v;
      b.billType = v === "B2B" ? "TVM B2B" : "TVM B2C";
      renderSalesBillView(container, onSaved);
    };
    window._erpBillPayMode = (v) => {
      b.paymentMode = v;
      if (v === "Cash") { b.bankAmount = ""; b.cashAmount = ""; }
      else if (v === "Credit") { b.bankAmount = ""; b.cashAmount = "0"; }
      else if (v === "Bank") { b.cashAmount = "0"; b.bankAmount = grandTotal.toFixed(2); }
      renderSalesBillView(container, onSaved);
    };
    window._erpBillSelectShop = (shopId) => {
      b.shopId = shopId;
      const shop = st.shops.find(s => s.id === shopId);
      if (shop) {
        b.billingName = shop.name || "";
        b.billingPhone = shop.phone || "";
        b.billingAddress = shop.address || "";
      }
      renderSalesBillView(container, onSaved);
    };
    window._erpBillPickProduct = (prodId) => {
      b.entry.productId = prodId;
      const p = st.products.find(x => x.id === prodId);
      if (p) {
        b.entry.unit = p.unit || "Pcs";
        b.entry.gstRate = String(p.gstRate || 0);
        b.entry.godown = p.godown || "Main Location";
        b.entry.uPrice = b.saleRateType === "MRP" ? (p.mrp || p.price) : b.saleRateType === "Wholesale" ? (p.wholesalePrice || p.price) : p.price;
      }
      renderSalesBillView(container, onSaved);
    };
    window._erpBillAddLine = () => {
      const prodId = document.getElementById("billEntryProd").value;
      const qty = parseFloat(document.getElementById("billEntryQty").value) || 0;
      if (!prodId || qty <= 0) {
        if (window.showToast) window.showToast("Please select an item and enter valid quantity");
        return;
      }
      const p = st.products.find(x => x.id === prodId);
      const disAmt = document.getElementById("billEntryDisAmt").value;
      const disPct = document.getElementById("billEntryDisPct").value;
      b.items.push({
        productId: prodId,
        productName: p ? p.name : "Item",
        barcode: p ? p.barcode : "",
        godown: document.getElementById("billEntryGodown").value || "Main Location",
        quantity: qty,
        freeQty: parseFloat(document.getElementById("billEntryFree").value) || 0,
        unit: document.getElementById("billEntryUnit").value || (p ? p.unit : "Pcs"),
        gstRate: parseFloat(document.getElementById("billEntryGst").value) || 0,
        originalPrice: p ? p.price : 0,
        unitPrice: parseFloat(document.getElementById("billEntryPrice").value) || (p ? p.price : 0),
        disAmt: parseFloat(disAmt) || 0,
        disPct: parseFloat(disPct) || 0,
        _discSource: parseFloat(disAmt) > 0 ? "amt" : (parseFloat(disPct) > 0 ? "pct" : "")
      });
      b.entry = { productId: "", productQuery: "", godown: "Main Location", qty: "", freeQty: "0", unit: "Bottle", gstRate: "18", uPrice: "", disAmt: "", disPct: "" };
      renderSalesBillView(container, onSaved);
    };
    window._erpBillRemoveLine = (idx) => {
      b.items.splice(idx, 1);
      renderSalesBillView(container, onSaved);
    };
    window._erpBillClear = () => {
      erpState.bill = null;
      renderSalesBillView(container, onSaved);
    };
    window._erpBillSave = async (downloadPdf) => {
      if (b.items.length === 0) {
        if (window.showToast) window.showToast("Please add at least one item line to save bill.");
        return;
      }
      if (!b.shopId && !b.billingName) {
        if (window.showToast) window.showToast("Please select a Customer or enter Billing Name.");
        return;
      }
      try {
        const order = await st.createOrder({
          shopId: b.shopId,
          items: b.items,
          isGst: b.gstType === "B2B" || b.gstMode === "INCLUDED",
          gstType: b.gstType.toLowerCase(),
          gstMode: b.gstMode,
          billType: b.billType,
          saleRateType: b.saleRateType,
          refNo: b.refNo,
          billingName: b.billingName,
          billingPhone: b.billingPhone,
          billingAddress: b.billingAddress,
          paymentMode: b.paymentMode,
          bankName: b.bankName,
          bankAmount: bankAmtNum,
          cashAmount: cashAmtNum,
          creditAmount: creditAmtNum,
          distance: b.distance,
          vehicle: b.vehicle,
          salesMan: b.salesMan,
          packedBy: b.packedBy,
          packingDetails: b.packingDetails,
          remarks: b.remarks,
          printSize: b.printSize,
          invoiceDate: b.invoiceDate,
          extraDiscount: extraDisc,
          additionalLedgerName: b.additionalLedgerName,
          additionalLedgerAmount: addLedgerAmt,
          status: "BILLED"
        });
        if (downloadPdf && window.downloadInvoicePDF) {
          window.downloadInvoicePDF(order);
        }
        if (window.showToast) window.showToast(`Sales Bill ${order.invoiceNumber} saved!`);
        erpState.bill = null;
        if (onSaved) onSaved(order);
        else renderSalesBillView(container, onSaved);
      } catch (err) {
        alert("Failed to save bill: " + err.message);
      }
    };
    if (window.lucide) lucide.createIcons();
  }

  // -----------------------------------------
  // 6. VOUCHERS (Payment & Receipt - Screenshots 6 & 7)
  // -----------------------------------------
  function renderVouchersView(container, type = "PAYMENT") {
    const st = window.appState;
    const isPayment = type === "PAYMENT";
    const f = isPayment ? erpState.voucherPay : erpState.voucherRec;
    const rows = st.getVouchers(type, f);
    const pg = paginate(rows, f.page, f.pageSize);
    const key = isPayment ? "Pay" : "Rec";

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 class="text-xl font-black text-slate-900">${isPayment ? "Payment Vouchers" : "Receipt Vouchers"}</h2>
            <p class="text-xs text-slate-500">${rows.length} voucher records</p>
          </div>
          <button onclick="window.openVoucherModal('${type}')" class="w-9 h-9 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-black flex items-center justify-center shadow-sm" title="Add New Voucher">+</button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs items-end">
          <div>
            <label class="block text-[10px] font-bold text-slate-500 mb-1">Bill Type</label>
            <select id="vchBillType${key}" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">All</option>
              ${window.ERP_MASTERS.billTypes.map(bt => `<option value="${bt}" ${f.billType === bt ? "selected" : ""}>${bt}</option>`).join("")}
            </select>
          </div>
          <div class="flex gap-2">
            <button onclick="window._erpVchFilter('${type}')" class="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold">Search</button>
            <button onclick="window._erpVchReset('${type}')" class="px-4 py-1.5 rounded-lg bg-emerald-500/90 hover:bg-emerald-600 text-white font-bold">Reset</button>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-2">
            <span>Show</span>
            <select onchange="window._erpVchPageSize('${type}', this.value)" class="border border-slate-200 rounded-lg px-2 py-1 bg-white">
              ${["10", "25", "50", "ALL"].map(s => `<option value="${s}" ${String(f.pageSize) === s ? "selected" : ""}>${s}</option>`).join("")}
            </select>
            <span>entries</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="window._erpVchPDF('${type}')" class="p-1.5 rounded-lg bg-slate-800 text-white"><i data-lucide="file-text" class="w-4 h-4"></i></button>
            <button onclick="window._erpVchCSV('${type}')" class="p-1.5 rounded-lg bg-emerald-600 text-white"><i data-lucide="file-spreadsheet" class="w-4 h-4"></i></button>
          </div>
          <div class="flex items-center gap-1.5">
            <span>Search:</span>
            <input id="erpVchSearchInp${key}" type="text" value="${esc(f.search)}" oninput="window._erpVchSearch('${type}', this.value, this.selectionStart)" class="border border-slate-200 rounded-lg px-2.5 py-1 text-xs">
          </div>
        </div>

        <div class="overflow-x-auto rounded-xl border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-sky-700 text-white font-bold">
              <tr>
                <th class="px-3 py-2.5">SNo</th>
                <th class="px-3 py-2.5">Date</th>
                <th class="px-3 py-2.5">Created Date</th>
                <th class="px-3 py-2.5">Voucher No</th>
                <th class="px-3 py-2.5">Ledgers</th>
                <th class="px-3 py-2.5">Narration</th>
                <th class="px-3 py-2.5 text-right">Credit</th>
                <th class="px-3 py-2.5 text-right">Debit</th>
                <th class="px-3 py-2.5 text-center">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              ${pg.items.length > 0 ? pg.items.map((v, i) => `
                <tr class="hover:bg-sky-50/40">
                  <td class="px-3 py-2 text-slate-500">${pg.startIdx + i}</td>
                  <td class="px-3 py-2 font-mono">${esc(v.date)}</td>
                  <td class="px-3 py-2 font-mono text-[11px] text-slate-500">${esc((v.createdAt || "").replace("T", " ").slice(0, 19))}</td>
                  <td class="px-3 py-2 font-mono font-bold text-sky-700">${esc(v.voucherNo)}</td>
                  <td class="px-3 py-2 font-semibold text-slate-900">${esc(v.ledger)}</td>
                  <td class="px-3 py-2 text-slate-600">${esc(v.narration || "-")}</td>
                  <td class="px-3 py-2 text-right font-mono font-bold text-emerald-700">${fmt(v.credit)}</td>
                  <td class="px-3 py-2 text-right font-mono font-bold text-rose-700">${fmt(v.debit)}</td>
                  <td class="px-3 py-2 text-center">
                    <button onclick="window._erpVchDelete('${type}', '${v.id}')" class="p-1 text-red-600 hover:bg-red-50 rounded" title="Delete"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </td>
                </tr>
              `).join("") : `<tr><td colspan="9" class="py-8 text-center text-slate-400">No data available in table</td></tr>`}
            </tbody>
          </table>
        </div>
        ${renderPaginationBar(pg, isPayment ? "window._erpVchPagePay" : "window._erpVchPageRec")}
      </div>
    `;

    window._erpVchFilter = (t) => {
      const target = t === "PAYMENT" ? erpState.voucherPay : erpState.voucherRec;
      target.billType = document.getElementById("vchBillType" + (t === "PAYMENT" ? "Pay" : "Rec")).value;
      target.page = 1;
      renderVouchersView(container, t);
    };
    window._erpVchReset = (t) => {
      const target = t === "PAYMENT" ? erpState.voucherPay : erpState.voucherRec;
      target.billType = "ALL"; target.search = ""; target.page = 1;
      renderVouchersView(container, t);
    };
    window._erpVchSearch = (t, v, pos) => {
      const target = t === "PAYMENT" ? erpState.voucherPay : erpState.voucherRec;
      target.search = v; target.page = 1;
      renderVouchersView(container, t);
      if (window.restoreInputFocus) window.restoreInputFocus("erpVchSearchInp" + (t === "PAYMENT" ? "Pay" : "Rec"), pos);
    };
    window._erpVchPageSize = (t, v) => { (t === "PAYMENT" ? erpState.voucherPay : erpState.voucherRec).pageSize = v; renderVouchersView(container, t); };
    window._erpVchPagePay = (p) => { erpState.voucherPay.page = p; renderVouchersView(container, "PAYMENT"); };
    window._erpVchPageRec = (p) => { erpState.voucherRec.page = p; renderVouchersView(container, "RECEIPT"); };
    window._erpVchDelete = async (t, id) => {
      if (confirm("Delete this voucher?")) {
        await st.deleteVoucher(id);
        renderVouchersView(container, t);
      }
    };
    window._erpVchCSV = (t) => {
      const list = st.getVouchers(t, t === "PAYMENT" ? erpState.voucherPay : erpState.voucherRec);
      exportCSV(`${t.toLowerCase()}_vouchers.csv`, ["SNo", "Date", "Created", "Voucher No", "Ledgers", "Narration", "Credit", "Debit"],
        list.map((v, i) => [i + 1, v.date, v.createdAt, v.voucherNo, v.ledger, v.narration, v.credit, v.debit]));
    };
    window._erpVchPDF = (t) => {
      const list = st.getVouchers(t, t === "PAYMENT" ? erpState.voucherPay : erpState.voucherRec);
      exportTablePDF(t === "PAYMENT" ? "Payment Vouchers" : "Receipt Vouchers", ["#", "Date", "Voucher No", "Ledgers", "Narration", "Credit", "Debit"],
        list.map((v, i) => [i + 1, v.date, v.voucherNo, v.ledger, v.narration || "-", fmt(v.credit), fmt(v.debit)]),
        `${t.toLowerCase()}_vouchers.pdf`);
    };
    if (window.lucide) lucide.createIcons();
  }

  // -----------------------------------------
  // 7. AREA WISE ITEM REPORT (Screenshot 8)
  // -----------------------------------------
  function renderAreaWiseItemReportView(container) {
    const st = window.appState;
    const f = erpState.areaItem;
    const { rows, totals } = st.getAreaWiseItemReport(f);
    const areas = getUniqueAreas();
    const vehicles = Array.from(new Set([...window.ERP_MASTERS.vehicles, ...st.orders.map(o => o.vehicle).filter(Boolean)]));

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 class="text-xl font-black text-slate-900">Area Wise Item Report</h2>
            <p class="text-xs text-slate-500">Aggregated quantity & free quantity sold across areas, routes, users & vehicles</p>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="window._erpAreaToggle()" class="p-1.5 rounded-lg border border-emerald-300 text-emerald-700 hover:bg-emerald-50" title="Toggle Filters"><i data-lucide="filter" class="w-4 h-4"></i></button>
            <button onclick="window._erpAreaPDF()" class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-bold">PDF</button>
            <button onclick="window._erpAreaCSV()" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold">Excel</button>
          </div>
        </div>

        <div id="erpAreaFilters" class="${f.showFilters ? '' : 'hidden'} grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-2 text-xs items-end">
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Start Date</label><input id="aiStart" type="date" value="${esc(f.startDate)}" class="w-full px-2 py-1.5 rounded-lg border border-slate-200"></div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">End Date</label><input id="aiEnd" type="date" value="${esc(f.endDate)}" class="w-full px-2 py-1.5 rounded-lg border border-slate-200"></div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Area</label>
            <select id="aiArea" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>${areas.map(a => `<option value="${esc(a)}" ${f.area === a ? "selected" : ""}>${esc(a)}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">User</label>
            <select id="aiUser" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>${st.users.map(u => `<option value="${u.id}" ${f.userId === u.id ? "selected" : ""}>${esc(u.fullName)}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Vehicle</label>
            <select id="aiVeh" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>${vehicles.map(v => `<option value="${esc(v)}" ${f.vehicle === v ? "selected" : ""}>${esc(v)}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Branch</label>
            <select id="aiBranch" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">All</option>${window.ERP_MASTERS.branches.map(br => `<option value="${br}" ${f.branch === br ? "selected" : ""}>${br}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Billtype</label>
            <select id="aiBill" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>${window.ERP_MASTERS.billTypes.map(bt => `<option value="${bt}" ${f.billType === bt ? "selected" : ""}>${bt}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Item</label><input id="aiItem" type="text" value="${esc(f.item)}" placeholder="Item" class="w-full px-2 py-1.5 rounded-lg border border-slate-200"></div>
          <div class="flex gap-1">
            <button onclick="window._erpAreaApply()" class="flex-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Search</button>
            <button onclick="window._erpAreaReset()" class="px-2.5 py-1.5 rounded-lg bg-emerald-500 text-white font-bold">Reset</button>
          </div>
        </div>

        <div class="overflow-x-auto rounded-xl border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-sky-700 text-white font-bold">
              <tr>
                <th class="px-3 py-2.5 w-16">SNo</th>
                <th class="px-3 py-2.5">Item</th>
                <th class="px-3 py-2.5 text-right">Quantity</th>
                <th class="px-3 py-2.5 text-right">Free Quantity</th>
                <th class="px-3 py-2.5 text-right">Total Quantity</th>
                <th class="px-3 py-2.5">Unit</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              ${rows.length > 0 ? rows.map((r, i) => `
                <tr class="hover:bg-sky-50/40">
                  <td class="px-3 py-2 text-slate-500">${i + 1}</td>
                  <td class="px-3 py-2 font-semibold text-slate-900">${esc(r.item)}</td>
                  <td class="px-3 py-2 text-right font-mono">${fmt0(r.quantity)}</td>
                  <td class="px-3 py-2 text-right font-mono text-emerald-700">${fmt0(r.freeQuantity)}</td>
                  <td class="px-3 py-2 text-right font-mono font-black">${fmt0(r.totalQuantity)}</td>
                  <td class="px-3 py-2">${esc(r.unit)}</td>
                </tr>
              `).join("") : `<tr><td colspan="6" class="py-8 text-center text-slate-400">No items found for selected filters.</td></tr>`}
            </tbody>
            <tfoot class="bg-slate-100 font-black border-t-2 border-slate-300">
              <tr>
                <td colspan="2" class="px-3 py-2.5 text-right">Total</td>
                <td class="px-3 py-2.5 text-right font-mono">${fmt0(totals.quantity)}</td>
                <td class="px-3 py-2.5 text-right font-mono">${fmt0(totals.freeQuantity)}</td>
                <td class="px-3 py-2.5 text-right font-mono">${fmt0(totals.totalQuantity)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;

    window._erpAreaToggle = () => { f.showFilters = !f.showFilters; renderAreaWiseItemReportView(container); };
    window._erpAreaApply = () => {
      f.startDate = document.getElementById("aiStart").value;
      f.endDate = document.getElementById("aiEnd").value;
      f.area = document.getElementById("aiArea").value;
      f.userId = document.getElementById("aiUser").value;
      f.vehicle = document.getElementById("aiVeh").value;
      f.branch = document.getElementById("aiBranch").value;
      f.billType = document.getElementById("aiBill").value;
      f.item = document.getElementById("aiItem").value;
      renderAreaWiseItemReportView(container);
    };
    window._erpAreaReset = () => {
      Object.assign(f, { startDate: "", endDate: "", area: "ALL", userId: "ALL", vehicle: "ALL", branch: "ALL", billType: "ALL", item: "" });
      renderAreaWiseItemReportView(container);
    };
    window._erpAreaCSV = () => exportCSV("area_wise_item_report.csv", ["SNo", "Item", "Quantity", "Free Quantity", "Total Quantity", "Unit"],
      rows.map((r, i) => [i + 1, r.item, r.quantity, r.freeQuantity, r.totalQuantity, r.unit]));
    window._erpAreaPDF = () => exportTablePDF("Area Wise Item Report", ["#", "Item", "Qty", "Free Qty", "Total Qty", "Unit"],
      rows.map((r, i) => [i + 1, r.item, fmt0(r.quantity), fmt0(r.freeQuantity), fmt0(r.totalQuantity), r.unit]), "area_wise_item_report.pdf");
    if (window.lucide) lucide.createIcons();
  }

  // -----------------------------------------
  // 8. ROUTE CUSTOMER BILL DETAILS (Screenshot 9)
  // -----------------------------------------
  function renderRouteCustomerBillDetailsView(container) {
    const st = window.appState;
    const f = erpState.routeBills;
    const { rows, totals } = st.getRouteCustomerBillDetails(f);
    const pg = paginate(rows, f.page, f.pageSize);
    const areas = getUniqueAreas();
    const vehicles = Array.from(new Set([...window.ERP_MASTERS.vehicles, ...st.orders.map(o => o.vehicle).filter(Boolean)]));

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 class="text-xl font-black text-slate-900">Route Customer Bill Details</h2>
            <p class="text-xs text-slate-500">Total Bill: ₹${fmt(totals.amount)} • Collected: <b class="text-emerald-700">₹${fmt(totals.collectedAmount)}</b> • Balance: <b class="text-rose-700">₹${fmt(totals.balance)}</b></p>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="window.print()" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">Print</button>
            <button onclick="window._erpRcbPDF()" class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-bold">PDF</button>
            <button onclick="window._erpRcbCSV()" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold">Excel</button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-2 text-xs items-end">
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Start Date</label><input id="rcbStart" type="date" value="${esc(f.startDate)}" class="w-full px-2 py-1.5 rounded-lg border border-slate-200"></div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">End Date</label><input id="rcbEnd" type="date" value="${esc(f.endDate)}" class="w-full px-2 py-1.5 rounded-lg border border-slate-200"></div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Area</label>
            <select id="rcbArea" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>${areas.map(a => `<option value="${esc(a)}" ${f.area === a ? "selected" : ""}>${esc(a)}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Route</label>
            <select id="rcbRoute" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>${st.routes.map(r => `<option value="${r.id}" ${f.routeId === r.id ? "selected" : ""}>${esc(r.name)}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">User</label>
            <select id="rcbUser" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>${st.users.map(u => `<option value="${u.id}" ${f.userId === u.id ? "selected" : ""}>${esc(u.fullName)}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Vehicle</label>
            <select id="rcbVeh" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>${vehicles.map(v => `<option value="${esc(v)}" ${f.vehicle === v ? "selected" : ""}>${esc(v)}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Branch</label>
            <select id="rcbBranch" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">All</option>${window.ERP_MASTERS.branches.map(br => `<option value="${br}" ${f.branch === br ? "selected" : ""}>${br}</option>`).join("")}
            </select>
          </div>
          <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Bill Type</label>
            <select id="rcbBill" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
              <option value="ALL">Select</option>${window.ERP_MASTERS.billTypes.map(bt => `<option value="${bt}" ${f.billType === bt ? "selected" : ""}>${bt}</option>`).join("")}
            </select>
          </div>
          <div class="flex gap-1">
            <button onclick="window._erpRcbApply()" class="flex-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Search</button>
            <button onclick="window._erpRcbReset()" class="px-2 py-1.5 rounded-lg bg-slate-100 font-bold">↺</button>
          </div>
        </div>

        <div class="overflow-x-auto rounded-xl border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-sky-700 text-white font-bold">
              <tr>
                <th class="px-3 py-2.5">SNo</th>
                <th class="px-3 py-2.5">Customer</th>
                <th class="px-3 py-2.5">Date</th>
                <th class="px-3 py-2.5">Bill no</th>
                <th class="px-3 py-2.5">Address</th>
                <th class="px-3 py-2.5">Area</th>
                <th class="px-3 py-2.5">Route</th>
                <th class="px-3 py-2.5 text-right">Amount</th>
                <th class="px-3 py-2.5 text-right">Balance</th>
                <th class="px-3 py-2.5 text-right">Collected Amount</th>
                <th class="px-3 py-2.5 text-center">Signature</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              ${pg.items.length > 0 ? pg.items.map((r, i) => `
                <tr class="hover:bg-sky-50/40">
                  <td class="px-3 py-2 text-slate-500">${pg.startIdx + i}</td>
                  <td class="px-3 py-2 font-semibold text-slate-900">${esc(r.customer)}</td>
                  <td class="px-3 py-2 font-mono">${esc(r.date)}</td>
                  <td class="px-3 py-2 font-mono font-bold text-sky-700">${esc(r.billNo)}</td>
                  <td class="px-3 py-2 text-slate-600">${esc(r.address)}</td>
                  <td class="px-3 py-2 text-slate-600">${esc(r.area)}</td>
                  <td class="px-3 py-2 text-slate-600">${esc(r.route)}</td>
                  <td class="px-3 py-2 text-right font-mono font-bold">${fmt(r.amount)}</td>
                  <td class="px-3 py-2 text-right font-mono font-bold ${r.balance > 0 ? 'text-rose-600' : 'text-emerald-700'}">${fmt(r.balance)}</td>
                  <td class="px-3 py-2 text-right font-mono font-bold text-emerald-700">
                    <button onclick="window.openCollectionModal('${r.id}')" class="hover:underline" title="Click to update collected amount">${fmt(r.collectedAmount)}</button>
                  </td>
                  <td class="px-3 py-2 text-center">
                    ${r.signature ? `<span class="italic font-semibold text-slate-700">${esc(r.signature)}</span>` : `<button onclick="window.openCollectionModal('${r.id}')" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-sky-100 text-[10px] font-bold text-sky-700">Sign / Collect</button>`}
                  </td>
                </tr>
              `).join("") : `<tr><td colspan="11" class="py-8 text-center text-slate-400">No bills found.</td></tr>`}
            </tbody>
          </table>
        </div>
        ${renderPaginationBar(pg, "window._erpRcbPage")}
      </div>
    `;

    window._erpRcbApply = () => {
      f.startDate = document.getElementById("rcbStart").value;
      f.endDate = document.getElementById("rcbEnd").value;
      f.area = document.getElementById("rcbArea").value;
      f.routeId = document.getElementById("rcbRoute").value;
      f.userId = document.getElementById("rcbUser").value;
      f.vehicle = document.getElementById("rcbVeh").value;
      f.branch = document.getElementById("rcbBranch").value;
      f.billType = document.getElementById("rcbBill").value;
      f.page = 1;
      renderRouteCustomerBillDetailsView(container);
    };
    window._erpRcbReset = () => {
      Object.assign(f, { startDate: "", endDate: "", area: "ALL", routeId: "ALL", userId: "ALL", vehicle: "ALL", branch: "ALL", billType: "ALL", search: "", page: 1 });
      renderRouteCustomerBillDetailsView(container);
    };
    window._erpRcbPage = (p) => { f.page = p; renderRouteCustomerBillDetailsView(container); };
    window._erpRcbCSV = () => exportCSV("route_customer_bill_details.csv", ["SNo", "Customer", "Date", "Bill No", "Address", "Area", "Route", "Amount", "Balance", "Collected Amount", "Signature"],
      rows.map((r, i) => [i + 1, r.customer, r.date, r.billNo, r.address, r.area, r.route, r.amount, r.balance, r.collectedAmount, r.signature]));
    window._erpRcbPDF = () => exportTablePDF("Route Customer Bill Details", ["#", "Customer", "Date", "Bill No", "Route", "Amount", "Balance", "Collected", "Sign"],
      rows.map((r, i) => [i + 1, r.customer, r.date, r.billNo, r.route, fmt(r.amount), fmt(r.balance), fmt(r.collectedAmount), r.signature || ""]), "route_customer_bill_details.pdf");
    if (window.lucide) lucide.createIcons();
  }

  // -----------------------------------------
  // 9. SETTINGS -> MY MENU (Screenshot 10)
  // -----------------------------------------
  function renderMyMenuView(container) {
    const st = window.appState;
    const menus = st.myMenu || [];
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 class="text-xl font-black text-slate-900">My Menu</h2>
            <p class="text-xs text-slate-500">Control which modules appear as active quick shortcuts on the Dashboard</p>
          </div>
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-sky-700">Showing ${menus.length} entries</span>
        </div>

        <div class="overflow-x-auto rounded-xl border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-sky-700 text-white font-bold">
              <tr>
                <th class="px-4 py-2.5">Menu</th>
                <th class="px-4 py-2.5">Section</th>
                <th class="px-4 py-2.5">Dashboard</th>
                <th class="px-4 py-2.5 text-center w-24">Toggle</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              ${menus.map(m => `
                <tr class="hover:bg-sky-50/40">
                  <td class="px-4 py-3 font-semibold text-slate-900">${esc(m.label)}</td>
                  <td class="px-4 py-3 text-slate-500">${esc(m.section)}</td>
                  <td class="px-4 py-3">
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${m.dashboardActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'}">
                      ${m.dashboardActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-center">
                    <button onclick="window._erpToggleMenu('${m.id}')" class="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200" title="Toggle Dashboard Visibility">
                      <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
    window._erpToggleMenu = async (id) => {
      await st.toggleMenuSetting(id);
      renderMyMenuView(container);
      if (window.showToast) window.showToast("Dashboard menu shortcut updated!");
    };
    if (window.lucide) lucide.createIcons();
  }

  // -----------------------------------------
  // 10. PURCHASES, ORDERS, RETURNS & SUPPLIERS HUB
  // -----------------------------------------
  function renderPurchasesReturnsView(container) {
    const st = window.appState;
    const sub = window._erpTxSubTab || "Purchase";
    const tabs = ["Purchase", "Purchase Order", "Sales Return", "Purchase Return", "Suppliers"];
    const mapList = {
      "Purchase": st.purchases || [],
      "Purchase Order": st.purchaseOrders || [],
      "Sales Return": st.salesReturns || [],
      "Purchase Return": st.purchaseReturns || []
    };
    const kindMap = {
      "Purchase": "PURCHASE",
      "Purchase Order": "PURCHASE_ORDER",
      "Sales Return": "SALES_RETURN",
      "Purchase Return": "PURCHASE_RETURN"
    };

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 class="text-xl font-black text-slate-900">Purchases, Returns & Suppliers</h2>
            <p class="text-xs text-slate-500">Manage Purchase Bills, Purchase Orders, Sales Returns, Purchase Returns & Suppliers</p>
          </div>
          ${sub === "Suppliers"
            ? `<button onclick="window.openSupplierModal()" class="px-3.5 py-1.5 rounded-lg bg-sky-700 text-white text-xs font-bold">+ Add Supplier</button>`
            : `<button onclick="window.openErpTxModal('${kindMap[sub]}', '${sub}')" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold">+ Add ${sub}</button>`}
        </div>

        <div class="flex flex-wrap gap-1.5 text-xs font-bold">
          ${tabs.map(t => `
            <button onclick="window._erpTxSubTab='${t}'; window.ERP.renderPurchasesReturnsView(document.getElementById('adminTabContent') || document.getElementById('billingMainContentArea'));"
              class="px-3 py-1.5 rounded-lg ${sub === t ? 'bg-sky-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${t}</button>
          `).join("")}
        </div>

        ${sub === "Suppliers" ? `
          <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-left text-xs">
              <thead class="bg-sky-700 text-white font-bold">
                <tr><th class="px-3 py-2.5">SNo</th><th class="px-3 py-2.5">Supplier</th><th class="px-3 py-2.5">Phone</th><th class="px-3 py-2.5">GSTIN</th><th class="px-3 py-2.5">Address</th><th class="px-3 py-2.5 text-right">Balance</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${(st.suppliers || []).map((s, i) => `
                  <tr class="hover:bg-sky-50/40"><td class="px-3 py-2">${i + 1}</td><td class="px-3 py-2 font-bold">${esc(s.name)}</td><td class="px-3 py-2 font-mono">${esc(s.phone)}</td><td class="px-3 py-2 font-mono">${esc(s.gstNumber)}</td><td class="px-3 py-2">${esc(s.address)}</td><td class="px-3 py-2 text-right font-mono font-bold">₹${fmt(s.balance)}</td></tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-left text-xs">
              <thead class="bg-sky-700 text-white font-bold">
                <tr><th class="px-3 py-2.5">SNo</th><th class="px-3 py-2.5">Doc No</th><th class="px-3 py-2.5">Date</th><th class="px-3 py-2.5">Party / Supplier</th><th class="px-3 py-2.5">Notes</th><th class="px-3 py-2.5">Status</th><th class="px-3 py-2.5 text-right">Amount</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${mapList[sub].length > 0 ? mapList[sub].map((d, i) => `
                  <tr class="hover:bg-sky-50/40"><td class="px-3 py-2">${i + 1}</td><td class="px-3 py-2 font-mono font-bold text-sky-700">${esc(d.docNo)}</td><td class="px-3 py-2 font-mono">${esc(d.date)}</td><td class="px-3 py-2 font-semibold">${esc(d.supplierName)}</td><td class="px-3 py-2 text-slate-500">${esc(d.notes || "-")}</td><td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px]">${esc(d.status)}</span></td><td class="px-3 py-2 text-right font-mono font-bold">₹${fmt(d.totalAmount)}</td></tr>
                `).join("") : `<tr><td colspan="7" class="py-8 text-center text-slate-400">No ${sub} records yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
    if (window.lucide) lucide.createIcons();
  }

  window.ERP = {
    renderQuickSearchBar,
    renderDashboardView,
    renderStockReportView,
    renderSalesRegisterView,
    renderSalesBillView,
    renderVouchersView,
    renderAreaWiseItemReportView,
    renderRouteCustomerBillDetailsView,
    renderMyMenuView,
    renderPurchasesReturnsView
  };
})();

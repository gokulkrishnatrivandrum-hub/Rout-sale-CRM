/**
 * Spanish Trading ERP Extension Layer
 * - Master lists: Godowns, Vehicles, Bill Types, Banks, Branches, Suppliers
 * - Spanish Trading seed catalog (exact items from Stock Report)
 * - Vouchers (Payment & Receipt), Purchases, Sales/Purchase Returns, Purchase Orders
 * - My Menu settings (Dashboard Active/Inactive)
 * - ERP Reporting & Analytics queries attached to AppState.prototype
 */

(function() {
  window.ERP_MASTERS = {
    companyName: "Spanish Trading",
    branches: ["Trivandrum", "Calicut", "Kochi"],
    godowns: ["Main Location", "Trivandrum Branch", "Van Stock"],
    vehicles: ["KL21S68", "KL21V2875", "KL01AB1234", "KL11CD5678"],
    billTypes: ["TVM B2B", "TVM B2C", "CLT B2B", "CLT B2C"],
    banks: ["State Bank of India", "Federal Bank", "HDFC Bank", "South Indian Bank", "UPI / GPay"],
    packedByList: ["Sujith", "Arun", "Manoj", "Deepak", "Nikhil"],
    materialTypes: ["Finished Goods", "Raw Material", "Packaging"],
    saleRateTypes: ["Sale Rate", "Wholesale", "MRP"],
    printSizes: ["FULL", "HALF", "A5", "THERMAL"],
    areas: [
      "Vellarada", "Kuttappu", "Kallikkad", "Charupara", "Ottashekaramangalam",
      "Amachal", "Kattakkode", "Poovachal", "Kalluvathukkal", "Palayam",
      "Mavoor Road", "Feroke", "Koyilandy", "Vadakara", "Balussery", "Kunnamangalam"
    ]
  };

  const SPANISH_SEED_PRODUCTS = [
    {
      id: "prod_st_1", barcode: "Y1", sku: "Y1", hsn: "3402", brand: "Spanish Trading",
      name: "Spanish Lotion Colour 1Liter", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Finished Goods", unit: "Bottle",
      openingStock: 1200, openingStockRate: 23.0, closingStockRate: 23.0,
      costPrice: 23.0, price: 32.0, wholesalePrice: 29.0, mrp: 45.0,
      currentStock: 860, minAlertLevel: 100, totalAddedStock: 1200, gstRate: 18, icon: "droplet"
    },
    {
      id: "prod_st_2", barcode: "Y2", sku: "Y2", hsn: "3402", brand: "Spanish Trading",
      name: "Spanish Lotion White 1Liter", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Finished Goods", unit: "Bottle",
      openingStock: 950, openingStockRate: 23.0, closingStockRate: 23.0,
      costPrice: 23.0, price: 32.0, wholesalePrice: 29.0, mrp: 45.0,
      currentStock: 640, minAlertLevel: 100, totalAddedStock: 950, gstRate: 18, icon: "droplet"
    },
    {
      id: "prod_st_3", barcode: "Y3", sku: "Y3", hsn: "3402", brand: "Spanish Trading",
      name: "Spanish Floor Cleaner 500ML", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Finished Goods", unit: "Bottle",
      openingStock: 800, openingStockRate: 42.0, closingStockRate: 42.0,
      costPrice: 42.0, price: 58.0, wholesalePrice: 54.0, mrp: 75.0,
      currentStock: 520, minAlertLevel: 80, totalAddedStock: 800, gstRate: 18, icon: "spray-can"
    },
    {
      id: "prod_st_4", barcode: "Y4", sku: "Y4", hsn: "3401", brand: "Spanish Trading",
      name: "Spanish Soap 100Gm Sandle", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Finished Goods", unit: "Pcs",
      openingStock: 1500, openingStockRate: 14.5, closingStockRate: 14.5,
      costPrice: 14.5, price: 22.0, wholesalePrice: 19.5, mrp: 28.0,
      currentStock: 1120, minAlertLevel: 150, totalAddedStock: 1500, gstRate: 18, icon: "sparkles"
    },
    {
      id: "prod_st_5", barcode: "Y5", sku: "Y5", hsn: "3808", brand: "Spanish Trading",
      name: "Spanish Black Phenyl 500Ml", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Finished Goods", unit: "Bottle",
      openingStock: 750, openingStockRate: 26.0, closingStockRate: 26.0,
      costPrice: 26.0, price: 38.0, wholesalePrice: 34.0, mrp: 50.0,
      currentStock: 495, minAlertLevel: 80, totalAddedStock: 750, gstRate: 18, icon: "spray-can"
    },
    {
      id: "prod_st_6", barcode: "Y6", sku: "Y6", hsn: "3402", brand: "Spanish Trading",
      name: "Spanish Lotion Concentrate 100Ml Mixed", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Raw Material", unit: "Bottle",
      openingStock: 600, openingStockRate: 33.0, closingStockRate: 33.0,
      costPrice: 33.0, price: 48.0, wholesalePrice: 44.0, mrp: 60.0,
      currentStock: 390, minAlertLevel: 60, totalAddedStock: 600, gstRate: 18, icon: "droplet"
    },
    {
      id: "prod_st_7", barcode: "Y8", sku: "Y8", hsn: "3402", brand: "Spanish Trading",
      name: "Spanish Toilet Cleaner 250Ml", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Finished Goods", unit: "Bottle",
      openingStock: 900, openingStockRate: 25.0, closingStockRate: 25.0,
      costPrice: 25.0, price: 36.0, wholesalePrice: 33.0, mrp: 48.0,
      currentStock: 615, minAlertLevel: 90, totalAddedStock: 900, gstRate: 18, icon: "spray-can"
    },
    {
      id: "prod_st_8", barcode: "Y9", sku: "Y9", hsn: "3402", brand: "Spanish Trading",
      name: "Spanish Toilet Cleaner 500Ml", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Finished Goods", unit: "Bottle",
      openingStock: 850, openingStockRate: 42.0, closingStockRate: 42.0,
      costPrice: 42.0, price: 62.0, wholesalePrice: 56.0, mrp: 80.0,
      currentStock: 470, minAlertLevel: 75, totalAddedStock: 850, gstRate: 18, icon: "spray-can"
    },
    {
      id: "prod_st_9", barcode: "Y10", sku: "Y10", hsn: "3402", brand: "Spanish Trading",
      name: "Spanish Floor Cleaner 250Ml", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Finished Goods", unit: "Bottle",
      openingStock: 1000, openingStockRate: 24.0, closingStockRate: 24.0,
      costPrice: 24.0, price: 34.0, wholesalePrice: 31.0, mrp: 45.0,
      currentStock: 730, minAlertLevel: 100, totalAddedStock: 1000, gstRate: 18, icon: "sparkles"
    },
    {
      id: "prod_st_10", barcode: "Y11", sku: "Y11", hsn: "3401", brand: "Spanish Trading",
      name: "Spanish Hand Wash 250Ml", category: "Cleaning Products", distributor: "Spanish Trading",
      godown: "Main Location", materialType: "Finished Goods", unit: "Bottle",
      openingStock: 700, openingStockRate: 30.0, closingStockRate: 30.0,
      costPrice: 30.0, price: 45.0, wholesalePrice: 40.0, mrp: 58.0,
      currentStock: 410, minAlertLevel: 70, totalAddedStock: 700, gstRate: 18, icon: "droplet"
    }
  ];

  const SEED_SUPPLIERS = [
    { id: "sup_1", name: "Spanish Chemicals Pvt Ltd", phone: "9847001122", gstNumber: "32AABCS1001A1Z2", address: "Industrial Estate, Trivandrum", balance: 48500 },
    { id: "sup_2", name: "Malabar Agro Mills", phone: "9847003344", gstNumber: "32AABCM2002B1Z5", address: "Feroke, Calicut", balance: 22000 },
    { id: "sup_3", name: "Kera Packaging Solutions", phone: "9847005566", gstNumber: "32AABCK3003C1Z9", address: "Kinfra Park, Kochi", balance: 11400 }
  ];

  const SEED_VOUCHERS = [
    {
      id: "vch_p_1", type: "PAYMENT", voucherNo: "PV-2026-001", date: "2026-10-24",
      createdAt: "2026-10-24T10:15:00.000Z", billType: "TVM B2B",
      ledger: "Spanish Chemicals Pvt Ltd", narration: "Raw material batch settlement",
      credit: 0, debit: 18500, paymentMode: "Bank", bankName: "Federal Bank"
    },
    {
      id: "vch_r_1", type: "RECEIPT", voucherNo: "RV-2026-001", date: "2026-10-24",
      createdAt: "2026-10-24T11:30:00.000Z", billType: "TVM B2B",
      ledger: "Royal Bakers & Cool Bar", narration: "Cash collection against invoice",
      credit: 4200, debit: 0, paymentMode: "Cash", bankName: ""
    }
  ];

  const DEFAULT_MY_MENU = [
    { id: "menu_area_item", key: "area_item_report", label: "Area Wise Item Report", dashboardActive: true, section: "Reports", roles: ["ADMIN", "BILLING"] },
    { id: "menu_my_menu", key: "my_menu", label: "My Menu", dashboardActive: false, section: "Settings", roles: ["ADMIN"] },
    { id: "menu_payment_vch", key: "payment_vouchers", label: "Payment Vouchers", dashboardActive: true, section: "Vouchers", roles: ["ADMIN", "BILLING"] },
    { id: "menu_receipt_vch", key: "receipt_vouchers", label: "Receipt Vouchers", dashboardActive: true, section: "Vouchers", roles: ["ADMIN", "BILLING"] },
    { id: "menu_route_bills", key: "route_customer_bills", label: "Route Customer Bill Details", dashboardActive: true, section: "Reports", roles: ["ADMIN", "BILLING"] },
    { id: "menu_sales_bill", key: "sales_bill", label: "Sales Bill", dashboardActive: true, section: "Sales", roles: ["ADMIN", "BILLING"] },
    { id: "menu_sales_reg", key: "sales_register", label: "Sales Register", dashboardActive: true, section: "Sales", roles: ["ADMIN", "BILLING"] },
    { id: "menu_stock_rep", key: "stock_report", label: "Stock Report", dashboardActive: true, section: "Inventory Reports", roles: ["ADMIN", "BILLING"] }
  ];

  const SEED_PURCHASES = [
    {
      id: "pur_1", docNo: "PUR-2026-001", type: "PURCHASE", date: "2026-10-24",
      supplierName: "Spanish Chemicals Pvt Ltd", totalAmount: 24500, notes: "Lotion base & bottles", status: "COMPLETED"
    }
  ];

  const SEED_PURCHASE_ORDERS = [
    {
      id: "po_1", docNo: "PO-2026-001", type: "PURCHASE_ORDER", date: "2026-10-24",
      supplierName: "Kera Packaging Solutions", totalAmount: 14000, notes: "500ml empty bottles x 4000", status: "OPEN"
    }
  ];

  const SEED_SALES_RETURNS = [];
  const SEED_PURCHASE_RETURNS = [];

  if (!window.AppState && typeof AppState === "undefined") {
    return;
  }

  const proto = AppState.prototype;

  proto.ensureErpData = async function(forceReset = false) {
    // 1. Add Spanish Trading products if missing & enrich all existing products
    const existingIds = new Set(this.products.map(p => p.id));
    for (const sp of SPANISH_SEED_PRODUCTS) {
      if (!existingIds.has(sp.id)) {
        this.products.unshift(JSON.parse(JSON.stringify(sp)));
      }
    }

    this.products = this.products.map((p, idx) => {
      const cost = parseFloat(p.costPrice) || (parseFloat(p.price) * 0.8) || 0;
      const stock = parseFloat(p.currentStock) || 0;
      return {
        ...p,
        barcode: p.barcode || `Y${idx + 1}`,
        hsn: p.hsn || (p.category === "Cleaning Products" ? "3402" : "2106"),
        brand: p.brand || (p.name && p.name.toLowerCase().includes("spanish") ? "Spanish Trading" : (p.distributor || "General")),
        godown: p.godown || "Main Location",
        materialType: p.materialType || "Finished Goods",
        openingStock: p.openingStock !== undefined ? p.openingStock : (p.totalAddedStock || stock),
        openingStockRate: p.openingStockRate !== undefined ? p.openingStockRate : cost,
        closingStockRate: p.closingStockRate !== undefined ? p.closingStockRate : cost,
        wholesalePrice: p.wholesalePrice !== undefined ? p.wholesalePrice : (parseFloat(p.price) || 0),
        mrp: p.mrp !== undefined ? p.mrp : Math.round((parseFloat(p.price) || 0) * 1.18 * 100) / 100
      };
    });

    // 2. Enrich existing orders with ERP metadata deterministically
    const vehicles = window.ERP_MASTERS.vehicles;
    const packedByList = window.ERP_MASTERS.packedByList;
    this.orders = this.orders.map((o, idx) => {
      const route = this.routes.find(r => r.id === o.routeId);
      const area = o.area || (route && route.area ? route.area.split(",")[0].trim() : "Trivandrum");
      const gstType = (o.gstType || (o.isGst ? "b2b" : "b2c")).toLowerCase();
      const billType = o.billType || (gstType === "b2b" ? "TVM B2B" : "TVM B2C");
      const total = parseFloat(o.totalAmount) || 0;
      const paymentMode = o.paymentMode || (idx % 4 === 0 ? "Credit" : (idx % 3 === 0 ? "Bank" : "Cash"));
      const cashAmt = o.cashAmount !== undefined ? o.cashAmount : (paymentMode === "Cash" ? total : 0);
      const bankAmt = o.bankAmount !== undefined ? o.bankAmount : (paymentMode === "Bank" ? total : 0);
      const creditAmt = o.creditAmount !== undefined ? o.creditAmount : (paymentMode === "Credit" ? total : 0);
      const collected = o.collectedAmount !== undefined ? o.collectedAmount : (cashAmt + bankAmt);
      const balance = o.balanceAmount !== undefined ? o.balanceAmount : Math.max(0, Math.round((total - collected) * 100) / 100);
      const invDate = o.invoiceDate || (o.createdAt ? o.createdAt.split("T")[0] : new Date().toISOString().split("T")[0]);
      const items = (o.items || []).map(it => {
        const prod = this.products.find(p => p.id === it.productId);
        return {
          ...it,
          barcode: it.barcode || (prod ? prod.barcode : ""),
          godown: it.godown || (prod ? prod.godown : "Main Location"),
          freeQty: parseFloat(it.freeQty) || 0,
          unit: it.unit || (prod ? prod.unit : "Pcs"),
          gstRate: it.gstRate !== undefined ? it.gstRate : (o.isGst ? (prod ? prod.gstRate : (o.gstRate || 18)) : 0),
          disAmt: parseFloat(it.disAmt) || 0,
          disPct: parseFloat(it.disPct) || 0,
          gstAmt: parseFloat(it.gstAmt) || 0
        };
      });
      return {
        ...o,
        invoiceDate: invDate,
        branch: o.branch || "Trivandrum",
        area,
        refNo: o.refNo || "",
        billType,
        gstType,
        gstMode: o.gstMode || "EXCLUDED",
        saleRateType: o.saleRateType || "Sale Rate",
        vehicle: o.vehicle || vehicles[idx % vehicles.length],
        packedBy: o.packedBy || packedByList[idx % packedByList.length],
        packingDetails: o.packingDetails || "",
        distance: o.distance || "",
        remarks: o.remarks || "",
        printSize: o.printSize || "FULL",
        paymentMode,
        bankName: o.bankName || (paymentMode === "Bank" ? "State Bank of India" : ""),
        cashAmount: cashAmt,
        bankAmount: bankAmt,
        creditAmount: creditAmt,
        collectedAmount: collected,
        balanceAmount: balance,
        signature: o.signature || "",
        items
      };
    });

    // 3. Load or seed ERP collections
    if (forceReset) {
      this.suppliers = JSON.parse(JSON.stringify(SEED_SUPPLIERS));
      this.vouchers = JSON.parse(JSON.stringify(SEED_VOUCHERS));
      this.myMenu = JSON.parse(JSON.stringify(DEFAULT_MY_MENU));
      this.purchases = JSON.parse(JSON.stringify(SEED_PURCHASES));
      this.purchaseOrders = JSON.parse(JSON.stringify(SEED_PURCHASE_ORDERS));
      this.salesReturns = JSON.parse(JSON.stringify(SEED_SALES_RETURNS));
      this.purchaseReturns = JSON.parse(JSON.stringify(SEED_PURCHASE_RETURNS));
    } else {
      this.suppliers = await window.storageService.getCollection("suppliers", SEED_SUPPLIERS);
      this.vouchers = await window.storageService.getCollection("vouchers", SEED_VOUCHERS);
      this.myMenu = await window.storageService.getCollection("my_menu", DEFAULT_MY_MENU);
      this.purchases = await window.storageService.getCollection("purchases", SEED_PURCHASES);
      this.purchaseOrders = await window.storageService.getCollection("purchase_orders", SEED_PURCHASE_ORDERS);
      this.salesReturns = await window.storageService.getCollection("sales_returns", SEED_SALES_RETURNS);
      this.purchaseReturns = await window.storageService.getCollection("purchase_returns", SEED_PURCHASE_RETURNS);
    }

    if (!this.myMenu || this.myMenu.length === 0) {
      this.myMenu = JSON.parse(JSON.stringify(DEFAULT_MY_MENU));
    }

    await window.storageService.saveCollection("suppliers", this.suppliers);
    await window.storageService.saveCollection("vouchers", this.vouchers);
    await window.storageService.saveCollection("my_menu", this.myMenu);
    await window.storageService.saveCollection("purchases", this.purchases);
    await window.storageService.saveCollection("purchase_orders", this.purchaseOrders);
    await window.storageService.saveCollection("sales_returns", this.salesReturns);
    await window.storageService.saveCollection("purchase_returns", this.purchaseReturns);
  };

  proto.getDayBalance = function() {
    const active = this.orders.filter(o => o.status !== "CANCELLED");
    const salesCash = active.reduce((sum, o) => sum + (parseFloat(o.cashAmount) || 0), 0);
    const receiptCash = (this.vouchers || []).filter(v => v.type === "RECEIPT").reduce((s, v) => s + (parseFloat(v.credit) || 0), 0);
    const paymentCash = (this.vouchers || []).filter(v => v.type === "PAYMENT").reduce((s, v) => s + (parseFloat(v.debit) || 0), 0);
    return Math.round((salesCash + receiptCash - paymentCash) * 100) / 100;
  };

  proto.getDashboardSummary = function(dateStr = null) {
    const targetDate = dateStr || new Date().toISOString().split("T")[0];
    const activeOrders = this.orders.filter(o => o.status !== "CANCELLED");
    let todaySales = activeOrders.filter(o => (o.invoiceDate || (o.createdAt || "").split("T")[0]) === targetDate);
    // Fallback so demo shows real figures clearly when seed orders are from 2026-10-24
    const showingLatest = todaySales.length === 0 && activeOrders.length > 0;
    if (showingLatest) {
      const latestDate = activeOrders.map(o => o.invoiceDate || (o.createdAt || "").split("T")[0]).sort().reverse()[0];
      todaySales = activeOrders.filter(o => (o.invoiceDate || (o.createdAt || "").split("T")[0]) === latestDate);
    }

    const cashOrders = todaySales.filter(o => (o.paymentMode || "Cash") !== "Credit");
    const creditOrders = todaySales.filter(o => (o.paymentMode || "Cash") === "Credit");
    const pendingSalesOrders = activeOrders.filter(o => o.status === "PENDING");

    const purchases = this.purchases || [];
    const purchaseOrders = this.purchaseOrders || [];
    const salesReturns = this.salesReturns || [];
    const purchaseReturns = this.purchaseReturns || [];

    return {
      referenceDate: showingLatest ? (todaySales[0]?.invoiceDate || targetDate) : targetDate,
      showingLatest,
      todaySalesCashCount: cashOrders.length,
      todaySalesCashAmt: cashOrders.reduce((s, o) => s + (parseFloat(o.cashAmount) || parseFloat(o.bankAmount) || parseFloat(o.totalAmount) || 0), 0),
      todaySalesCreditCount: creditOrders.length,
      todaySalesCreditAmt: creditOrders.reduce((s, o) => s + (parseFloat(o.creditAmount) || parseFloat(o.balanceAmount) || 0), 0),
      todayPurchaseCount: purchases.length,
      todayPurchaseAmt: purchases.reduce((s, p) => s + (parseFloat(p.totalAmount) || 0), 0),
      salesOrderCount: pendingSalesOrders.length,
      salesOrderAmt: pendingSalesOrders.reduce((s, o) => s + (parseFloat(o.totalAmount) || 0), 0),
      purchaseOrderCount: purchaseOrders.length,
      salesReturnCount: salesReturns.length,
      purchaseReturnCount: purchaseReturns.length,
      activeMenus: (this.myMenu || []).filter(m => m.dashboardActive)
    };
  };

  proto.getStockReport = function(filters = {}) {
    const { godown = "ALL", hsn = "", category = "ALL", brand = "ALL", tax = "ALL", item = "", materialType = "ALL", closingStk = "ALL", search = "" } = filters;
    const rows = this.products.filter(p => {
      if (godown && godown !== "ALL" && (p.godown || "Main Location") !== godown) return false;
      if (hsn && !(p.hsn || "").toLowerCase().includes(hsn.toLowerCase())) return false;
      if (category && category !== "ALL" && (p.category || "") !== category) return false;
      if (brand && brand !== "ALL" && (p.brand || "") !== brand) return false;
      if (tax && tax !== "ALL" && String(p.gstRate || 0) !== String(tax)) return false;
      if (item && !(p.name || "").toLowerCase().includes(item.toLowerCase())) return false;
      if (materialType && materialType !== "ALL" && (p.materialType || "Finished Goods") !== materialType) return false;
      const stk = parseFloat(p.currentStock) || 0;
      if (closingStk === "POSITIVE" && stk <= 0) return false;
      if (closingStk === "NEGATIVE" && stk >= 0) return false;
      if (closingStk === "ZERO" && stk !== 0) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${p.name || ""} ${p.barcode || ""} ${p.sku || ""} ${p.hsn || ""} ${p.brand || ""} ${p.godown || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).map((p, idx) => {
      const openingStock = parseFloat(p.openingStock !== undefined ? p.openingStock : p.currentStock) || 0;
      const openingRate = parseFloat(p.openingStockRate !== undefined ? p.openingStockRate : p.costPrice) || 0;
      const openingValue = Math.round(openingStock * openingRate * 100) / 100;
      const closingStock = parseFloat(p.currentStock) || 0;
      const closingRate = parseFloat(p.closingStockRate !== undefined ? p.closingStockRate : p.costPrice) || 0;
      const closingValue = Math.round(closingStock * closingRate * 100) / 100;
      const taxPct = parseFloat(p.gstRate) || 0;
      const closingValueTaxInc = Math.round(closingValue * (1 + taxPct / 100) * 100) / 100;
      return {
        sno: idx + 1,
        id: p.id,
        name: p.name,
        barcode: p.barcode || p.sku || "-",
        hsn: p.hsn || "-",
        brand: p.brand || "-",
        category: p.category || "-",
        materialType: p.materialType || "Finished Goods",
        taxPct,
        godown: p.godown || "Main Location",
        openingStock,
        openingStockRate: openingRate,
        openingStockValue: openingValue,
        closingStock,
        closingStockRate: closingRate,
        closingStockValue: closingValue,
        closingStockValueTaxInc: closingValueTaxInc,
        unit: p.unit || "Pcs",
        price: p.price || 0
      };
    });

    const totals = rows.reduce((acc, r) => {
      acc.openingStock += r.openingStock;
      acc.openingStockValue += r.openingStockValue;
      acc.closingStock += r.closingStock;
      acc.closingStockValue += r.closingStockValue;
      acc.closingStockValueTaxInc += r.closingStockValueTaxInc;
      return acc;
    }, { openingStock: 0, openingStockValue: 0, closingStock: 0, closingStockValue: 0, closingStockValueTaxInc: 0 });

    return { rows, totals };
  };

  proto.getSalesRegister = function(filters = {}) {
    const { startDate = "", endDate = "", vehicle = "ALL", area = "ALL", billType = "ALL", search = "" } = filters;
    return this.orders.filter(o => {
      if (o.status === "CANCELLED") return false;
      const dStr = o.invoiceDate || (o.createdAt || "").split("T")[0];
      if (startDate && dStr < startDate) return false;
      if (endDate && dStr > endDate) return false;
      if (vehicle && vehicle !== "ALL" && (o.vehicle || "") !== vehicle) return false;
      if (area && area !== "ALL" && !(o.area || o.routeName || "").toLowerCase().includes(area.toLowerCase())) return false;
      if (billType && billType !== "ALL" && (o.billType || "") !== billType) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${o.invoiceNumber || ""} ${o.refNo || ""} ${o.shopName || ""} ${o.vehicle || ""} ${o.billType || ""} ${o.gstType || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  proto.getAreaWiseItemReport = function(filters = {}) {
    const { startDate = "", endDate = "", area = "ALL", userId = "ALL", vehicle = "ALL", branch = "ALL", billType = "ALL", item = "", search = "" } = filters;
    const map = {};
    this.orders.filter(o => o.status !== "CANCELLED").forEach(o => {
      const dStr = o.invoiceDate || (o.createdAt || "").split("T")[0];
      if (startDate && dStr < startDate) return;
      if (endDate && dStr > endDate) return;
      if (area && area !== "ALL" && !(o.area || o.routeName || "").toLowerCase().includes(area.toLowerCase())) return;
      if (userId && userId !== "ALL" && o.agentId !== userId) return;
      if (vehicle && vehicle !== "ALL" && (o.vehicle || "") !== vehicle) return;
      if (branch && branch !== "ALL" && (o.branch || "Trivandrum") !== branch) return;
      if (billType && billType !== "ALL" && (o.billType || "") !== billType) return;

      (o.items || []).forEach(it => {
        if (item && !(it.productName || "").toLowerCase().includes(item.toLowerCase())) return;
        if (search && !(it.productName || "").toLowerCase().includes(search.toLowerCase())) return;
        const key = `${it.productId || it.productName}_${it.unit || "Pcs"}`;
        if (!map[key]) {
          map[key] = {
            productId: it.productId,
            item: it.productName,
            quantity: 0,
            freeQuantity: 0,
            totalQuantity: 0,
            unit: it.unit || "Pcs"
          };
        }
        const q = parseFloat(it.quantity) || 0;
        const fq = parseFloat(it.freeQty) || 0;
        map[key].quantity += q;
        map[key].freeQuantity += fq;
        map[key].totalQuantity += q + fq;
      });
    });

    const rows = Object.values(map).sort((a, b) => b.totalQuantity - a.totalQuantity);
    const totals = rows.reduce((acc, r) => {
      acc.quantity += r.quantity;
      acc.freeQuantity += r.freeQuantity;
      acc.totalQuantity += r.totalQuantity;
      return acc;
    }, { quantity: 0, freeQuantity: 0, totalQuantity: 0 });
    return { rows, totals };
  };

  proto.getRouteCustomerBillDetails = function(filters = {}) {
    const { startDate = "", endDate = "", area = "ALL", routeId = "ALL", userId = "ALL", vehicle = "ALL", branch = "ALL", billType = "ALL", search = "" } = filters;
    const rows = this.orders.filter(o => {
      if (o.status === "CANCELLED") return false;
      const dStr = o.invoiceDate || (o.createdAt || "").split("T")[0];
      if (startDate && dStr < startDate) return false;
      if (endDate && dStr > endDate) return false;
      if (area && area !== "ALL" && !(o.area || o.routeName || "").toLowerCase().includes(area.toLowerCase())) return false;
      if (routeId && routeId !== "ALL" && o.routeId !== routeId) return false;
      if (userId && userId !== "ALL" && o.agentId !== userId) return false;
      if (vehicle && vehicle !== "ALL" && (o.vehicle || "") !== vehicle) return false;
      if (branch && branch !== "ALL" && (o.branch || "Trivandrum") !== branch) return false;
      if (billType && billType !== "ALL" && (o.billType || "") !== billType) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${o.shopName || ""} ${o.invoiceNumber || ""} ${o.shopAddress || ""} ${o.area || ""} ${o.routeName || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).map(o => {
      const amount = parseFloat(o.totalAmount) || 0;
      const collected = parseFloat(o.collectedAmount) || 0;
      const balance = Math.max(0, Math.round((amount - collected) * 100) / 100);
      return {
        id: o.id,
        customer: o.shopName,
        date: o.invoiceDate || (o.createdAt || "").split("T")[0],
        billNo: o.invoiceNumber,
        address: o.shopAddress || "-",
        area: o.area || "-",
        route: o.routeName || "-",
        amount,
        balance,
        collectedAmount: collected,
        signature: o.signature || ""
      };
    });

    const totals = rows.reduce((acc, r) => {
      acc.amount += r.amount;
      acc.balance += r.balance;
      acc.collectedAmount += r.collectedAmount;
      return acc;
    }, { amount: 0, balance: 0, collectedAmount: 0 });
    return { rows, totals };
  };

  proto.getVouchers = function(type = "PAYMENT", filters = {}) {
    const { billType = "ALL", search = "" } = filters;
    return (this.vouchers || []).filter(v => {
      if (v.type !== type) return false;
      if (billType && billType !== "ALL" && (v.billType || "") !== billType) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${v.voucherNo || ""} ${v.ledger || ""} ${v.narration || ""} ${v.date || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  proto.createVoucher = async function({ type, date, billType, ledger, narration, amount, paymentMode, bankName }) {
    const amt = parseFloat(amount) || 0;
    const isPayment = type === "PAYMENT";
    const prefix = isPayment ? "PV" : "RV";
    const count = (this.vouchers || []).filter(v => v.type === type).length + 1;
    const newV = {
      id: `vch_${type.toLowerCase()}_${Date.now()}`,
      type,
      voucherNo: `${prefix}-${new Date().getFullYear()}-${String(count).padStart(3, "0")}`,
      date: date || new Date().toISOString().split("T")[0],
      createdAt: new Date().toISOString(),
      billType: billType || "TVM B2B",
      ledger: ledger || "General Account",
      narration: narration || "",
      credit: isPayment ? 0 : amt,
      debit: isPayment ? amt : 0,
      paymentMode: paymentMode || "Cash",
      bankName: bankName || ""
    };
    this.vouchers.unshift(newV);
    await window.storageService.saveCollection("vouchers", this.vouchers);
    this.notify();
    return newV;
  };

  proto.deleteVoucher = async function(voucherId) {
    this.vouchers = (this.vouchers || []).filter(v => v.id !== voucherId);
    await window.storageService.saveCollection("vouchers", this.vouchers);
    this.notify();
  };

  proto.toggleMenuSetting = async function(menuId) {
    const item = (this.myMenu || []).find(m => m.id === menuId);
    if (!item) return;
    item.dashboardActive = !item.dashboardActive;
    await window.storageService.saveCollection("my_menu", this.myMenu);
    this.notify();
    return item;
  };

  proto.updateOrderCollection = async function(orderId, collectedAmount, signature = "") {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) throw new Error("Invoice not found.");
    const prevCollected = parseFloat(order.collectedAmount) || 0;
    const newCollected = parseFloat(collectedAmount) || 0;
    order.collectedAmount = newCollected;
    order.balanceAmount = Math.max(0, Math.round(((parseFloat(order.totalAmount) || 0) - newCollected) * 100) / 100);
    if (signature) order.signature = signature;
    order.updatedAt = new Date().toISOString();
    await window.storageService.setItem("orders", order);

    // Auto-record receipt voucher when additional payment collected
    const diff = newCollected - prevCollected;
    if (diff > 0) {
      await this.createVoucher({
        type: "RECEIPT",
        date: new Date().toISOString().split("T")[0],
        billType: order.billType || "TVM B2C",
        ledger: order.shopName,
        narration: `Collection against ${order.invoiceNumber}`,
        amount: diff,
        paymentMode: "Cash"
      });
    } else {
      this.notify();
    }
    return order;
  };

  proto.createErpTransaction = async function(kind, { partyName, date, totalAmount, notes, status }) {
    const doc = {
      id: `${kind.toLowerCase()}_${Date.now()}`,
      docNo: `${kind === "PURCHASE" ? "PUR" : kind === "PURCHASE_ORDER" ? "PO" : kind === "SALES_RETURN" ? "SR" : "PR"}-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`,
      type: kind,
      date: date || new Date().toISOString().split("T")[0],
      supplierName: partyName || "General Party",
      totalAmount: parseFloat(totalAmount) || 0,
      notes: notes || "",
      status: status || "COMPLETED"
    };
    if (kind === "PURCHASE") {
      this.purchases.unshift(doc);
      await window.storageService.saveCollection("purchases", this.purchases);
    } else if (kind === "PURCHASE_ORDER") {
      this.purchaseOrders.unshift(doc);
      await window.storageService.saveCollection("purchase_orders", this.purchaseOrders);
    } else if (kind === "SALES_RETURN") {
      this.salesReturns.unshift(doc);
      await window.storageService.saveCollection("sales_returns", this.salesReturns);
    } else if (kind === "PURCHASE_RETURN") {
      this.purchaseReturns.unshift(doc);
      await window.storageService.saveCollection("purchase_returns", this.purchaseReturns);
    }
    this.notify();
    return doc;
  };

  proto.addSupplier = async function({ name, phone, gstNumber, address }) {
    const sup = {
      id: `sup_${Date.now()}`,
      name: name.trim(),
      phone: phone || "",
      gstNumber: gstNumber || "",
      address: address || "",
      balance: 0
    };
    this.suppliers.unshift(sup);
    await window.storageService.saveCollection("suppliers", this.suppliers);
    this.notify();
    return sup;
  };
})();

/**
 * PDF & Thermal Printing Utility Engine
 * Powered by jsPDF & jsPDF-AutoTable with Native Print Fallbacks
 */

(function() {
  // Helper to format currency with clean ASCII "Rs." (jsPDF built-in Helvetica lacks the ₹ glyph, which breaks alignment!)
  function fmtCurr(val) {
    const num = parseFloat(val) || 0;
    return "Rs. " + num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Bulletproof isolated-iframe HTML printer (NEVER prints blank regardless of SPA CSS/Tailwind/ServiceWorker)
  window.printHTMLDocument = function(title, bodyHtml, pageCss = "") {
    try {
      const old = document.getElementById("__isolatedPrintFrame");
      if (old && old.parentNode) old.parentNode.removeChild(old);

      const iframe = document.createElement("iframe");
      iframe.id = "__isolatedPrintFrame";
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      iframe.setAttribute("aria-hidden", "true");
      document.body.appendChild(iframe);

      const doc = iframe.contentDocument || iframe.contentWindow.document;
      doc.open();
      doc.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${title || "Invoice Print"}</title>
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: #fff; color: #000; font-family: Arial, Helvetica, sans-serif; }
    table { border-collapse: collapse; }
    ${pageCss}
  </style>
</head>
<body>${bodyHtml}</body>
</html>`);
      doc.close();

      setTimeout(() => {
        try {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
        } catch (err) {
          console.error("Iframe print failed, opening window:", err);
          const win = window.open("", "_blank", "width=900,height=700");
          if (win) {
            win.document.write(doc.documentElement.outerHTML);
            win.document.close();
            setTimeout(() => { win.focus(); win.print(); }, 200);
          }
        }
      }, 120);
    } catch (e) {
      console.error("Print error:", e);
      window.print();
    }
  };

  // Helper to compute invoice GST breakdown with PER-PRODUCT GST-inclusive prices!
  window.computeInvoiceTaxView = function(order, gstOpts = null) {
    const rawItems = order.items || [];
    const useGst = gstOpts && gstOpts.withGst !== undefined ? Boolean(gstOpts.withGst) : Boolean(order.isGst);
    const gstRate = useGst
      ? (gstOpts && gstOpts.gstRate !== undefined && gstOpts.gstRate !== "" ? parseFloat(gstOpts.gstRate) : (parseFloat(order.gstRate) || 18))
      : 0;
    const gstNumber = useGst
      ? ((gstOpts && gstOpts.gstNumber !== undefined && String(gstOpts.gstNumber).trim()) ? String(gstOpts.gstNumber).trim() : (order.gstNumber || "32AABCS1429B1Z5"))
      : "";

    let taxable = 0;
    let gstAmount = 0;
    let totalDisc = 0;

    const lineItems = rawItems.map(it => {
      const qty = parseFloat(it.quantity) || 0;
      const freeQty = parseFloat(it.freeQty) || 0;
      const origPrice = parseFloat(it.originalPrice || it.unitPrice) || 0;
      const unitRate = parseFloat(it.unitPrice) || 0;
      const disAmt = parseFloat(it.disAmt) || 0;
      const overrideDisc = origPrice > unitRate ? (origPrice - unitRate) * qty : 0;
      const lineDisc = disAmt + overrideDisc;

      const lineTaxable = Math.round(Math.max(0, unitRate * qty - disAmt) * 100) / 100;
      const itemGstRate = useGst ? gstRate : 0;
      const lineGstAmt = useGst ? Math.round(lineTaxable * (itemGstRate / 100) * 100) / 100 : 0;
      const lineTotalInclGst = Math.round((lineTaxable + lineGstAmt) * 100) / 100;

      const netUnitExclGst = qty > 0 ? Math.round((lineTaxable / qty) * 100) / 100 : unitRate;
      const gstPerUnit = qty > 0 ? Math.round((lineGstAmt / qty) * 100) / 100 : 0;
      const unitInclGst = qty > 0 ? Math.round((lineTotalInclGst / qty) * 100) / 100 : Math.round((unitRate * (1 + itemGstRate / 100)) * 100) / 100;

      taxable += lineTaxable;
      gstAmount += lineGstAmt;
      totalDisc += lineDisc;

      return {
        ...it,
        quantity: qty,
        freeQty,
        unitRate,
        netUnitExclGst,
        disAmt: Math.round(disAmt * 100) / 100,
        lineDisc: Math.round(lineDisc * 100) / 100,
        gstRate: itemGstRate,
        gstPerUnit,
        unitInclGst,
        lineTaxable,
        lineGstAmt,
        lineTotalInclGst
      };
    });

    taxable = Math.round(taxable * 100) / 100;
    gstAmount = Math.round(gstAmount * 100) / 100;
    totalDisc = Math.round(Math.max(totalDisc, parseFloat(order.discountAmount) || 0) * 100) / 100;
    const cgst = Math.round((gstAmount / 2) * 100) / 100;
    const sgst = Math.round((gstAmount - cgst) * 100) / 100;
    const grandTotal = Math.round((taxable + gstAmount) * 100) / 100;

    return { useGst, gstRate, gstNumber, taxable, gstAmount, cgst, sgst, totalDisc, grandTotal, lineItems };
  };

  // Check if jsPDF is available
  function hasJsPDF() {
    return window.jspdf && window.jspdf.jsPDF;
  }

  // 1. Download Single A4 Invoice PDF (supports optional gstOpts: { withGst, gstRate, gstNumber })
  window.downloadInvoicePDF = function(order, gstOpts = null) {
    if (!order) {
      window.showToast("No order selected for PDF download");
      return;
    }

    if (!hasJsPDF()) {
      if (window.printA4Invoice) {
        window.printA4Invoice(order.id);
      } else {
        window.print();
      }
      return;
    }

    try {
      const tax = window.computeInvoiceTaxView(order, gstOpts);
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });

      // Header Banner (Full width 210mm)
      doc.setFillColor(30, 64, 175);
      doc.rect(0, 0, 210, 28, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(15);
      doc.setFont('helvetica', 'bold');
      doc.text("SPANISH TRADING", 14, 12);

      doc.setFontSize(8.5);
      doc.setFont('helvetica', 'normal');
      doc.text(`Branch: ${order.branch || 'Trivandrum'}  |  ${order.billType || 'TVM B2C'} (${tax.useGst ? 'B2B / GST' : 'B2C'})`, 14, 18);
      doc.text(`Vehicle: ${order.vehicle || '-'}  |  Payment: ${order.paymentMode || 'Cash'}${order.refNo ? '  |  Ref: ' + order.refNo : ''}`, 14, 23);

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(tax.useGst ? "TAX INVOICE" : "COMMERCIAL INVOICE", 196, 14, { align: 'right' });
      doc.setFontSize(8.5);
      doc.setFont('helvetica', 'normal');
      doc.text(tax.useGst ? `GSTIN: ${tax.gstNumber}` : "NON-GST SUPPLY BILL", 196, 21, { align: 'right' });

      // Store & Invoice Meta
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(9.5);
      doc.setFont('helvetica', 'bold');
      doc.text("Billed To (Retailer / Outlet):", 14, 37);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.text(`Store: ${order.shopName || 'Retail Outlet'}`, 14, 43);
      doc.text(`Address: ${order.shopAddress || 'Local Market'}`, 14, 48);
      doc.text(`Phone: ${order.shopPhone || 'N/A'}`, 14, 53);
      doc.text(`Route: ${order.routeName || 'Assigned Route'}`, 14, 58);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text("Invoice Details:", 128, 37);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.text(`Invoice No: ${order.invoiceNumber || order.id}`, 128, 43);
      doc.text(`Date: ${new Date(order.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}`, 128, 48);
      doc.text(`Sales Rep: ${order.agentName || 'Field Agent'}`, 128, 53);
      doc.text(`Status: ${order.status || 'CONFIRMED'}`, 128, 58);
      if (tax.useGst) {
        doc.setFont('helvetica', 'bold');
        doc.text(`GSTIN: ${tax.gstNumber}`, 128, 63);
        doc.setFont('helvetica', 'normal');
      }

      // Items Table (Total width = 182mm => aligns 14mm..196mm exactly!)
      const tableHead = tax.useGst
        ? [['#', 'Item Description', 'Qty', 'Rate', 'Rate+GST', 'GST Amt', 'Total (Incl.)']]
        : [['#', 'Item Description', 'Qty', 'Unit Rate', 'Discount', 'Amount']];

      const tableRows = tax.lineItems.map((it, idx) => {
        const freeLabel = it.freeQty > 0 ? ` (+${it.freeQty}F)` : "";
        const name = (it.productName || 'Item') + freeLabel + (it.isShortage ? " [SHORTAGE]" : "");
        if (tax.useGst) {
          return [
            idx + 1,
            name,
            `${it.quantity} ${it.unit || ''}`.trim(),
            fmtCurr(it.unitRate),
            fmtCurr(it.unitInclGst),
            fmtCurr(it.lineGstAmt),
            fmtCurr(it.lineTotalInclGst)
          ];
        }
        return [
          idx + 1,
          name,
          `${it.quantity} ${it.unit || ''}`.trim(),
          fmtCurr(it.unitRate),
          it.lineDisc > 0 ? fmtCurr(it.lineDisc) : "-",
          fmtCurr(it.lineTaxable)
        ];
      });

      const colStyles = tax.useGst
        ? {
            0: { cellWidth: 8, halign: 'center' },
            1: { cellWidth: 60, halign: 'left' },
            2: { cellWidth: 18, halign: 'center' },
            3: { cellWidth: 22, halign: 'right' },
            4: { cellWidth: 24, halign: 'right' },
            5: { cellWidth: 22, halign: 'right' },
            6: { cellWidth: 28, halign: 'right' }
          }
        : {
            0: { cellWidth: 10, halign: 'center' },
            1: { cellWidth: 78, halign: 'left' },
            2: { cellWidth: 20, halign: 'center' },
            3: { cellWidth: 24, halign: 'right' },
            4: { cellWidth: 24, halign: 'right' },
            5: { cellWidth: 26, halign: 'right' }
          };

      doc.autoTable({
        startY: 69,
        margin: { left: 14, right: 14 },
        head: tableHead,
        body: tableRows,
        theme: 'grid',
        headStyles: {
          fillColor: [30, 64, 175],
          textColor: 255,
          fontStyle: 'bold',
          fontSize: tax.useGst ? 7.8 : 8.5,
          halign: 'left'
        },
        styles: {
          font: 'helvetica',
          fontSize: tax.useGst ? 7.6 : 8.2,
          cellPadding: 2.5,
          textColor: [30, 41, 59]
        },
        columnStyles: colStyles
      });

      const finalY = doc.lastAutoTable.finalY + 6;

      // Properly Aligned Summary Table (116mm..196mm, exact right edge match with items table!)
      const summaryRows = [
        ['Taxable Subtotal', fmtCurr(tax.taxable)]
      ];
      if (tax.totalDisc > 0) {
        summaryRows.push(['Total Discount', '-' + fmtCurr(tax.totalDisc)]);
      }
      if (tax.useGst) {
        summaryRows.push([`CGST (${(tax.gstRate / 2).toFixed(1)}%)`, fmtCurr(tax.cgst)]);
        summaryRows.push([`SGST (${(tax.gstRate / 2).toFixed(1)}%)`, fmtCurr(tax.sgst)]);
        summaryRows.push([`Total GST (${tax.gstRate}%)`, fmtCurr(tax.gstAmount)]);
      }
      summaryRows.push(['Grand Total', fmtCurr(tax.grandTotal)]);

      doc.autoTable({
        startY: finalY,
        margin: { left: 114, right: 14 },
        tableWidth: 82,
        body: summaryRows,
        theme: 'plain',
        styles: {
          font: 'helvetica',
          fontSize: 8.8,
          cellPadding: { top: 2.2, bottom: 2.2, left: 3, right: 3 },
          textColor: [51, 65, 85]
        },
        columnStyles: {
          0: { cellWidth: 46, halign: 'left', fontStyle: 'normal' },
          1: { cellWidth: 36, halign: 'right', fontStyle: 'bold' }
        },
        didParseCell: function(data) {
          if (data.row.index === summaryRows.length - 1) {
            data.cell.styles.fillColor = [239, 246, 255];
            data.cell.styles.textColor = [30, 58, 138];
            data.cell.styles.fontStyle = 'bold';
            data.cell.styles.fontSize = 10.5;
            data.cell.styles.lineWidth = 0.3;
            data.cell.styles.lineColor = [147, 197, 253];
          }
        }
      });

      const footerY = Math.max(doc.lastAutoTable.finalY + 12, finalY + 34);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text("Terms & Conditions: Goods once delivered in good condition cannot be returned.", 14, footerY);
      doc.text("Thank you for your business!", 14, footerY + 5);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 41, 59);
      doc.line(134, footerY + 10, 196, footerY + 10);
      doc.text("Authorized Signatory", 165, footerY + 15, { align: 'center' });

      const suffix = tax.useGst ? "_GST" : "";
      doc.save(`Invoice_${(order.invoiceNumber || order.id).replace(/\//g, '-')}${suffix}.pdf`);
      window.showToast(tax.useGst ? "GST Tax Invoice PDF downloaded!" : "Invoice PDF downloaded!");
    } catch (err) {
      console.error("PDF generation failed:", err);
      if (window.printA4Invoice) {
        window.printA4Invoice(order.id);
      } else {
        window.print();
      }
    }
  };

  // 2. Download Van / Vehicle Loading Sheet PDF (ലോഡിംഗ് ലിസ്റ്റ്)
  window.downloadVanLoadingSheetPDF = function(loadingData) {
    if (!loadingData || !loadingData.items || loadingData.items.length === 0) {
      window.showToast("No orders available for vehicle loading sheet on this date.");
      return;
    }

    if (!hasJsPDF()) {
      window.print();
      return;
    }

    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });

      // Header Banner
      doc.setFillColor(15, 23, 42); // Slate 900
      doc.rect(0, 0, 210, 28, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(15);
      doc.setFont('helvetica', 'bold');
      doc.text("VAN DISPATCH & VEHICLE LOADING MANIFEST", 14, 12);

      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text(`Territory Route: ${loadingData.routeName || 'Assigned Route'}`, 14, 18);
      doc.text(`Dispatch Date: ${loadingData.dateStr || new Date().toISOString().split('T')[0]}`, 14, 23);

      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text("LOADING SHEET", 196, 14, { align: 'right' });
      doc.setFontSize(8.5);
      doc.text(`${loadingData.totalOrders || 0} Outlets Scheduled`, 196, 21, { align: 'right' });

      // KPI Summary Row
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text(`Total Product Lines: ${loadingData.items.length}`, 14, 36);
      doc.text(`Total Physical Units: ${loadingData.totalUnits || 0}`, 75, 36);
      doc.text(`Total Invoiced Van Stock Value: ${fmtCurr(loadingData.totalAmount || 0)}`, 130, 36);

      // Loading Table
      const tableRows = loadingData.items.map((it, idx) => [
        idx + 1,
        it.sku || `#SKU-${idx + 1}`,
        it.name,
        it.category || 'General',
        it.unit || 'Pcs',
        it.totalQty,
        it.ordersCount + " stores",
        "[   ] OK"
      ]);

      doc.autoTable({
        startY: 42,
        head: [['#', 'SKU Code', 'Product Description', 'Category', 'Packing', 'Total Qty to Load', 'Outlets', 'Loaded Check']],
        body: tableRows,
        theme: 'grid',
        headStyles: {
          fillColor: [15, 23, 42],
          textColor: 255,
          fontStyle: 'bold',
          fontSize: 8.5
        },
        styles: {
          fontSize: 8,
          cellPadding: 2.5
        },
        columnStyles: {
          0: { cellWidth: 8, halign: 'center' },
          1: { cellWidth: 24, font: 'courier' },
          2: { cellWidth: 62, fontStyle: 'bold' },
          3: { cellWidth: 26 },
          4: { cellWidth: 20 },
          5: { cellWidth: 22, halign: 'center', fontStyle: 'bold' },
          6: { cellWidth: 16, halign: 'center' },
          7: { cellWidth: 18, halign: 'center' }
        }
      });

      const finalY = doc.lastAutoTable.finalY + 12;

      // Signatures Box
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(14, finalY, 182, 32, 2, 2, 'D');

      doc.setFontSize(8.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(51, 65, 85);

      doc.text("Warehouse Supervisor:", 20, finalY + 8);
      doc.line(20, finalY + 22, 65, finalY + 22);
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'normal');
      doc.text("Signature & Time", 20, finalY + 26);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text("Delivery Van Driver / Sales Rep:", 80, finalY + 8);
      doc.line(80, finalY + 22, 130, finalY + 22);
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'normal');
      doc.text("Acknowledged Goods Received", 80, finalY + 26);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text("Security Gate Outpass:", 145, finalY + 8);
      doc.line(145, finalY + 22, 190, finalY + 22);
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'normal');
      doc.text("Verified Vehicle Exit", 145, finalY + 26);

      const safeName = (loadingData.routeName || 'Route').replace(/[^a-zA-Z0-9]/g, '_');
      doc.save(`Van_Loading_Sheet_${safeName}_${loadingData.dateStr}.pdf`);
      window.showToast("Van Loading Sheet PDF downloaded!");
    } catch (err) {
      console.error("Loading sheet PDF generation failed:", err);
      window.print();
    }
  };

  // 3. Download Route Total Sales & Store Statement PDF
  window.downloadRouteReportPDF = function(reportData) {
    if (!reportData) return;
    if (!hasJsPDF()) {
      window.print();
      return;
    }

    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

      doc.setFillColor(88, 28, 135); // Purple 900
      doc.rect(0, 0, 210, 26, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(15);
      doc.setFont('helvetica', 'bold');
      doc.text("ROUTE SALES & PERFORMANCE CONSOLIDATION", 14, 12);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text(`Route: ${reportData.routeName || 'Route'} • Date: ${reportData.dateStr || 'All Dates'}`, 14, 18);

      doc.setTextColor(30, 41, 59);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text(`Total Route Bookings: ${fmtCurr(reportData.totalAmount || 0)}`, 14, 34);
      doc.text(`Active Retailers: ${reportData.activeCount || 0}`, 90, 34);
      doc.text(`Skipped / Missing Retailers: ${reportData.missingCount || 0}`, 145, 34);

      const rows = (reportData.shops || []).map((s, idx) => [
        idx + 1,
        s.name,
        s.ownerName || 'N/A',
        s.phone || 'N/A',
        s.hasOrder ? 'ACTIVE (ORDER BOOKED)' : 'NO ORDER (SKIPPED)',
        fmtCurr(s.daySales || 0)
      ]);

      doc.autoTable({
        startY: 40,
        head: [['#', 'Store Name', 'Owner / Manager', 'Contact', 'Status on Date', 'Day Amount']],
        body: rows,
        headStyles: { fillColor: [88, 28, 135] },
        styles: { fontSize: 8.5 },
        columnStyles: {
          4: { fontStyle: 'bold' },
          5: { halign: 'right', fontStyle: 'bold' }
        }
      });

      doc.save(`Route_Report_${(reportData.routeName || 'Route').replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);
      window.showToast("Route Report PDF downloaded!");
    } catch (e) {
      console.error(e);
      window.print();
    }
  };

  // 4. Download Staff Monthly Performance & Attendance Statement PDF
  window.downloadStaffStatementPDF = function(staffData) {
    if (!staffData) return;
    if (!hasJsPDF()) {
      window.print();
      return;
    }

    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

      doc.setFillColor(30, 58, 138); // Blue 900
      doc.rect(0, 0, 210, 26, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(15);
      doc.setFont('helvetica', 'bold');
      doc.text("EMPLOYEE SALES & ATTENDANCE STATEMENT", 14, 12);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text(`Staff Name: ${staffData.fullName} (${staffData.role}) • Month: ${staffData.monthName || 'Current Month'}`, 14, 18);

      doc.setTextColor(30, 41, 59);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text(`Total Collections: ${fmtCurr(staffData.totalSales || 0)}`, 14, 34);
      doc.text(`Orders Booked: ${staffData.ordersCount || 0}`, 80, 34);
      doc.text(`Total Discounts Given: ${fmtCurr(staffData.totalDiscounts || 0)}`, 135, 34);

      const rows = (staffData.dailyLog || []).map((d, idx) => [
        idx + 1,
        d.date,
        d.ordersCount + " orders",
        d.outletsVisited + " shops",
        fmtCurr(d.discountsGiven || 0),
        fmtCurr(d.salesAmount || 0)
      ]);

      doc.autoTable({
        startY: 40,
        head: [['#', 'Date (Attendance Day)', 'Invoices Booked', 'Shops Visited', 'Discounts Given', 'Total Collection']],
        body: rows,
        headStyles: { fillColor: [30, 58, 138] },
        styles: { fontSize: 8.5 },
        columnStyles: {
          5: { halign: 'right', fontStyle: 'bold' }
        }
      });

      doc.save(`Staff_Statement_${staffData.fullName.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);
      window.showToast("Staff Statement PDF downloaded!");
    } catch (e) {
      console.error(e);
      window.print();
    }
  };

  // 5. Download Multiple / Batch Invoices PDF
  window.downloadBatchInvoicesPDF = function(orders, batchTitle = "Batch_Invoices") {
    if (!orders || orders.length === 0) {
      window.showToast("No orders selected for batch download.");
      return;
    }

    if (!hasJsPDF()) {
      window.print();
      return;
    }

    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

      orders.forEach((order, pageIdx) => {
        if (pageIdx > 0) doc.addPage();

        // Header
        doc.setFillColor(30, 64, 175);
        doc.rect(0, 0, 210, 24, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text("ROUTE SALES CRM - TAX INVOICE", 14, 11);
        doc.setFontSize(8.5);
        doc.setFont('helvetica', 'normal');
        doc.text(`Page ${pageIdx + 1} of ${orders.length}`, 14, 18);
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(order.invoiceNumber || order.id, 196, 14, { align: 'right' });

        // Meta
        doc.setTextColor(30, 41, 59);
        doc.setFontSize(8.5);
        doc.setFont('helvetica', 'bold');
        doc.text(`Store: ${order.shopName}`, 14, 32);
        doc.setFont('helvetica', 'normal');
        doc.text(`Route: ${order.routeName || 'Assigned'} | Agent: ${order.agentName || 'Rep'}`, 14, 37);
        doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 14, 42);

        const rows = (order.items || []).map((it, idx) => [
          idx + 1,
          it.productName,
          it.quantity,
          fmtCurr(it.unitPrice),
          fmtCurr(it.subtotal || (it.unitPrice * it.quantity))
        ]);

        doc.autoTable({
          startY: 46,
          head: [['#', 'Product Description', 'Qty', 'Unit Rate', 'Amount']],
          body: rows,
          headStyles: { fillColor: [30, 64, 175], fontSize: 8 },
          styles: { fontSize: 8, cellPadding: 2 }
        });

        const fy = doc.lastAutoTable.finalY + 6;
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        doc.text(`Total Amount: ${fmtCurr(order.totalAmount)}`, 196, fy, { align: 'right' });
      });

      doc.save(`${batchTitle}.pdf`);
      window.showToast(`Batch of ${orders.length} invoices downloaded as PDF!`);
    } catch (e) {
      console.error(e);
      window.print();
    }
  };
})();

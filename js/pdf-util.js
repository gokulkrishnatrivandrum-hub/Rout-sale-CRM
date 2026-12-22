/**
 * PDF & Thermal Printing Utility Engine
 * Powered by jsPDF & jsPDF-AutoTable with Native Print Fallbacks
 */

(function() {
  // Helper to format currency
  function fmtCurr(val) {
    const num = parseFloat(val) || 0;
    return "₹" + num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Check if jsPDF is available
  function hasJsPDF() {
    return window.jspdf && window.jspdf.jsPDF;
  }

  // 1. Download Single A4 Invoice PDF
  window.downloadInvoicePDF = function(order) {
    if (!order) {
      window.showToast("No order selected for PDF download");
      return;
    }

    if (!hasJsPDF()) {
      // Fallback to A4 print
      if (window.printA4Invoice) {
        window.printA4Invoice(order.id);
      } else {
        window.print();
      }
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
      doc.setFillColor(30, 64, 175); // Blue 800
      doc.rect(0, 0, 210, 28, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text("SPANISH TRADING - TAX INVOICE", 14, 12);

      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text(`Branch: ${order.branch || 'Trivandrum'} • ${order.billType || 'TVM B2C'} (${(order.gstType || (order.isGst ? 'b2b' : 'b2c')).toUpperCase()})`, 14, 18);
      doc.text(`Vehicle: ${order.vehicle || '-'} • Payment: ${order.paymentMode || 'Cash'}${order.refNo ? ' • Ref: ' + order.refNo : ''}`, 14, 23);

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text("TAX INVOICE", 196, 15, { align: 'right' });
      doc.setFontSize(9);
      doc.text(order.isGst ? "GST REGISTERED BILL" : "COMMERCIAL SUPPLY BILL", 196, 21, { align: 'right' });

      // Invoice Details & Store Details
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text("Billed To (Retailer / Outlet):", 14, 38);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text(`Store: ${order.shopName || 'Retail Outlet'}`, 14, 44);
      doc.text(`Address: ${order.shopAddress || 'Local Market'}`, 14, 49);
      doc.text(`Phone: ${order.shopPhone || 'N/A'}`, 14, 54);
      doc.text(`Route: ${order.routeName || 'Assigned Route'}`, 14, 59);

      // Right Box: Invoice Meta
      doc.setFont('helvetica', 'bold');
      doc.text("Invoice Meta:", 130, 38);
      doc.setFont('helvetica', 'normal');
      doc.text(`Invoice No: ${order.invoiceNumber || order.id}`, 130, 44);
      doc.text(`Date & Time: ${new Date(order.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}`, 130, 49);
      doc.text(`Sales Rep: ${order.agentName || 'Field Agent'}`, 130, 54);
      doc.text(`Status: ${order.status || 'CONFIRMED'}`, 130, 59);
      if (order.isGst && order.gstNumber) {
        doc.text(`GSTIN: ${order.gstNumber}`, 130, 64);
      }

      // Items Table
      const tableRows = (order.items || []).map((it, idx) => {
        const origPrice = it.originalPrice || it.unitPrice || 0;
        const unitPrice = it.unitPrice || 0;
        const discount = (parseFloat(it.disAmt) || 0) + (origPrice > unitPrice ? (origPrice - unitPrice) * it.quantity : 0);
        const freeLabel = it.freeQty > 0 ? ` (+${it.freeQty} Free)` : "";
        return [
          idx + 1,
          it.productName + freeLabel + (it.isShortage ? " [SHORTAGE PRE-ORDER]" : ""),
          `${it.quantity} ${it.unit || ''}`.trim(),
          fmtCurr(unitPrice),
          discount > 0 ? fmtCurr(discount) : "-",
          fmtCurr(it.subtotal || (unitPrice * it.quantity))
        ];
      });

      doc.autoTable({
        startY: 70,
        head: [['#', 'Item Description (Food & Cleaning)', 'Qty', 'Unit Rate', 'Discount', 'Amount']],
        body: tableRows,
        theme: 'striped',
        headStyles: {
          fillColor: [30, 64, 175],
          textColor: 255,
          fontStyle: 'bold',
          fontSize: 9
        },
        styles: {
          fontSize: 8.5,
          cellPadding: 3
        },
        columnStyles: {
          0: { cellWidth: 10, halign: 'center' },
          1: { cellWidth: 85 },
          2: { cellWidth: 20, halign: 'center' },
          3: { cellWidth: 25, halign: 'right' },
          4: { cellWidth: 25, halign: 'right' },
          5: { cellWidth: 25, halign: 'right' }
        }
      });

      const finalY = doc.lastAutoTable.finalY + 8;

      // Summary Box
      const subtotal = order.subtotalAmount || (order.totalAmount - (order.gstAmount || 0));
      const gstAmt = order.gstAmount || 0;
      const total = order.totalAmount || 0;
      const totalDisc = order.discountAmount || 0;

      doc.setFillColor(248, 250, 252);
      doc.roundedRect(120, finalY, 76, order.isGst ? 36 : 26, 2, 2, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(120, finalY, 76, order.isGst ? 36 : 26, 2, 2, 'D');

      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text("Taxable Subtotal:", 124, finalY + 6);
      doc.text(fmtCurr(subtotal), 192, finalY + 6, { align: 'right' });

      if (totalDisc > 0) {
        doc.setTextColor(220, 38, 38);
        doc.text("Total Discount Given:", 124, finalY + 12);
        doc.text("-" + fmtCurr(totalDisc), 192, finalY + 12, { align: 'right' });
      }

      if (order.isGst) {
        doc.setTextColor(71, 85, 105);
        doc.text(`GST Tax (${order.gstRate || 18}%):`, 124, finalY + 18);
        doc.text("+" + fmtCurr(gstAmt), 192, finalY + 18, { align: 'right' });

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(15, 23, 42);
        doc.text("Grand Total:", 124, finalY + 28);
        doc.text(fmtCurr(total), 192, finalY + 28, { align: 'right' });
      } else {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(15, 23, 42);
        doc.text("Grand Total:", 124, finalY + 19);
        doc.text(fmtCurr(total), 192, finalY + 19, { align: 'right' });
      }

      // Terms & Signature
      const footerY = finalY + (order.isGst ? 45 : 35);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text("Terms & Conditions: Goods once delivered in good condition cannot be returned.", 14, footerY);
      doc.text("Thank you for your business!", 14, footerY + 5);

      doc.setFont('helvetica', 'bold');
      doc.text("Authorized Signatory / Warehouse Dispatcher", 140, footerY + 15);
      doc.line(140, footerY + 12, 196, footerY + 12);

      doc.save(`Invoice_${order.invoiceNumber || order.id}.pdf`);
      window.showToast("Invoice PDF downloaded successfully!");
    } catch (err) {
      console.error("PDF generation failed:", err);
      // Fallback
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

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateInvoicePDF = (invoiceData) => {
  try {
    const doc = new jsPDF();

    // Company Information (Mocked for now)
    const companyName = "Acme Inc.";
    const companyAddress = "123 Business Street\nTech City, TC 12345";
    const companyEmail = "billing@acme.com";

    // Add Logo or Header
    doc.setFontSize(22);
    doc.setTextColor(79, 70, 229); // Indigo-600
    doc.text("INVOICE", 14, 22);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(companyName, 14, 30);
    doc.text(companyAddress.split('\n'), 14, 35);
    doc.text(companyEmail, 14, 45);

    // Invoice Details
    const invNumber = invoiceData.invoiceNumber || invoiceData.id || "N/A";
    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    doc.text(`Invoice Number: ${invNumber}`, 140, 30);
    doc.text(`Date: ${invoiceData.date || 'N/A'}`, 140, 35);
    doc.text(`Due Date: ${invoiceData.dueDate || 'N/A'}`, 140, 40);

    // Client Details
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Bill To:", 14, 60);
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(invoiceData.client || 'Valued Client', 14, 66);
    if (invoiceData.clientAddress) {
      doc.text(invoiceData.clientAddress.split('\n'), 14, 71);
    }

    // Table Data
    const tableColumn = ["Description", "Quantity", "Rate", "Tax %", "Amount"];
    const tableRows = [];

    (invoiceData.items || []).forEach(item => {
      const q = parseFloat(item.quantity) || 0;
      const r = parseFloat(item.rate) || 0;
      const amount = (q * r).toFixed(2);
      const rowData = [
        item.name || 'Item',
        item.quantity || 0,
        `Rs.${r.toFixed(2)}`,
        `${item.tax || 0}%`,
        `Rs.${amount}`
      ];
      tableRows.push(rowData);
    });

    autoTable(doc, {
      startY: 80,
      head: [tableColumn],
      body: tableRows,
      theme: 'striped',
      headStyles: { fillColor: [79, 70, 229] }, // Indigo-600
      styles: { fontSize: 10 },
    });

    // Totals
    const finalY = (doc.lastAutoTable && doc.lastAutoTable.finalY) || 80;
    
    doc.setFontSize(10);
    const subtotal = invoiceData.subtotal || invoiceData.amount || 0;
    const totalTax = invoiceData.totalTax || 0;
    const grandTotal = invoiceData.grandTotal || subtotal + totalTax;

    doc.text(`Subtotal: Rs.${parseFloat(subtotal).toFixed(2)}`, 140, finalY + 10);
    doc.text(`Tax: Rs.${parseFloat(totalTax).toFixed(2)}`, 140, finalY + 16);
    
    doc.setFontSize(12);
    doc.setTextColor(79, 70, 229);
    doc.text(`Total: Rs.${parseFloat(grandTotal).toFixed(2)}`, 140, finalY + 24);

    // Notes & Terms
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    if (invoiceData.notes) {
      doc.text("Notes:", 14, finalY + 40);
      doc.text(invoiceData.notes, 14, finalY + 45);
    }
    
    if (invoiceData.terms) {
      doc.text("Terms & Conditions:", 14, finalY + 60);
      doc.text(invoiceData.terms, 14, finalY + 65);
    }

    // Sanitize filename
    const sanitizedNumber = String(invNumber).replace(/[^a-z0-9_-]/gi, '_');
    const fileName = `${sanitizedNumber}.pdf`;

    // Manual download trigger for better reliability
    const blob = doc.output('blob');
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.log("PDF generated and download triggered successfully.");
    
    // Return the blob and filename for potential email attachment
    return { blob, fileName };
  } catch (err) {
    console.error("CRITICAL ERROR IN PDF GENERATOR:", err);
    alert("Error creating PDF: " + err.message);
    return null;
  }
};

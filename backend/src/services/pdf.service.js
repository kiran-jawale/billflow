import PDFDocument from "pdfkit";
import db from "../db/db.js";
import { INVOICE_QUERIES } from "../constants/queries.js";

class PdfService {
  generateInvoice(res, invoiceId) {
    const invoice = db.prepare(INVOICE_QUERIES.GET_PDF_HEADER).get(invoiceId);
    const items = db.prepare(INVOICE_QUERIES.GET_PDF_ITEMS).all(invoiceId);
    const doc = new PDFDocument({ margin: 40 });

    res.setHeader("Content-Type", "application/pdf");

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=invoice-${invoiceId}.pdf`
    );

    doc.pipe(res);

    doc.fontSize(20).text("Invoice");

    doc.moveDown();

    doc.text(`Invoice ID : ${invoice.invoice_id}`);
    doc.text(`Customer : ${invoice.customer_name}`);
    doc.text(`Total : ${invoice.total_amount}`);

    doc.moveDown();

    items.forEach((item) => {
      doc.text(
        `${item.name} | Qty: ${item.qty} ${item.qty_type} | Rate: ${item.rate}`
      );
    });

    doc.end();
  }
}

export default new PdfService();

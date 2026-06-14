import db from "../db/db.js";
import { INVOICE_QUERIES } from "../constants/queries.js";
import { UX_ERRORS } from "../constants/uxErrors.js";
import { ApiError } from "../utils/ApiError.js";
import customRateService from "./customRate.service.js";

class InvoiceService {
  create(data) {
    const transaction = db.transaction(() => {
      const { customer_id, items } = data;

      if (!items?.length) {
        throw new ApiError(400, UX_ERRORS.INVOICE.EMPTY_ITEMS);
      }

      const now = new Date().toISOString();

      const totalAmount = items.reduce(
        (sum, item) => sum + item.qty * item.rate,
        0
      );

      const invoiceResult = db
        .prepare(INVOICE_QUERIES.CREATE)
        .run(customer_id, totalAmount, now, now);

      const invoiceId = invoiceResult.lastInsertRowid;

      for (const item of items) {
        const itemMaster = db
          .prepare(INVOICE_QUERIES.GET_ITEM_MASTER)
          .get(item.item_id);

        if (!itemMaster) {
          throw new ApiError(404, UX_ERRORS.ITEM.NOT_FOUND);
        }

        db.prepare(INVOICE_QUERIES.CREATE_ITEM).run(
          invoiceId,
          item.item_id,
          item.qty,
          itemMaster.qty_type,
          item.rate,
          item.mrp
        );

        customRateService.upsert(customer_id, item.item_id, item.rate);
      }

      return invoiceId;
    });

    const invoiceId = transaction();

    return this.getById(invoiceId);
  }

  update(id, data) {
    this.getById(id);

    const transaction = db.transaction(() => {
      const { customer_id, items } = data;

      const totalAmount = items.reduce(
        (sum, item) => sum + item.qty * item.rate,
        0
      );

      db.prepare(INVOICE_QUERIES.UPDATE).run(
        customer_id,
        totalAmount,
        new Date().toISOString(),
        id
      );

      db.prepare(INVOICE_QUERIES.DELETE_ITEMS).run(id);

      for (const item of items) {
        const itemMaster = db
          .prepare(INVOICE_QUERIES.GET_ITEM_MASTER)
          .get(item.item_id);

        if (!itemMaster) {
          throw new ApiError(404, UX_ERRORS.ITEM.NOT_FOUND);
        }

        db.prepare(INVOICE_QUERIES.CREATE_ITEM).run(
          id,
          item.item_id,
          item.qty,
          itemMaster.qty_type,
          item.rate,
          item.mrp
        );

        customRateService.upsert(customer_id, item.item_id, item.rate);
      }
    });

    transaction();

    return this.getById(id);
  }

  getAll(search = "") {
    if (search) {
      return db.prepare(INVOICE_QUERIES.SEARCH).all(`%${search}%`);
    }

    return db.prepare(INVOICE_QUERIES.GET_ALL).all();
  }

  getById(id) {
    const invoice = db.prepare(INVOICE_QUERIES.GET_BY_ID).get(id);

    if (!invoice) {
      throw new ApiError(404, UX_ERRORS.INVOICE.NOT_FOUND);
    }

    const items = db.prepare(INVOICE_QUERIES.GET_ITEMS).all(id);

    return {
      ...invoice,
      items,
    };
  }

  delete(id) {
    this.getById(id);

    const transaction = db.transaction(() => {
      db.prepare(INVOICE_QUERIES.DELETE_ITEMS).run(id);

      db.prepare(INVOICE_QUERIES.DELETE).run(id);
    });

    transaction();

    return true;
  }
}

export default new InvoiceService();

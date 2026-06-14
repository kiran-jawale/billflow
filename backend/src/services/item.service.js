import db from "../db/db.js";
import { ITEM_QUERIES } from "../constants/queries.js";
import { UX_ERRORS } from "../constants/uxErrors.js";
import { ApiError } from "../utils/ApiError.js";

class ItemService {
  create(data) {
    const { name, qty_type, rate, mrp = 0 } = data;

    if (!name || !qty_type || rate === undefined) {
      throw new ApiError(400, UX_ERRORS.ITEM.REQUIRED_FIELDS);
    }

    const result = db
      .prepare(ITEM_QUERIES.CREATE)
      .run(name, qty_type, rate, mrp);

    return this.getById(result.lastInsertRowid);
  }

  getAll(search = "") {
    if (search) {
      return db.prepare(ITEM_QUERIES.SEARCH).all(`%${search}%`);
    }

    return db.prepare(ITEM_QUERIES.GET_ALL).all();
  }

  getById(id) {
    const item = db.prepare(ITEM_QUERIES.GET_BY_ID).get(id);

    if (!item) {
      throw new ApiError(404, UX_ERRORS.ITEM.NOT_FOUND);
    }

    return item;
  }

  getItemWithRate(itemId, customerId) {
    return db
      .prepare(ITEM_QUERIES.GET_ITEM_WITH_LAST_RATE)
      .get(customerId, itemId);
  }

  update(id, data) {
    this.getById(id);

    db.prepare(ITEM_QUERIES.UPDATE).run(
      data.name,
      data.qty_type,
      data.rate,
      data.mrp,
      id
    );

    return this.getById(id);
  }

  delete(id) {
    this.getById(id);

    db.prepare(ITEM_QUERIES.DELETE).run(id);

    return true;
  }
}

export default new ItemService();

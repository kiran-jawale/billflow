import db from "../db/db.js";
import { CUSTOM_RATE_QUERIES } from "../constants/queries.js";

class CustomRateService {
  getAll() {
    return db.prepare(CUSTOM_RATE_QUERIES.GET_ALL).all();
  }

  update(id, lastRate) {
    db.prepare(CUSTOM_RATE_QUERIES.UPDATE).run(lastRate, id);

    return true;
  }

  upsert(customerId, itemId, rate) {
    const existing = db
      .prepare(CUSTOM_RATE_QUERIES.GET_BY_CUSTOMER_ITEM)
      .get(customerId, itemId);

    if (existing) {
      db.prepare(CUSTOM_RATE_QUERIES.UPDATE_BY_PAIR).run(
        rate,
        customerId,
        itemId
      );

      return;
    }

    db.prepare(CUSTOM_RATE_QUERIES.CREATE).run(customerId, itemId, rate);
  }
}

export default new CustomRateService();

import db from "../db/db.js";
import { CUSTOMER_QUERIES } from "../constants/queries.js";
import { UX_ERRORS } from "../constants/uxErrors.js";
import { ApiError } from "../utils/ApiError.js";

class CustomerService {
  create(data) {
    const { name, address = "", contact = "" } = data;

    if (!name) {
      throw new ApiError(400, UX_ERRORS.CUSTOMER.REQUIRED_NAME);
    }

    const result = db
      .prepare(CUSTOMER_QUERIES.CREATE)
      .run(name, address, contact);

    return this.getById(result.lastInsertRowid);
  }

  getAll(search = "") {
    if (search) {
      return db.prepare(CUSTOMER_QUERIES.SEARCH).all(`%${search}%`);
    }

    return db.prepare(CUSTOMER_QUERIES.GET_ALL).all();
  }

  getById(id) {
    const customer = db.prepare(CUSTOMER_QUERIES.GET_BY_ID).get(id);

    if (!customer) {
      throw new ApiError(404, UX_ERRORS.CUSTOMER.NOT_FOUND);
    }

    return customer;
  }

  update(id, data) {
    this.getById(id);

    db.prepare(CUSTOMER_QUERIES.UPDATE).run(
      data.name,
      data.address,
      data.contact,
      id
    );

    return this.getById(id);
  }

  delete(id) {
    this.getById(id);

    db.prepare(CUSTOMER_QUERIES.DELETE).run(id);

    return true;
  }
}

export default new CustomerService();

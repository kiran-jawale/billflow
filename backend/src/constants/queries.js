export const CUSTOMER_QUERIES = {
  CREATE: `
    INSERT INTO customers(name,address,contact)
    VALUES(?,?,?)
  `,

  GET_ALL: `
    SELECT *
    FROM customers
    ORDER BY customer_id DESC
  `,

  GET_BY_ID: `
    SELECT *
    FROM customers
    WHERE customer_id = ?
  `,

  SEARCH: `
    SELECT *
    FROM customers
    WHERE name LIKE ?
    ORDER BY customer_id DESC
  `,

  UPDATE: `
    UPDATE customers
    SET
      name = ?,
      address = ?,
      contact = ?
    WHERE customer_id = ?
  `,

  DELETE: `
    DELETE FROM customers
    WHERE customer_id = ?
  `,
};

export const ITEM_QUERIES = {
  CREATE: `
    INSERT INTO items(name,qty_type,rate,mrp)
    VALUES(?,?,?,?)
  `,

  GET_ALL: `
    SELECT *
    FROM items
    ORDER BY item_id DESC
  `,

  GET_BY_ID: `
    SELECT *
    FROM items
    WHERE item_id = ?
  `,

  SEARCH: `
    SELECT *
    FROM items
    WHERE name LIKE ?
    ORDER BY item_id DESC
  `,

  UPDATE: `
    UPDATE items
    SET
      name = ?,
      qty_type = ?,
      rate = ?,
      mrp = ?
    WHERE item_id = ?
  `,

  DELETE: `
    DELETE FROM items
    WHERE item_id = ?
  `,

  GET_ITEM_WITH_LAST_RATE: `
    SELECT
      i.item_id,
      i.name,
      i.qty_type,
      i.rate,
      i.mrp,
      cr.last_rate
    FROM items i
    LEFT JOIN custom_rates cr
      ON i.item_id = cr.item_id
      AND cr.customer_id = ?
    WHERE i.item_id = ?
  `,
};

export const CUSTOM_RATE_QUERIES = {
  GET_ALL: `
    SELECT
      cr.custom_rate_id,
      cr.customer_id,
      cr.item_id,
      cr.last_rate,
      c.name AS customer_name,
      i.name AS item_name
    FROM custom_rates cr
    JOIN customers c
      ON cr.customer_id = c.customer_id
    JOIN items i
      ON cr.item_id = i.item_id
    ORDER BY cr.custom_rate_id DESC
  `,

  GET_BY_CUSTOMER_ITEM: `
    SELECT *
    FROM custom_rates
    WHERE customer_id = ?
    AND item_id = ?
  `,

  CREATE: `
    INSERT INTO custom_rates(
      customer_id,
      item_id,
      last_rate
    )
    VALUES(?,?,?)
  `,

  UPDATE: `
    UPDATE custom_rates
    SET last_rate = ?
    WHERE custom_rate_id = ?
  `,

  UPDATE_BY_PAIR: `
    UPDATE custom_rates
    SET last_rate = ?
    WHERE customer_id = ?
    AND item_id = ?
  `,
};

export const INVOICE_QUERIES = {
  CREATE: `
    INSERT INTO invoices(
      customer_id,
      total_amount,
      created_at,
      updated_at
    )
    VALUES(?,?,?,?)
  `,

  UPDATE: `
    UPDATE invoices
    SET
      customer_id = ?,
      total_amount = ?,
      updated_at = ?
    WHERE invoice_id = ?
  `,

  DELETE: `
    DELETE FROM invoices
    WHERE invoice_id = ?
  `,

  CREATE_ITEM: `
    INSERT INTO invoice_items(
      invoice_id,
      item_id,
      qty,
      qty_type,
      rate,
      mrp
    )
    VALUES(?,?,?,?,?,?)
  `,

  DELETE_ITEMS: `
    DELETE FROM invoice_items
    WHERE invoice_id = ?
  `,

  GET_ITEM_MASTER: `
    SELECT *
    FROM items
    WHERE item_id = ?
  `,

  GET_ALL: `
    SELECT
      inv.invoice_id,
      inv.customer_id,
      inv.total_amount,
      inv.created_at,
      inv.updated_at,
      c.name AS customer_name
    FROM invoices inv
    JOIN customers c
      ON inv.customer_id = c.customer_id
    ORDER BY inv.invoice_id DESC
  `,

  SEARCH: `
    SELECT
      inv.invoice_id,
      inv.customer_id,
      inv.total_amount,
      inv.created_at,
      c.name AS customer_name
    FROM invoices inv
    JOIN customers c
      ON inv.customer_id = c.customer_id
    WHERE c.name LIKE ?
    ORDER BY inv.invoice_id DESC
  `,

  GET_BY_ID: `
    SELECT
      inv.*,
      c.name AS customer_name,
      c.address,
      c.contact
    FROM invoices inv
    JOIN customers c
      ON inv.customer_id = c.customer_id
    WHERE inv.invoice_id = ?
  `,

  GET_ITEMS: `
    SELECT
      ii.*,
      i.name
    FROM invoice_items ii
    JOIN items i
      ON ii.item_id = i.item_id
    WHERE ii.invoice_id = ?
    ORDER BY ii.invoice_item_id ASC
  `,

  GET_PDF_HEADER: `
    SELECT
      inv.invoice_id,
      inv.total_amount,
      inv.created_at,
      c.name AS customer_name,
      c.address,
      c.contact
    FROM invoices inv
    JOIN customers c
      ON inv.customer_id = c.customer_id
    WHERE inv.invoice_id = ?
  `,

  GET_PDF_ITEMS: `
    SELECT
      ii.qty,
      ii.qty_type,
      ii.rate,
      ii.mrp,
      i.name
    FROM invoice_items ii
    JOIN items i
      ON ii.item_id = i.item_id
    WHERE ii.invoice_id = ?
  `,
};

export const ANALYTICS_QUERIES = {
  TOTAL_REVENUE: `
    SELECT SUM(total_amount) AS revenue
    FROM invoices
  `,

  TOTAL_INVOICES: `
    SELECT COUNT(*) AS count
    FROM invoices
  `,

  TOTAL_CUSTOMERS: `
    SELECT COUNT(*) AS count
    FROM customers
  `,

  TOTAL_ITEMS: `
    SELECT COUNT(*) AS count
    FROM items
  `,

  TOP_CUSTOMERS: `
    SELECT
      c.name,
      SUM(inv.total_amount) AS total
    FROM invoices inv
    JOIN customers c
      ON inv.customer_id = c.customer_id
    GROUP BY c.customer_id
    ORDER BY total DESC
  `,

  TOP_ITEMS: `
    SELECT
      i.name,
      SUM(ii.qty) AS quantity
    FROM invoice_items ii
    JOIN items i
      ON ii.item_id = i.item_id
    GROUP BY i.item_id
    ORDER BY quantity DESC
  `,
};

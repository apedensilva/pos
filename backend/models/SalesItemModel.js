import db from "../config/config.js";

export const createSaleItem = (sale_id, product_id, quantity, subtotal) =>
  db.query(
    "INSERT INTO sales_items (sale_id, product_id, quantity, subtotal) VALUES (?,?,?,?)",
    [sale_id, product_id, quantity, subtotal]
  );

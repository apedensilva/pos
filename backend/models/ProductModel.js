import db from "../config/config.js";

export const getProducts = () => db.query("SELECT * FROM products");
export const createProduct = (name, price) =>
  db.query("INSERT INTO products (name, price) VALUES (?, ?)", [name, price]);
export const updateProduct = (id, name, price) =>
  db.query("UPDATE products SET name=?, price=? WHERE id=?", [name, price, id]);
export const deleteProduct = (id) => db.query("DELETE FROM products WHERE id=?", [id]);

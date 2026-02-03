import db from "../config/config.js";

export const createSale = (staff_id, total) =>
  db.query("INSERT INTO sales (staff_id, total_amount) VALUES (?, ?)", [staff_id, total]);

export const getSales = () =>
  db.query("SELECT s.id, s.staff_id, u.name AS staff_name, s.total_amount, s.datetime FROM sales s JOIN users u ON s.staff_id = u.id ORDER BY s.datetime DESC");

import { createSale, getSales } from "../models/SalesModel.js";
import { createSaleItem } from "../models/SalesItemModel.js";

export const checkout = async (req, res) => {
  try {
    const { cart } = req.body;
    const staff_id = req.user.id;
    const total = cart.reduce((sum, item) => sum + item.subtotal, 0);

    const [saleResult] = await createSale(staff_id, total);
    const sale_id = saleResult.insertId;

    for (const item of cart) {
      await createSaleItem(sale_id, item.id, item.qty, item.subtotal);
    }

    res.json({ message: "Sale completed!" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const listSales = async (req, res) => {
  const [rows] = await getSales();
  res.json(rows);
};

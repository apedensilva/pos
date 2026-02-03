import { getProducts, createProduct, updateProduct, deleteProduct } from "../models/ProductModel.js";

export const listProducts = async (req, res) => {
  const [rows] = await getProducts();
  res.json(rows);
};

export const addProduct = async (req, res) => {
  const { name, price } = req.body;
  await createProduct(name, price);
  res.json({ message: "Product added!" });
};

export const editProduct = async (req, res) => {
  const { name, price } = req.body;
  const { id } = req.params;
  await updateProduct(id, name, price);
  res.json({ message: "Product updated!" });
};

export const removeProduct = async (req, res) => {
  const { id } = req.params;
  await deleteProduct(id);
  res.json({ message: "Product deleted!" });
};

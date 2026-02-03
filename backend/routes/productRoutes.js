import express from "express";
import { listProducts, addProduct, editProduct, removeProduct } from "../controllers/productControllers.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.get("/", verifyToken, listProducts);
router.post("/add", verifyToken, adminOnly, addProduct);
router.put("/:id", verifyToken, adminOnly, editProduct);
router.delete("/:id", verifyToken, adminOnly, removeProduct);

export default router;

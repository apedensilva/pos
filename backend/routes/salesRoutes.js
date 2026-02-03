import express from "express";
import { checkout, listSales } from "../controllers/salesControllers.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { staffOnly, adminOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.post("/checkout", verifyToken, staffOnly, checkout);
router.get("/", verifyToken, adminOnly, listSales);

export default router;

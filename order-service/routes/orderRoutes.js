// C:\Users\Satyam\OneDrive\Desktop\microservices-project\order-service\routes\orderRoutes.js

import express from "express";
import { getOrders, addOrder } from "../controllers/orderController.js";

const router = express.Router();

// Get all orders
router.get("/", getOrders);

// Add new order (custom route name)
router.post("/addorder", addOrder);

export default router;

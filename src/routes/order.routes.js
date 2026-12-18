import express from "express";

import {
  CreateOrder,
  GetMyOrders,
  GetSingleOrder,
  GetAllOrders,
  UpdateOrderStatus,
} from "../controllers/order.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const router = express.Router();

router.use(isAuthenticated);

router.post("/", CreateOrder);
router.get("/my-orders", GetMyOrders);
router.get("/admin/all", isAdmin, GetAllOrders);
router.put("/admin/:id/status", isAdmin, UpdateOrderStatus);
router.get("/:id", GetSingleOrder);

export default router;
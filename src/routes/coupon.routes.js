import express from "express";

import {
  GetCoupons,
  CreateCoupon,
  ValidateCoupon,
  DeleteCoupon,
} from "../controllers/coupon.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const router = express.Router();

router.post("/validate", isAuthenticated, ValidateCoupon);
router.get("/", isAuthenticated, isAdmin, GetCoupons);
router.post("/", isAuthenticated, isAdmin, CreateCoupon);
router.delete("/:id", isAuthenticated, isAdmin, DeleteCoupon);

export default router;
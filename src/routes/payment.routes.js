import express from "express";

import {
  CreatePayment,
  GetMyPayments,
} from "../controllers/payment.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(isAuthenticated);

router.post("/create", CreatePayment);
router.get("/my-payments", GetMyPayments);

export default router;
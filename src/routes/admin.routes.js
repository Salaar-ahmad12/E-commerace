import express from "express";

import {
  GetDashboard,
  GetCustomers,
  GetAnalytics,
} from "../controllers/admin.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const router = express.Router();

router.use(isAuthenticated, isAdmin);

router.get("/dashboard", GetDashboard);
router.get("/customers", GetCustomers);
router.get("/analytics", GetAnalytics);

export default router;
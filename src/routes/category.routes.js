import express from "express";

import {
  GetCategories,
  CreateCategory,
  UpdateCategory,
  DeleteCategory,
} from "../controllers/category.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const router = express.Router();

router.get("/", GetCategories);

router.post("/", isAuthenticated, isAdmin, CreateCategory);
router.put("/:id", isAuthenticated, isAdmin, UpdateCategory);
router.delete("/:id", isAuthenticated, isAdmin, DeleteCategory);

export default router;
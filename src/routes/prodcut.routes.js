import express from "express";

import {
  GetProducts,
  GetSingleProduct,
  CreateProduct,
  UpdateProduct,
  DeleteProduct,
} from "../controllers/product.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const router = express.Router();

router.get("/", GetProducts);
router.get("/:id", GetSingleProduct);

router.post("/", isAuthenticated, isAdmin, CreateProduct);
router.put("/:id", isAuthenticated, isAdmin, UpdateProduct);
router.delete("/:id", isAuthenticated, isAdmin, DeleteProduct);

export default router;
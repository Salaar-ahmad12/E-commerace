import express from "express";

import {
  GetCart,
  AddToCart,
  UpdateCart,
  RemoveFromCart,
  ClearCart,
} from "../controllers/cart.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(isAuthenticated);

router.get("/", GetCart);
router.post("/add", AddToCart);
router.put("/update/:productId", UpdateCart);
router.delete("/remove/:productId", RemoveFromCart);
router.delete("/clear", ClearCart);

export default router;
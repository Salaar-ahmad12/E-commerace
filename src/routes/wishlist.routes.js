import express from "express";

import {
  GetWishlist,
  AddWishlist,
  RemoveWishlist,
} from "../controllers/wishlist.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(isAuthenticated);

router.get("/", GetWishlist);
router.post("/add/:productId", AddWishlist);
router.delete("/remove/:productId", RemoveWishlist);

export default router;
import express from "express";

import {
  CreateReview,
  GetProductReviews,
  DeleteReview,
} from "../controllers/review.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/product/:productId", GetProductReviews);
router.post("/", isAuthenticated, CreateReview);
router.delete("/:id", isAuthenticated, DeleteReview);

export default router;
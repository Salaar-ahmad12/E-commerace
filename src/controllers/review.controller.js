import { reviewModel } from "../models/Review.model.js";
import { orderModel } from "../models/Order.model.js";

// CREATE REVIEW
export const CreateReview = async (req, res) => {
  try {
    const { product, rating, comment } = req.body;

    if (!product || !rating || !comment || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Valid product, rating and comment are required",
      });
    }

    // Check whether customer purchased the product
    const purchased = await orderModel.findOne({
      user: req.user.id,
      "items.product": product,
      orderStatus: "Delivered",
    });

    if (!purchased) {
      return res.status(403).json({
        success: false,
        message: "Only customers who purchased this product can review it",
      });
    }

    const existingReview = await reviewModel.findOne({
      user: req.user.id,
      product,
    });

    if (existingReview) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this product",
      });
    }

    const review = await reviewModel.create({
      user: req.user.id,
      product,
      rating,
      comment,
    });

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      review,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET PRODUCT REVIEWS
export const GetProductReviews = async (req, res) => {
  try {
    const reviews = await reviewModel.find({
      product: req.params.productId,
    })
      .populate("user", "firstName lastName")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      reviews,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE OWN REVIEW
export const DeleteReview = async (req, res) => {
  try {
    const review = await reviewModel.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

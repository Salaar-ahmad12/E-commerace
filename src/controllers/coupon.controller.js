import { couponModel } from "../models/Coupon.model.js";

// GET COUPONS - ADMIN
export const GetCoupons = async (req, res) => {
  try {
    const coupons = await couponModel.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      coupons,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// CREATE COUPON
export const CreateCoupon = async (req, res) => {
  try {
    const {
      code,
      discount,
      discountType,
      expiryDate,
    } = req.body;

    if (!code || !discount || !expiryDate) {
      return res.status(400).json({
        success: false,
        message: "Complete coupon details are required",
      });
    }

    if (
      !["percentage", "fixed"].includes(discountType) ||
      discount <= 0 ||
      (discountType === "percentage" && discount > 100)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid discount",
      });
    }

    if (new Date(expiryDate) <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Expiry date must be in the future",
      });
    }

    const coupon = await couponModel.create({
      code: code.toUpperCase(),
      discount,
      discountType,
      expiryDate,
    });

    return res.status(201).json({
      success: true,
      message: "Coupon created",
      coupon,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// VALIDATE COUPON
export const ValidateCoupon = async (req, res) => {
  try {
    const { code, subtotal } = req.body;

    if (!code || !Number.isFinite(subtotal) || subtotal <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid coupon code and subtotal are required",
      });
    }

    const coupon = await couponModel.findOne({
      code: code.toUpperCase(),
      isActive: true,
      expiryDate: { $gt: new Date() },
    });

    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: "Invalid or expired coupon",
      });
    }

    const discountAmount =
      coupon.discountType === "percentage"
        ? subtotal * coupon.discount / 100
        : coupon.discount;

    const discount = Math.min(discountAmount, subtotal);

    return res.status(200).json({
      success: true,
      message: "Coupon applied successfully",
      discount,
      finalTotal: subtotal - discount,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE COUPON
export const DeleteCoupon = async (req, res) => {
  try {
    const coupon = await couponModel.findByIdAndDelete(req.params.id);

    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: "Coupon not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Coupon deleted",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

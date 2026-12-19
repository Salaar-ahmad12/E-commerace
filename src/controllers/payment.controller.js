import { paymentModel } from "../models/Payment.model.js";
import { orderModel } from "../models/Order.model.js";

// GET MY PAYMENTS
export const GetMyPayments = async (req, res) => {
  try {
    const payments = await paymentModel.find({
      user: req.user.id,
    }).populate("order").sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      payments,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// CREATE COD PAYMENT RECORD
export const CreatePayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await orderModel.findOne({
      _id: orderId,
      user: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.paymentMethod !== "COD") {
      return res.status(400).json({
        success: false,
        message: "Online payment requires a payment gateway",
      });
    }

    const existingPayment = await paymentModel.findOne({
      order: orderId,
    });

    if (existingPayment) {
      return res.status(409).json({
        success: false,
        message: "Payment record already exists",
      });
    }

    const payment = await paymentModel.create({
      user: req.user.id,
      order: orderId,
      amount: order.total,
      paymentMethod: "COD",
      status: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "COD payment record created",
      payment,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

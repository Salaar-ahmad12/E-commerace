import { orderModel } from "../models/Order.model.js";
import { cartModel } from "../models/Cart.model.js";
import { productModel } from "../models/Product.model.js";


// CREATE ORDER
export const CreateOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    if (
      !shippingAddress?.fullName ||
      !shippingAddress?.phone ||
      !shippingAddress?.address ||
      !shippingAddress?.city
    ) {
      return res.status(400).json({
        success: false,
        message: "Complete shipping address is required",
      });
    }

    if (!["cod", "online"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method",
      });
    }

    const cart = await cartModel.findOne({
      user: req.user.id,
    });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty",
      });
    }

    const items = [];
    let subtotal = 0;

    for (const item of cart.items) {
      const product = await productModel.findById(item.product);

      if (!product || item.quantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: "A product is unavailable or out of stock",
        });
      }

      items.push({
        product: product._id,
        name: product.name,
        image: product.images[0] || "",
        price: product.price,
        quantity: item.quantity,
      });

      subtotal += product.price * item.quantity;
    }

    const shippingFee = 200;

    const order = await orderModel.create({
      user: req.user.id,
      items,
      shippingAddress,
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
      paymentMethod,
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET MY ORDERS
export const GetMyOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      orders,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET SINGLE ORDER
export const GetSingleOrder = async (req, res) => {
  try {
    const order = await orderModel.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET ALL ORDERS - ADMIN
export const GetAllOrders = async (req, res) => {
  try {
    const orders = await orderModel.find()
      .populate("user", "firstName lastName email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE ORDER STATUS - ADMIN
export const UpdateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await orderModel.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.orderStatus === "Cancelled" ||
        order.orderStatus === "Delivered") {
      return res.status(400).json({
        success: false,
        message: "This order can no longer be updated",
      });
    }

    order.orderStatus = orderStatus;
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order status updated",
      order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

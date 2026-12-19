import { userModel } from "../models/user.model.js";
import { productModel } from "../models/Product.model.js";
import { orderModel } from "../models/Order.model.js";

// DASHBOARD
export const GetDashboard = async (req, res) => {
  try {
    const totalUsers = await userModel.countDocuments({
      role: "customer",
    });

    const totalProducts = await productModel.countDocuments();

    const totalOrders = await orderModel.countDocuments();

    const deliveredOrders = await orderModel.find({
      orderStatus: "Delivered",
    });

    const revenue = deliveredOrders.reduce(
      (total, order) => total + order.total,
      0
    );

    return res.status(200).json({
      success: true,
      dashboard: {
        totalUsers,
        totalProducts,
        totalOrders,
        revenue,
      },
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET CUSTOMERS
export const GetCustomers = async (req, res) => {
  try {
    const customers = await userModel.find({
      role: "customer",
    }).select("-password");

    return res.status(200).json({
      success: true,
      customers,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET SALES ANALYTICS
export const GetAnalytics = async (req, res) => {
  try {
    const analytics = await orderModel.aggregate([
      {
        $match: {
          orderStatus: "Delivered",
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          totalSales: { $sum: "$total" },
          totalOrders: { $sum: 1 },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      analytics,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

import { cartModel } from "../models/Cart.model.js";
import { productModel } from "../models/Product.model.js";

// GET CART
export const GetCart = async (req, res) => {
  try {
    let cart = await cartModel.findOne({
      user: req.user.id,
    }).populate("items.product");

    if (!cart) {
      cart = await cartModel.create({
        user: req.user.id,
        items: [],
      });
    }

    return res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ADD TO CART
export const AddToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId || !Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Valid product and quantity are required",
      });
    }

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    let cart = await cartModel.findOne({
      user: req.user.id,
    });

    if (!cart) {
      cart = await cartModel.create({
        user: req.user.id,
        items: [],
      });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    );

    const newQuantity = (item?.quantity || 0) + quantity;

    if (newQuantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: "Insufficient stock",
      });
    }

    if (item) {
      item.quantity = newQuantity;
    } else {
      cart.items.push({
        product: productId,
        quantity,
      });
    }

    await cart.save();
    await cart.populate("items.product");

    return res.status(200).json({
      success: true,
      message: "Product added to cart",
      cart,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE CART QUANTITY
export const UpdateCart = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid quantity",
      });
    }

    const product = await productModel.findById(productId);

    if (!product || quantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: "Product unavailable or insufficient stock",
      });
    }

    const cart = await cartModel.findOne({
      user: req.user.id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    item.quantity = quantity;

    await cart.save();
    await cart.populate("items.product");

    return res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// REMOVE FROM CART
export const RemoveFromCart = async (req, res) => {
  try {
    const cart = await cartModel.findOne({
      user: req.user.id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== req.params.productId
    );

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Product removed from cart",
      cart,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// CLEAR CART
export const ClearCart = async (req, res) => {
  try {
    const cart = await cartModel.findOne({
      user: req.user.id,
    });

    if (cart) {
      cart.items = [];
      await cart.save();
    }

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

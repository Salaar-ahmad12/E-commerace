import { wishlistModel } from "../models/Wishlist.model.js";
import { productModel } from "../models/Product.model.js";

// GET WISHLIST
export const GetWishlist = async (req, res) => {
  try {
    let wishlist = await wishlistModel.findOne({
      user: req.user.id,
    }).populate("products");

    if (!wishlist) {
      wishlist = await wishlistModel.create({
        user: req.user.id,
        products: [],
      });
    }

    return res.status(200).json({
      success: true,
      wishlist,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ADD TO WISHLIST
export const AddWishlist = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    let wishlist = await wishlistModel.findOne({
      user: req.user.id,
    });

    if (!wishlist) {
      wishlist = await wishlistModel.create({
        user: req.user.id,
        products: [productId],
      });
    } else {
      const exists = wishlist.products.some(
        (id) => id.toString() === productId
      );

      if (exists) {
        return res.status(409).json({
          success: false,
          message: "Product already in wishlist",
        });
      }

      wishlist.products.push(productId);
      await wishlist.save();
    }

    await wishlist.populate("products");

    return res.status(200).json({
      success: true,
      message: "Added to wishlist",
      wishlist,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// REMOVE FROM WISHLIST
export const RemoveWishlist = async (req, res) => {
  try {
    const wishlist = await wishlistModel.findOne({
      user: req.user.id,
    });

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: "Wishlist not found",
      });
    }

    wishlist.products = wishlist.products.filter(
      (id) => id.toString() !== req.params.productId
    );

    await wishlist.save();

    return res.status(200).json({
      success: true,
      message: "Product removed from wishlist",
      wishlist,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

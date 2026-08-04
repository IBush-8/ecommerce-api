const User = require("../models/user/User");
const Product = require("../models/product/Product");
const Variant = require("../models/product/Variant");

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, variantId, quantity = 1 } = req.body;

    const userId = req.user.id;

    const product = await Product.findById(productId);

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    if (variantId) {
      const variant = await Variant.findById(variantId);

      if (!variant) {
        const error = new Error("Variant not found");
        error.statusCode = 404;
        throw error;
      }

      if (variant.product.toString() !== productId) {
        const error = new Error("Variant does not belong to this product");
        error.statusCode = 400;
        throw error;
      }

      if (variant.stock < quantity) {
        const error = new Error("Not enough stock");
        error.statusCode = 400;
        throw error;
      }
    }

    else {
      if (product.stock < quantity) {
        const error = new Error("Not enough stock");
        error.statusCode = 400;
        throw error;
      }
    }

    const user = await User.findById(userId);

    const existingItem = user.cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        (variantId ? item.variant?.toString() === variantId : !item.variant),
    );

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;

      if (variantId) {
        const variant = await Variant.findById(variantId);

        if (variant.stock < newQuantity) {
          const error = new Error("Not enough stock");
          error.statusCode = 400;
          throw error;
        }
      } else {
        if (product.stock < newQuantity) {
          const error = new Error("Not enough stock");
          error.statusCode = 400;
          throw error;
        }
      }

      existingItem.quantity = newQuantity;
    } else {
      user.cart.items.push({
        product: productId,
        variant: variantId || null,
        quantity,
      });
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      data: user.cart,
    });
  } catch (error) {
    next(error);
  }
};
exports.getCart = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId)
      .populate("cart.items.product")
      .populate("cart.items.variant")
      .populate("cart.coupon");

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Cart fetched successfully",
      data: user.cart,
    });
  } catch (error) {
    next(error);
  }
};
exports.updateCartItem = async (req, res, next) => {
  try {
    const { productId, variantId, quantity } = req.body;

    const userId = req.user.id;

    if (!quantity || quantity < 1) {
      const error = new Error("Quantity must be greater than zero");
      error.statusCode = 400;
      throw error;
    }

    const user = await User.findById(userId);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    const item = user.cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        (!variantId || item.variant?.toString() === variantId),
    );

    if (!item) {
      const error = new Error("Cart item not found");
      error.statusCode = 404;
      throw error;
    }

    item.quantity = quantity;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Cart item updated successfully",
      data: user.cart,
    });
  } catch (error) {
    next(error);
  }
};
exports.removeCartItem = async (req, res, next) => {
  try {
    const { productId, variantId } = req.body;

    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    const itemIndex = user.cart.items.findIndex(
      (item) =>
        item.product.toString() === productId &&
        (!variantId || item.variant?.toString() === variantId),
    );

    if (itemIndex === -1) {
      const error = new Error("Cart item not found");
      error.statusCode = 404;
      throw error;
    }

    user.cart.items.splice(itemIndex, 1);

    await user.save();

    res.status(200).json({
      success: true,
      message: "Cart item removed successfully",
      data: user.cart,
    });
  } catch (error) {
    next(error);
  }
};
exports.clearCart = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    user.cart.items = [];
    user.cart.coupon = null;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      data: user.cart,
    });
  } catch (error) {
    next(error);
  }
};
exports.applyCoupon = async (req, res, next) => {
  try {
    const { couponId } = req.body;

    const userId = req.user.id;

    const coupon = await Coupon.findById(couponId);

    if (!coupon) {
      const error = new Error("Coupon not found");
      error.statusCode = 404;
      throw error;
    }

    if (coupon.status !== "active") {
      const error = new Error("Coupon is inactive");
      error.statusCode = 400;
      throw error;
    }

    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      const error = new Error("Coupon usage limit reached");
      error.statusCode = 400;
      throw error;
    }

    const now = new Date();

    if (coupon.startDate && now < coupon.startDate) {
      const error = new Error("Coupon is not available yet");
      error.statusCode = 400;
      throw error;
    }

    if (coupon.endDate && now > coupon.endDate) {
      const error = new Error("Coupon has expired");
      error.statusCode = 400;
      throw error;
    }

    const user = await User.findById(userId);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    user.cart.coupon = coupon._id;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Coupon applied successfully",
      data: user.cart,
    });
  } catch (error) {
    next(error);
  }
};
exports.removeCoupon = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    user.cart.coupon = null;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Coupon removed successfully",
      data: user.cart,
    });
  } catch (error) {
    next(error);
  }
};

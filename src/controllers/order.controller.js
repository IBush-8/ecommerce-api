const Order = require("../models/product/Order");
const User = require("../models/user/User");
const inventory = require('../services/inventory.service')
exports.createOrder = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const { shippingAddress, paymentMethod } = req.body;

    const user = await User.findById(userId)
      .populate("cart.items.product")
      .populate("cart.items.variant")
      .populate("cart.coupon");

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    if (!user.cart.items.length) {
      const error = new Error("Cart is empty");
      error.statusCode = 400;
      throw error;
    }

    let totalPrice = 0;

    const orderItems = user.cart.items.map((item) => {
      const price = item.variant ? item.variant.price : item.product.price;

      totalPrice += price * item.quantity;
      if (item.variant) {
        if (item.variant.stock < item.quantity) {
          const error = new Error("Not enough stock");
          error.statusCode = 400;
          throw error;
        }
      } else {
        if (item.product.stock < item.quantity) {
          const error = new Error("Not enough stock");
          error.statusCode = 400;
          throw error;
        }
      }

      return {
        product: item.product._id,
        variant: item.variant?._id,
        quantity: item.quantity,
        price,
      };
    });

    const order = await Order.create({
      user: userId,
      items: orderItems,
      shippingAddress,
      payment: {
        method: paymentMethod || "online",
      },
      totalPrice,
    });

    user.cart.items = [];
    user.cart.coupon = null;

    await user.save();

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};
exports.getMyOrders = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({
      user: userId,
    })
      .populate("items.product", "name images")
      .populate("items.variant")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};
exports.getOrder = async (req, res, next) => {
  try {
    const { id } = req.params;

    const userId = req.user.id;

    const order = await Order.findOne({
      _id: id,
      user: userId,
    })
      .populate("items.product", "name images")
      .populate("items.variant");

    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Order fetched successfully",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};
exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("user", "username phone email")
      .populate("items.product", "name images")
      .populate("items.variant")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "All orders fetched successfully",
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { orderStatus } = req.body;

    const order = await Order.findById(id);

    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    order.orderStatus = orderStatus;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};
exports.cancelOrder = async (req, res, next) => {
  try {
    const { id } = req.params;

    const userId = req.user.id;

    const order = await Order.findOne({
      _id: id,
      user: userId,
    });

    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    if (order.orderStatus !== "processing") {
      const error = new Error("Only processing orders can be cancelled");

      error.statusCode = 400;
      throw error;
    }

    for (const item of order.items) {
      await inventory.increaseProductStock({
        productId: item.product,
        variantId: item.variant,
        amount: item.quantity,
        reason: "cancel",
        userId,
      });
    }

    order.orderStatus = "cancelled";

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};
exports.deleteOrder = async (req, res, next) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    await Order.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

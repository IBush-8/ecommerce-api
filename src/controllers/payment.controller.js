const Payment = require("../models/Payment");
const Order = require("../models/product/Order");
const { decreaseProductStock } = require("../services/inventory.service");

exports.createPayment = async (req, res, next) => {
  try {
    const { orderId } = req.body;

    const userId = req.user.id;

    const order = await Order.findOne({
      _id: orderId,
      user: userId,
    });

    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    if (order.payment.status === "paid") {
      const error = new Error("Order already paid");
      error.statusCode = 400;
      throw error;
    }

    const transactionId = `TXN_${Date.now()}`;

    const payment = await Payment.create({
      user: userId,
      order: order._id,
      amount: order.totalPrice,
      method: "online",
      status: "success",
      transactionId,
      paidAt: new Date(),
    });
    for (const item of order.items) {
      await decreaseProductStock({
        productId: item.product,
        variantId: item.variant,
        amount: item.quantity,
        reason: "order",
        userId,
      });
    }

    order.payment.status = "paid";
    order.payment.transactionId = transactionId;
    order.orderStatus = "processing";

    await order.save();

    res.status(201).json({
      success: true,
      message: "Payment successful",
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};
exports.getPayment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const userId = req.user.id;

    const payment = await Payment.findOne({
      _id: id,
      user: userId,
    })
      .populate("order")
      .populate("user", "username email phone");

    if (!payment) {
      const error = new Error("Payment not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Payment fetched successfully",
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};
exports.getAllPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find()
      .populate("user", "username email phone")
      .populate("order")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Payments fetched successfully",
      data: payments,
    });
  } catch (error) {
    next(error);
  }
};

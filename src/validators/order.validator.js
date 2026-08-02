const { body } = require("express-validator");

exports.createOrderValidator = [
  body("shippingAddress")
    .notEmpty()
    .withMessage("Shipping address is required"),

  body("shippingAddress.fullName")
    .notEmpty()
    .withMessage("Full name is required"),

  body("shippingAddress.phone")
    .notEmpty()
    .withMessage("Phone is required")
    .isLength({
      min: 11,
      max: 11,
    })
    .withMessage("Invalid phone number"),

  body("shippingAddress.address").notEmpty().withMessage("Address is required"),

  body("shippingAddress.city").notEmpty().withMessage("City is required"),

  body("shippingAddress.postalCode")
    .notEmpty()
    .withMessage("Postal code is required"),

  body("paymentMethod")
    .optional()
    .isIn(["cash", "online"])
    .withMessage("Invalid payment method"),
];

exports.updateOrderStatusValidator = [
  body("orderStatus")
    .notEmpty()
    .withMessage("Order status is required")
    .isIn(["pending", "processing", "shipped", "delivered", "cancelled"])
    .withMessage("Invalid order status"),
];

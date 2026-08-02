const { body } = require("express-validator");

exports.createPaymentValidator = [
  body("orderId").notEmpty().withMessage("Order id is required"),
];

const { body } = require("express-validator");


exports.addToCartValidator = [
  body("productId")
    .notEmpty()
    .withMessage("Product id is required"),


  body("quantity")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Quantity must be greater than 0"),
];


exports.updateCartValidator = [
  body("productId")
    .notEmpty()
    .withMessage("Product id is required"),


  body("quantity")
    .notEmpty()
    .withMessage("Quantity is required")
    .isInt({ min: 1 })
    .withMessage("Quantity must be greater than 0"),
];


exports.removeCartItemValidator = [
  body("productId")
    .notEmpty()
    .withMessage("Product id is required"),
];


exports.applyCouponValidator = [
  body("couponId")
    .notEmpty()
    .withMessage("Coupon id is required"),
];
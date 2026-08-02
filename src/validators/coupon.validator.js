const { body } = require("express-validator");


exports.createCouponValidator = [
  body("code")
    .notEmpty()
    .withMessage("Coupon code is required")
    .isLength({ min: 3, max: 30 })
    .withMessage("Coupon code must be between 3 and 30 characters"),


  body("type")
    .notEmpty()
    .withMessage("Coupon type is required")
    .isIn(["percentage", "fixed"])
    .withMessage("Invalid coupon type"),


  body("value")
    .notEmpty()
    .withMessage("Coupon value is required")
    .isNumeric()
    .withMessage("Value must be a number")
    .custom((value, { req }) => {
      if (req.body.type === "percentage" && value > 100) {
        throw new Error("Percentage cannot be more than 100");
      }

      return true;
    }),
];


exports.updateCouponValidator = [
  body("code")
    .optional()
    .isLength({ min: 3, max: 30 })
    .withMessage("Coupon code must be between 3 and 30 characters"),


  body("type")
    .optional()
    .isIn(["percentage", "fixed"])
    .withMessage("Invalid coupon type"),


  body("value")
    .optional()
    .isNumeric()
    .withMessage("Value must be a number"),
];


exports.updateCouponStatusValidator = [
  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(["active", "inactive"])
    .withMessage("Invalid status"),
];
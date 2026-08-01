const { body } = require("express-validator");


exports.createBrandValidator = [
  body("name")
    .notEmpty()
    .withMessage("Brand name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Brand name must be between 2 and 50 characters"),
];


exports.updateBrandValidator = [
  body("name")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("Brand name must be between 2 and 50 characters"),
];


exports.updateBrandStatusValidator = [
  body("isActive")
    .notEmpty()
    .withMessage("Status is required")
    .isBoolean()
    .withMessage("Status must be boolean"),
];
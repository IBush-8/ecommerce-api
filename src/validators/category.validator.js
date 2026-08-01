const { body } = require("express-validator");


exports.createCategoryValidator = [

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Category name is required")
    .isLength({ max: 100 })
    .withMessage("Category name max length is 100"),


  body("description")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Description max length is 500"),


  body("parent")
    .optional()
    .isMongoId()
    .withMessage("Invalid parent category id"),

];



exports.updateCategoryValidator = [

  body("name")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Category name max length is 100"),


  body("description")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Description max length is 500"),


  body("parent")
    .optional()
    .isMongoId()
    .withMessage("Invalid parent category id"),

];



exports.updateCategoryStatusValidator = [

  body("isActive")
    .notEmpty()
    .withMessage("isActive is required")
    .isBoolean()
    .withMessage("isActive must be boolean"),

];
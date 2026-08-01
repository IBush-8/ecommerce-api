const { body } = require("express-validator");


exports.createProductValidator = [

  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 150 })
    .withMessage("Title max length is 150"),


  body("description")
    .notEmpty()
    .withMessage("Description is required"),


  body("category")
    .notEmpty()
    .withMessage("Category is required"),


  body("type")
    .optional()
    .isIn([
      "simple",
      "variable"
    ])
    .withMessage("Invalid product type"),


  body("price")
    .optional()
    .isNumeric()
    .withMessage("Price must be number"),


  body("stock")
    .optional()
    .isNumeric()
    .withMessage("Stock must be number"),


];



exports.createVariantValidator = [

  body("options")
    .notEmpty()
    .withMessage("Variant options are required")
    .isArray()
    .withMessage("Options must be an array"),



  body("options.*.attribute")
    .notEmpty()
    .withMessage("Attribute name is required"),



  body("options.*.value")
    .notEmpty()
    .withMessage("Attribute value is required"),



  body("price")
    .notEmpty()
    .withMessage("Variant price is required")
    .isNumeric()
    .withMessage("Price must be number"),



  body("stock")
    .optional()
    .isNumeric()
    .withMessage("Stock must be number"),



  body("image")
    .optional()
    .isString()
    .withMessage("Image must be string"),


];



exports.updateVariantValidator = [

  body("options")
    .optional()
    .isArray()
    .withMessage("Options must be an array"),


  body("price")
    .optional()
    .isNumeric()
    .withMessage("Price must be number"),


  body("stock")
    .optional()
    .isNumeric()
    .withMessage("Stock must be number"),


  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be boolean"),

];
const { body } = require("express-validator");


exports.registerValidator = [

  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username is required")
    .isLength({ max: 25 })
    .withMessage("Username max length is 25"),


  body("phone")
    .notEmpty()
    .withMessage("Phone is required")
    .isLength({ min: 11, max: 11 })
    .withMessage("Phone must be 11 digits"),


  body("email")
    .optional()
    .isEmail()
    .withMessage("Invalid email"),


  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters")

];



exports.loginValidator = [

  body("password")
    .notEmpty()
    .withMessage("Password is required"),


  body()
    .custom((value,{req})=>{

      if(!req.body.email && !req.body.phone){

        throw new Error(
          "Email or phone is required"
        );

      }

      return true;

    })

];
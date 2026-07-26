const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const variantSchema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },


    sku: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },


    // مثال:
    // Memory: 256GB
    // Color: Black
    options: [
      {
        attribute: {
          type: String,
          required: true,
          trim: true,
        },

        value: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],


    price: {
      type: Number,
      required: true,
      min: 0,
    },


    stock: {
      type: Number,
      default: 0,
      min: 0,
    },


    gallery: [
      {
        type: String,
      },
    ],


    isActive: {
      type: Boolean,
      default: true,
    },


  },
  {
    timestamps: true,
  }
);


variantSchema.index(
  {
    product: 1,
    "options.attribute": 1,
    "options.value": 1,
  }
);


module.exports = mongoose.model(
  "Variant",
  variantSchema
);
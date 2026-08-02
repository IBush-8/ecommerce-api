const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const couponSchema = new Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    type: {
      type: String,
      enum: [
        "percentage",
        "fixed"
      ],
      required: true,
    },

    value: {
      type: Number,
      required: true,
      min: 0,
    },

    minPurchaseAmount: {
      type: Number,
      default: 0,
    },

    maxDiscountAmount: {
      type: Number,
    },

    usageLimit: {
      type: Number,
    },

    usedCount: {
      type: Number,
      default: 0,
    },

    startDate: {
      type: Date,
    },

    endDate: {
      type: Date,
    },

    products: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    categories: [
      {
        type: Schema.Types.ObjectId,
        ref: "Category",
      },
    ],

    brands: [
      {
        type: Schema.Types.ObjectId,
        ref: "Brand",
      },
    ],

    status: {
      type: String,
      enum: [
        "active",
        "inactive"
      ],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);


module.exports = mongoose.model(
  "Coupon",
  couponSchema
);
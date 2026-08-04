const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const inventorySchema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    variant: {
      type: Schema.Types.ObjectId,
      ref: "Variant",
    },

    quantityChange: {
      type: Number,
      required: true,
    },

    type: {
      type: String,
      enum: ["increase", "decrease"],
      required: true,
    },

    reason: {
      type: String,
      enum: ["purchase", "order", "cancel", "manual"],
      default: "manual",
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Inventory", inventorySchema);

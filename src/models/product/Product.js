const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const productSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    gallery: [
      {
        type: String,
      },
    ],

    description: {
      type: String,
      required: true,
    },

    shortDescription: {
      type: String,
      maxlength: 250,
    },

    type: {
      type: String,
      enum: ["simple", "variable"],
      default: "simple",
    },


    // Only used when type = simple
    price: {
      type: Number,
      min: 0,
    },

    stock: {
      type: Number,
      default: 0,
      min: 0,
    },


    attributes: [
      {
        name: {
          type: String,
          required: true,
        },

        values: [
          {
            type: String,
          },
        ],
      },
    ],


    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: false,
    },


    brand: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
    },


    tags: [
      {
        type: String,
        trim: true,
      },
    ],


    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);


productSchema.index({
  title: "text",
  description: "text",
});


module.exports = mongoose.model("Product", productSchema);
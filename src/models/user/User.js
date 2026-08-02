const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      maxlength: 25,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
      minlength: 11,
      maxlength: 11,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["customer", "admin"],
      default: "customer",
    },

    cart: {
      items: {
        type: [
          {
            product: {
              type: Schema.Types.ObjectId,
              ref: "Product",
            },

            variant: {
              type: Schema.Types.ObjectId,
              ref: "Variant",
            },

            quantity: {
              type: Number,
              default: 1,
            },
          },
        ],
        default: [],
      },

      coupon: {
        type: Schema.Types.ObjectId,
        ref: "Coupon",
        default: null,
      },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);

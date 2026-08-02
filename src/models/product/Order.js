const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const orderSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },


    items: [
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

        quantity: {
          type: Number,
          required: true,
          min: 1,
        },

        price: {
          type: Number,
          required: true,
          min: 0,
        },
      },
    ],


    shippingAddress: {
      fullName: {
        type: String,
        required: true,
      },

      phone: {
        type: String,
        required: true,
      },

      address: {
        type: String,
        required: true,
      },

      city: {
        type: String,
        required: true,
      },

      postalCode: {
        type: String,
        required: true,
      },
    },


    payment: {
      method: {
        type: String,
        enum: [
          "cash",
          "online"
        ],
        default: "online",
      },

      status: {
        type: String,
        enum: [
          "pending",
          "paid",
          "failed"
        ],
        default: "pending",
      },

      transactionId: {
        type: String,
      },
    },


    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },


    orderStatus: {
      type: String,
      enum: [
        "pending",
        "processing",
        "shipped",
        "delivered",
        "cancelled"
      ],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);


module.exports = mongoose.model("Order", orderSchema);
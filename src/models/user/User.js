const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    maxlenght: 25,
  },
  phone: {
    type: Number,
    required: true,
    unique: true,
    minlenght: 11,
    maxlenght: 11,
  },
  cart: {
    items: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
        quentity: {
          type: Number,
          required: true,
          default: 0,
        },
      },
    ],
  },
});
module.exports = mongoose.model("User",userSchema)

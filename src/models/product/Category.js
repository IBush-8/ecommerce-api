const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      maxlength: 100,
    },


    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },


    description: {
      type: String,
      maxlength: 500,
    },


    image: {
      type: String,
      default: null,
    },


    parent: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },


    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);


categorySchema.index({
  name: "text",
  description: "text",
});


module.exports = mongoose.model(
  "Category",
  categorySchema
);
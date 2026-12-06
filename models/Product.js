const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    stallId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stall",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    isNegotiable: {
      type: Boolean,
      default: false,
    },
    stock: {
      type: Number,
      default: 1,
    },
    parcelSize: {
      type: String,
      enum: ["small", "medium", "heavy"],
      default: "small",
    },
    imageUrls: {
      type: [String],
      default: [],
    },
    videoReelUrl: {
      type: String,
      default: "",
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
const mongoose = require("mongoose");

const StallSchema = new mongoose.Schema(
  {
    shopName: {
      type: String,
      required: true,
      trim: true,
    },
    market: {
      type: String,
      required: true,
      trim: true,
    },
    stallIdentifier: {
      type: String,
      required: true,
      trim: true,
    },
    landmark: {
      type: String,
      required: true,
      trim: true,
    },
    whatsappPhone: {
      type: String,
      required: true,
      trim: true,
    },
    nin: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    stallPhotoUrl: {
      type: String,
      default: "",
    },
    allocationDocUrl: {
      type: String,
      default: "",
    },
    isVerified: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

StallSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Stall", StallSchema);
const mongoose = require('mongoose');

const stallSchema = new mongoose.Schema(
  {
    shopName: {
      type: String,
      required: [true, 'Shop name is required'],
      trim: true,
    },
    ownerName: {
      type: String,
      required: [true, 'Owner name is required'],
      trim: true,
    },
    market: {
      type: String,
      required: [true, 'Market location is required'],
      enum: [
        'Bodija Market',
        'Gbagi Market',
        'Dugbe Market',
        'Alesinloye Market',
        'Challenge Market',
        'Oje Market',
      ],
    },
    stallAddress: {
      type: String,
      required: [true, 'Stall number or line location is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone/WhatsApp number is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Main category is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    mediaUrl: {
      type: String,
      default: '',
    },
    mediaType: {
      type: String,
      enum: ['image', 'video', 'none'],
      default: 'none',
    },
    mediaPublicId: {
      type: String,
      default: '',
    },
    isVerified: {
      type: Boolean,
      default: false,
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

module.exports = mongoose.model('Stall', stallSchema);
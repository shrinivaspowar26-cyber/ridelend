const mongoose = require('mongoose');

const VEHICLE_TYPES = ['car', 'bike', 'scooter', 'bicycle', 'van', 'truck'];

const vehicleSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Owner is required']
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
      maxlength: [50, 'Brand cannot exceed 50 characters']
    },
    model: {
      type: String,
      required: [true, 'Model is required'],
      trim: true,
      maxlength: [50, 'Model cannot exceed 50 characters']
    },
    vehicleType: {
      type: String,
      required: [true, 'Vehicle type is required'],
      enum: {
        values: VEHICLE_TYPES,
        message: `Vehicle type must be one of: ${VEHICLE_TYPES.join(', ')}`
      }
    },
    pricePerDay: {
      type: Number,
      required: [true, 'Price per day (₹) is required'],
      min: [1, 'Price must be at least ₹1'],
      validate: {
        validator: Number.isFinite,
        message: 'Price per day must be a finite number'
      }
    },
    imageUrls: {
      type: [String],
      default: []
    },
    isVerified: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

// Compound index: efficient queries filtering by owner + type
vehicleSchema.index({ owner: 1, vehicleType: 1 });
vehicleSchema.index({ isVerified: 1, pricePerDay: 1 });

module.exports = mongoose.model('Vehicle', vehicleSchema);

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required']
    },
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: [true, 'Vehicle is required']
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required']
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required']
    },
    totalAmount: {
      type: Number,
      required: [true, 'Total amount (₹) is required'],
      min: [0, 'Total amount cannot be negative'],
      validate: {
        validator: Number.isFinite,
        message: 'Total amount must be a finite number'
      }
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'confirmed', 'active', 'completed', 'cancelled'],
        message: 'Invalid booking status'
      },
      default: 'pending'
    },
    paymentStatus: {
      type: String,
      enum: {
        values: ['unpaid', 'paid', 'refunded'],
        message: 'Invalid payment status'
      },
      default: 'unpaid'
    }
  },
  { timestamps: true }
);

// Enforce endDate > startDate at schema level
bookingSchema.pre('save', function (next) {
  if (this.endDate <= this.startDate) {
    return next(new Error('endDate must be after startDate'));
  }
  next();
});

// Fast lookups: user bookings, vehicle booking history
bookingSchema.index({ user: 1, status: 1 });
bookingSchema.index({ vehicle: 1, startDate: 1, endDate: 1 });

module.exports = mongoose.model('Booking', bookingSchema);

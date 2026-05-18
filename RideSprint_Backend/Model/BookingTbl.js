const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
    maxlength: 100
  },

  userName: {
    type: String,
    required: true,
    maxlength: 100
  },

  phone: {
    type: String,
    required: true,
    maxlength: 15
  },

  VehicleId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },

  vehicleName: {
    type: String,
    required: true
  },

  PricePerDay: {
    type: Number,
    required: true
  },

  FromDate: {
    type: Date,
    required: true
  },

  ToDate: {
    type: Date,
    required: true
  },

  message: {
    type: String,
    maxlength: 255
  },
  TotalAmount: {
  type: Number,
  required: true
},

  Status: {
    type: Number,
    default: 0
  },

  PostingDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Booking", bookingSchema);
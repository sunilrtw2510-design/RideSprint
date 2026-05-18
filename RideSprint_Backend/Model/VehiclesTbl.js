const { default: mongoose } = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  VehiclesTitle: {
    type: String,
    required: true
  },
  VehiclesBrand: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Brand"
  },
  VehiclesOverview: {
    type: String
  },
  PricePerDay: {
    type: Number,
    required: true
  },
  FuelType: {
    type: String
  },
  ModelYear: {
    type: Number
  },
  SeatingCapacity: {
    type: Number
  },
  Vimage1: String,
  Vimage2: String,
  Vimage3: String,
  Vimage4: String,
  Vimage5: String,

  AirConditioner: { type: Boolean, default: false },
  PowerDoorLocks: { type: Boolean, default: false },
  AntiLockBrakingSystem: { type: Boolean, default: false },
  BrakeAssist: { type: Boolean, default: false },
  PowerSteering: { type: Boolean, default: false },
  DriverAirbag: { type: Boolean, default: false },
  PassengerAirbag: { type: Boolean, default: false },
  PowerWindows: { type: Boolean, default: false },
  CDPlayer: { type: Boolean, default: false },
  CentralLocking: { type: Boolean, default: false },
  CrashSensor: { type: Boolean, default: false },
  LeatherSeats: { type: Boolean, default: false },

  RegDate: {
    type: Date,
    default: Date.now
  },
  UpdationDate: {
    type: Date
  },
  available: {
  type: Boolean,
  default: true
}
});

module.exports = mongoose.model("Vehicle", vehicleSchema);
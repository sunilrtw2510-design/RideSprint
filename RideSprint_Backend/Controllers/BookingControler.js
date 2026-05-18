const mongoose = require("mongoose"); 
const Booking = require("../Model/BookingTbl");
const Vehicle = require("../Model/VehiclesTbl");

// CREATE Booking
exports.createBooking = async (req, res) => {
  try {
    const { VehicleId, FromDate, ToDate, userEmail } = req.body;

    const vehicle = await Vehicle.findById(VehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    const from = new Date(FromDate);
    const to = new Date(ToDate);

    // Invalid date
    if (from >= to) {
      return res.status(400).json({ message: "Invalid date range" });
    }

    // DATE CONFLICT (IMPORTANT )
    const existingBooking = await Booking.findOne({
      VehicleId,
      Status: { $in: [0, 1] },
      FromDate: { $lte: to },
      ToDate: { $gte: from }
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Vehicle already booked for selected dates"
      });
    }

    // SAME USER ACTIVE BOOKING
   const userActiveBooking = await Booking.findOne({
  userEmail,
  VehicleId, // IMPORTANT
  Status: { $in: [0, 1] }
});

    if (userActiveBooking) {
      return res.status(400).json({
        message: "You already have an active booking"
      });
    }

    // PRICE CALCULATION
    const days = Math.max(
      1,
      Math.ceil((to - from) / (1000 * 60 * 60 * 24))
    );

    const totalAmount = days * vehicle.PricePerDay;

    // CREATE BOOKING
    const booking = await Booking.create({
      ...req.body,
      vehicleName: vehicle.VehiclesTitle,
      PricePerDay: vehicle.PricePerDay,
      TotalAmount: totalAmount,
      Status: 0 // Pending
    });

    res.status(201).json(booking);

  } catch (error) {
    console.error("Booking Error:", error);
    res.status(500).json({ error: error.message });
  }
};
// GET All Bookings
exports.getBookings = async (req, res) => {
  try {
    const email = req.query.email;

    const filter = email ? { userEmail: email } : {};

    const bookings = await Booking.find(filter);

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET Single Booking
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("VehicleId");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE Booking
exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE Booking
exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CONFIRM BOOKING
exports.confirmBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.Status = 1;
    await booking.save();

    res.status(200).json({ message: "Booking confirmed" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CANCEL BOOKING
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.Status = 2;
    await booking.save();

    res.status(200).json({ message: "Booking cancelled" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// COMPLETE BOOKING
exports.completeBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.Status = 3;
    await booking.save();

    res.status(200).json({ message: "Booking completed" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.checkBookingStatus = async (req, res) => {
  try {
    const { userEmail, vehicleId } = req.query;

    if (!vehicleId) {
      return res.status(400).json({
        message: "vehicleId required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(vehicleId)) {
      return res.status(400).json({ message: "Invalid vehicleId" });
    }

    const today = new Date();

    let userBooking = null;
    if (userEmail) {
      userBooking = await Booking.findOne({
        userEmail,
        VehicleId: vehicleId,
        Status: { $in: [0, 1] },
        ToDate: { $gte: today }
      });
    }

    const vehicleBooking = await Booking.findOne({
      VehicleId: vehicleId,
      Status: { $in: [0, 1] },
      ToDate: { $gte: today }
    });

    res.status(200).json({
      userHasBooking: !!userBooking,
      vehicleBooked: !!vehicleBooking
    });

  } catch (error) {
    console.error("Check Booking Error:", error);
    res.status(500).json({ error: error.message });
  }
};


exports.getRevenueAndBookings = async (req, res) => {
  try {
    const [totalBookings, revenueData] = await Promise.all([

      // 📊 Total Bookings
      Booking.countDocuments(),

      // 💰 Total Revenue
      Booking.aggregate([
        {
          $match: { Status: { $in: [1, 3] } } // confirmed + completed
        },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: "$TotalAmount" }
          }
        }
      ])
    ]);

    const totalRevenue =
      revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    res.status(200).json({
      totalBookings,
      totalRevenue
    });

  } catch (error) {
    console.error("Stats Error:", error);
    res.status(500).json({ error: error.message });
  }
};
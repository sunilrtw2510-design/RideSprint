const express = require("express");
const router = express.Router();
const bookingController = require("../Controllers/BookingControler");

// CREATE
router.post("/", bookingController.createBooking);

// ✅ CANCEL
router.put("/cancel/:id", bookingController.cancelBooking);

// ✅ CONFIRM
router.put("/confirm/:id", bookingController.confirmBooking);

// READ ALL
router.get("/", bookingController.getBookings);

// ✅ CHECK BOOKING STATUS
router.get("/check", bookingController.checkBookingStatus);

// REVENUE
router.get("/stats", bookingController.getRevenueAndBookings);

// READ SINGLE
router.get("/:id", bookingController.getBookingById);

// UPDATE
router.put("/:id", bookingController.updateBooking);

// DELETE
router.delete("/:id", bookingController.deleteBooking);

// ✅ COMPLETE
router.put("/complete/:id", bookingController.completeBooking);


module.exports = router;
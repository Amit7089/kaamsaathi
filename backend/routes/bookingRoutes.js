
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getCustomerBookings,
  getProviderBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

// Customer Routes
router.post("/", protect, createBooking);
router.get("/customer", protect, getCustomerBookings);

// Provider Routes
router.get("/provider", protect, getProviderBookings);

// Update Booking Status
router.patch("/:id/status", protect, updateBookingStatus);

module.exports = router;

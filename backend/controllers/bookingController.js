
const Booking = require("../models/Booking");
const User = require("../models/User");
const Notification = require("../models/Notification");

// Create Notification Helper
const sendNotification = async ({
  recipient,
  sender,
  title,
  message,
  type,
  booking,
}) => {
  try {
    await Notification.create({
      recipient,
      sender,
      title,
      message,
      type,
      booking,
    });
  } catch (error) {
    // Notification failure should not break the booking operation
    console.error("Notification Creation Error:", error);
  }
};

// Create Booking - Customer
const createBooking = async (req, res) => {
  try {
    const customerId = req.user?._id || req.user?.id;

    if (!customerId || req.user.role !== "customer") {
      return res.status(403).json({
        success: false,
        message: "Only customers can create bookings.",
      });
    }

    const {
      providerId,
      bookingDate,
      bookingTime,
      village,
      problemDescription,
    } = req.body;

    if (
      !providerId ||
      !bookingDate ||
      !bookingTime ||
      !village ||
      !problemDescription
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required booking details.",
      });
    }

    if (
      typeof problemDescription !== "string" ||
      problemDescription.trim().length < 10
    ) {
      return res.status(400).json({
        success: false,
        message: "Problem description must be at least 10 characters.",
      });
    }

    if (
      typeof bookingTime !== "string" ||
      !/^\d{2}:\d{2}$/.test(bookingTime)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid booking time.",
      });
    }

    const date = new Date(bookingDate);

    if (Number.isNaN(date.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking date.",
      });
    }

    const provider = await User.findOne({
      _id: providerId,
      role: "provider",
      isVerified: true,
      verificationStatus: "verified",
      isBlocked: false,
    });

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Verified service provider not found.",
      });
    }

    const booking = await Booking.create({
      customer: customerId,
      provider: provider._id,
      service: provider.service,
      village: village.trim(),
      bookingDate: date,
      bookingTime: bookingTime.trim(),
      problemDescription: problemDescription.trim(),
      price: provider.startingPrice || 0,
    });

    // Notify Provider About New Booking - Hindi
    await sendNotification({
      recipient: provider._id,
      sender: customerId,
      title: "नई बुकिंग मिली है",
      message: `आपको ${provider.service} की नई बुकिंग मिली है। कृपया बुकिंग की जानकारी देखकर अनुरोध स्वीकार या अस्वीकार करें।`,
      type: "new_booking",
      booking: booking._id,
    });

    return res.status(201).json({
      success: true,
      message: "Booking request submitted successfully!",
      booking,
    });
  } catch (error) {
    console.error("Create Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create booking.",
    });
  }
};

// Get Customer Bookings
const getCustomerBookings = async (req, res) => {
  try {
    const customerId = req.user?._id || req.user?.id;

    if (!customerId || req.user.role !== "customer") {
      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }

    const bookings = await Booking.find({
      customer: customerId,
    })
      .populate("provider", "name mobile service village")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get Customer Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch customer bookings.",
    });
  }
};

// Get Provider Bookings
const getProviderBookings = async (req, res) => {
  try {
    const providerId = req.user?._id || req.user?.id;

    if (!providerId || req.user.role !== "provider") {
      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }

    const bookings = await Booking.find({
      provider: providerId,
    })
      .populate("customer", "name mobile")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get Provider Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch provider bookings.",
    });
  }
};

// Update Booking Status - Provider / Customer
const updateBookingStatus = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;
    const { status } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first.",
      });
    }

    const allowedStatuses =
      req.user.role === "provider"
        ? ["accepted", "rejected", "completed"]
        : req.user.role === "customer"
        ? ["cancelled"]
        : [];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status update.",
      });
    }

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (
      req.user.role === "provider" &&
      booking.provider.toString() !== userId.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this booking.",
      });
    }

    if (
      req.user.role === "customer" &&
      booking.customer.toString() !== userId.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this booking.",
      });
    }

    if (booking.status !== "pending" && status !== "completed") {
      return res.status(400).json({
        success: false,
        message: "This booking can no longer be updated.",
      });
    }

    if (status === "completed" && booking.status !== "accepted") {
      return res.status(400).json({
        success: false,
        message: "Only accepted bookings can be completed.",
      });
    }

    booking.status = status;
    await booking.save();

    // Hindi Notification Details
    let notificationData = null;

    if (status === "accepted") {
      notificationData = {
        recipient: booking.customer,
        title: "बुकिंग स्वीकार कर ली गई",
        message:
          "अच्छी खबर! आपकी सर्विस बुकिंग प्रोवाइडर द्वारा स्वीकार कर ली गई है।",
        type: "booking_accepted",
      };
    } else if (status === "rejected") {
      notificationData = {
        recipient: booking.customer,
        title: "बुकिंग अस्वीकार कर दी गई",
        message:
          "क्षमा करें! आपकी सर्विस बुकिंग प्रोवाइडर द्वारा अस्वीकार कर दी गई है। आप किसी दूसरे प्रोवाइडर से बुकिंग कर सकते हैं।",
        type: "booking_rejected",
      };
    } else if (status === "completed") {
      notificationData = {
        recipient: booking.customer,
        title: "काम पूरा हो गया",
        message:
          "आपकी बुक की गई सर्विस पूरी हो गई है। हमारी सेवा का उपयोग करने के लिए धन्यवाद!",
        type: "booking_completed",
      };
    } else if (status === "cancelled") {
      notificationData = {
        recipient: booking.provider,
        title: "बुकिंग रद्द कर दी गई",
        message:
          "ग्राहक ने अपनी बुकिंग रद्द कर दी है। कृपया अपनी बुकिंग सूची में जानकारी देखें।",
        type: "booking_cancelled",
      };
    }

    // Send Automatic Hindi Notification
    if (notificationData) {
      await sendNotification({
        ...notificationData,
        sender: userId,
        booking: booking._id,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking status updated successfully.",
      booking,
    });
  } catch (error) {
    console.error("Update Booking Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update booking status.",
    });
  }
};

module.exports = {
  createBooking,
  getCustomerBookings,
  getProviderBookings,
  updateBookingStatus,
};

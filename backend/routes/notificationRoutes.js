
const express = require("express");
const router = express.Router();

const {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
} = require("../controllers/notificationController");

const { protect } = require("../middleware/authMiddleware");

// Get All Notifications
router.get("/", protect, getNotifications);

// Mark All Notifications as Read
router.patch("/read-all", protect, markAllNotificationsAsRead);

// Mark Single Notification as Read
router.patch("/:id/read", protect, markNotificationAsRead);

// Delete Single Notification
router.delete("/:id", protect, deleteNotification);

module.exports = router;

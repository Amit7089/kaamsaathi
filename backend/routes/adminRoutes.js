
const express = require("express");
const router = express.Router();

const {
  loginAdmin,
  getAdminStats,
  getAdminUsers,
  updateUserStatus,
  deleteAdminUser,
  getAdminProviders,
  updateProviderVerification,
  updateProviderBlockStatus,
  getAdminBookings,
  updateAdminBookingStatus,
  getAdminSettings,
  updateAdminSettings,
  updateAdminProfile,
  changeAdminPassword,
} = require("../controllers/adminController");

const { protectAdmin } = require("../middleware/adminAuthMiddleware");

// ADMIN LOGIN
router.post("/login", loginAdmin);

// VERIFY ADMIN
router.get("/me", protectAdmin, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Admin authenticated successfully.",
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      mobile: req.admin.mobile || "",
      role: "admin",
    },
  });
});

// DASHBOARD
router.get("/stats", protectAdmin, getAdminStats);

// USERS
router.get("/users", protectAdmin, getAdminUsers);
router.patch("/users/:id/status", protectAdmin, updateUserStatus);
router.delete("/users/:id", protectAdmin, deleteAdminUser);

// PROVIDERS
router.get("/providers", protectAdmin, getAdminProviders);
router.patch("/providers/:id/verification", protectAdmin, updateProviderVerification);
router.patch("/providers/:id/status", protectAdmin, updateProviderBlockStatus);

// BOOKINGS
router.get("/bookings", protectAdmin, getAdminBookings);
router.patch("/bookings/:id/status", protectAdmin, updateAdminBookingStatus);

// WEBSITE SETTINGS
router.get("/settings", protectAdmin, getAdminSettings);
router.patch("/settings", protectAdmin, updateAdminSettings);

// ADMIN PROFILE
router.patch("/profile", protectAdmin, updateAdminProfile);

// CHANGE PASSWORD
router.patch("/change-password", protectAdmin, changeAdminPassword);

module.exports = router;

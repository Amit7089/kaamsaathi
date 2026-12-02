
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const {
  updateCustomerProfile,
  updateProviderProfile,
} = require("../controllers/profileController");

const { protect } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

// Get Logged-in User
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "User authenticated successfully",
    user: req.user,
  });
});

// Update Customer Profile
router.patch("/profile", protect, updateCustomerProfile);

// Update Provider Profile
router.patch("/provider-profile", protect, updateProviderProfile);

module.exports = router;

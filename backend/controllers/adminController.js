
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Admin = require("../models/Admin");
const User = require("../models/User");
const Booking = require("../models/Booking");
const AdminSettings = require("../models/AdminSettings");


// ADMIN LOGIN
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin email or password.",
      });
    }

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      success: true,
      message: "Admin login successful!",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: "admin",
      },
    });
  } catch (error) {
    console.error("Admin Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during admin login.",
    });
  }
};

// DASHBOARD STATISTICS
// DASHBOARD STATISTICS - LIVE MONGODB DATA
const getAdminStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalCustomers,
      totalProviders,
      totalBookings,
      pendingBookings,
      acceptedBookings,
      completedBookings,
      rejectedBookings,
      cancelledBookings,
      pendingProviders,
      verifiedProviders,
      completedValue,
      monthlyActivity,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "customer" }),
      User.countDocuments({ role: "provider" }),

      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.countDocuments({ status: "accepted" }),
      Booking.countDocuments({ status: "completed" }),
      Booking.countDocuments({ status: "rejected" }),
      Booking.countDocuments({ status: "cancelled" }),

      User.countDocuments({
        role: "provider",
        verificationStatus: "pending",
      }),

      User.countDocuments({
        role: "provider",
        verificationStatus: "verified",
      }),

      Booking.aggregate([
        { $match: { status: "completed" } },
        {
          $group: {
            _id: null,
            total: { $sum: "$price" },
          },
        },
      ]),

      Booking.aggregate([
        {
          $match: {
            createdAt: {
              $gte: new Date(
                new Date().getFullYear(),
                new Date().getMonth() - 11,
                1
              ),
            },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            total: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]),
    ]);

    const monthlyBookings = [];

    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setDate(1);
      date.setHours(0, 0, 0, 0);
      date.setMonth(date.getMonth() - i);

      const year = date.getFullYear();
      const month = date.getMonth() + 1;

      const found = monthlyActivity.find(
        (item) =>
          item._id.year === year &&
          item._id.month === month
      );

      monthlyBookings.push({
        month: date.toLocaleString("en-IN", {
          month: "short",
        }),
        total: found ? found.total : 0,
      });
    }

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalCustomers,
        totalProviders,
        totalBookings,
        pendingBookings,
        acceptedBookings,
        completedBookings,
        rejectedBookings,
        cancelledBookings,
        pendingProviders,
        verifiedProviders,
        completedBookingValue: completedValue[0]?.total || 0,
        monthlyBookings,
      },
    });
  } catch (error) {
    console.error("Admin Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics.",
    });
  }
};

// GET ALL USERS
const getAdminUsers = async (req, res) => {
  try {
    const { search, role, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchRegex = new RegExp(escaped, "i");

      filter.$or = [
        { name: searchRegex },
        { mobile: searchRegex },
      ];
    }

    if (role && ["customer", "provider"].includes(role)) {
      filter.role = role;
    }

    if (status === "blocked") {
      filter.isBlocked = true;
    } else if (status === "active") {
      filter.isBlocked = false;
    }

    const users = await User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: users.length,
      users,
    });
  } catch (error) {
    console.error("Get Admin Users Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch users.",
    });
  }
};

// BLOCK / UNBLOCK USER
const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isBlocked } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid User ID.",
      });
    }

    if (typeof isBlocked !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Valid account status is required.",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    user.isBlocked = isBlocked;
    await user.save();

    return res.status(200).json({
      success: true,
      message: isBlocked
        ? "User blocked successfully."
        : "User unblocked successfully.",
      user: {
        _id: user._id,
        name: user.name,
        mobile: user.mobile,
        role: user.role,
        isBlocked: user.isBlocked,
      },
    });
  } catch (error) {
    console.error("Update User Status Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update user status.",
    });
  }
};

// DELETE USER
const deleteAdminUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid User ID.",
      });
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully.",
      deletedUserId: id,
    });
  } catch (error) {
    console.error("Delete User Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to delete user.",
    });
  }
};

// GET ALL SERVICE PROVIDERS
const getAdminProviders = async (req, res) => {
  try {
    const providers = await User.find({ role: "provider" })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: providers.length,
      providers,
    });
  } catch (error) {
    console.error("Get Providers Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch service providers.",
    });
  }
};

// VERIFY / REJECT PROVIDER
const updateProviderVerification = async (req, res) => {
  try {
    const { id } = req.params;
    const { verificationStatus } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Provider ID.",
      });
    }

    if (!["verified", "rejected", "pending"].includes(verificationStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification status.",
      });
    }

    const provider = await User.findOne({
      _id: id,
      role: "provider",
    });

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Service provider not found.",
      });
    }

    provider.verificationStatus = verificationStatus;
    provider.isVerified = verificationStatus === "verified";

    await provider.save();

    return res.status(200).json({
      success: true,
      message:
        verificationStatus === "verified"
          ? "Provider verified successfully."
          : verificationStatus === "rejected"
          ? "Provider rejected successfully."
          : "Provider moved to pending.",
      provider: {
        _id: provider._id,
        name: provider.name,
        verificationStatus: provider.verificationStatus,
        isVerified: provider.isVerified,
        isBlocked: provider.isBlocked,
      },
    });
  } catch (error) {
    console.error("Provider Verification Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update provider verification.",
    });
  }
};

// BLOCK / UNBLOCK PROVIDER
const updateProviderBlockStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isBlocked } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Provider ID.",
      });
    }

    if (typeof isBlocked !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Valid block status is required.",
      });
    }

    const provider = await User.findOne({
      _id: id,
      role: "provider",
    });

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Service provider not found.",
      });
    }

    provider.isBlocked = isBlocked;
    await provider.save();

    return res.status(200).json({
      success: true,
      message: isBlocked
        ? "Provider blocked successfully."
        : "Provider unblocked successfully.",
      provider: {
        _id: provider._id,
        name: provider.name,
        isBlocked: provider.isBlocked,
        verificationStatus: provider.verificationStatus,
      },
    });
  } catch (error) {
    console.error("Provider Block Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update provider block status.",
    });
  }
};

// GET ALL BOOKINGS FOR ADMIN
const getAdminBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customer", "name mobile village")
      .populate("provider", "name mobile service village")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get Admin Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch bookings.",
    });
  }
};

const updateAdminBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "accepted",
      "rejected",
      "completed",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status.",
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )
      .populate("customer", "name mobile village")
      .populate("provider", "name mobile service village");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking status updated successfully.",
      booking,
    });
  } catch (error) {
    console.error("Admin Update Booking Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update booking status.",
    });
  }
};
// ======================================
// GET ADMIN SETTINGS
// ======================================
const getAdminSettings = async (req, res) => {
  try {
    let settings = await AdminSettings.findOne();

    if (!settings) {
      settings = await AdminSettings.create({});
    }

    return res.status(200).json({
      success: true,
      settings,
    });
  } catch (error) {
    console.error("Get Admin Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch admin settings.",
    });
  }
};


// ======================================
// UPDATE ADMIN SETTINGS
// ======================================

const updateAdminSettings = async (req, res) => {
  try {
    const {
      websiteName,
      tagline,
      supportEmail,
      supportMobile,
      maintenance,
      notifications,
      revenueSettings,
    } = req.body;

    const updateData = {};

    // Website Settings
    if (websiteName !== undefined) {
      if (!websiteName.trim()) {
        return res.status(400).json({
          success: false,
          message: "Website name is required.",
        });
      }
      updateData.websiteName = websiteName.trim();
    }

    if (tagline !== undefined) {
      updateData.tagline = tagline.trim();
    }

    if (supportEmail !== undefined) {
      if (
        supportEmail &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supportEmail)
      ) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid support email.",
        });
      }
      updateData.supportEmail = supportEmail.trim().toLowerCase();
    }

    if (supportMobile !== undefined) {
      updateData.supportMobile = supportMobile.trim();
    }

    if (maintenance !== undefined) {
      if (typeof maintenance !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "Invalid maintenance setting.",
        });
      }
      updateData.maintenance = maintenance;
    }

    // Notification Settings
    if (notifications !== undefined) {
      if (
        !notifications ||
        typeof notifications !== "object" ||
        Array.isArray(notifications)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid notification preferences.",
        });
      }

      const allowedKeys = [
        "newBooking",
        "newUser",
        "newProvider",
        "emailNotification",
      ];

      for (const key of allowedKeys) {
        if (
          notifications[key] !== undefined &&
          typeof notifications[key] !== "boolean"
        ) {
          return res.status(400).json({
            success: false,
            message: `Invalid notification value: ${key}`,
          });
        }

        if (notifications[key] !== undefined) {
          updateData[`notifications.${key}`] = notifications[key];
        }
      }
    }

    // Revenue Settings
    if (revenueSettings !== undefined) {
      if (
        !revenueSettings ||
        typeof revenueSettings !== "object" ||
        Array.isArray(revenueSettings)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid revenue settings.",
        });
      }

      // Revenue Mode
      if (revenueSettings.mode !== undefined) {
        if (!["demo", "live"].includes(revenueSettings.mode)) {
          return res.status(400).json({
            success: false,
            message: "Invalid revenue mode.",
          });
        }

        updateData["revenueSettings.mode"] = revenueSettings.mode;
      }

      // Commission Settings
      if (revenueSettings.commission !== undefined) {
        const commission = revenueSettings.commission;

        if (
          !commission ||
          typeof commission !== "object" ||
          Array.isArray(commission)
        ) {
          return res.status(400).json({
            success: false,
            message: "Invalid commission settings.",
          });
        }

        if (commission.enabled !== undefined) {
          if (typeof commission.enabled !== "boolean") {
            return res.status(400).json({
              success: false,
              message: "Invalid commission status.",
            });
          }

          updateData["revenueSettings.commission.enabled"] =
            commission.enabled;
        }

        if (commission.rate !== undefined) {
          const rate = Number(commission.rate);

          if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
            return res.status(400).json({
              success: false,
              message: "Commission rate must be between 0 and 100.",
            });
          }

          updateData["revenueSettings.commission.rate"] = rate;
        }
      }

      // Premium Plan Settings
      if (revenueSettings.premiumPlan !== undefined) {
        const plan = revenueSettings.premiumPlan;

        if (
          !plan ||
          typeof plan !== "object" ||
          Array.isArray(plan)
        ) {
          return res.status(400).json({
            success: false,
            message: "Invalid premium plan settings.",
          });
        }

        if (plan.enabled !== undefined) {
          if (typeof plan.enabled !== "boolean") {
            return res.status(400).json({
              success: false,
              message: "Invalid premium plan status.",
            });
          }

          updateData["revenueSettings.premiumPlan.enabled"] =
            plan.enabled;
        }

        if (plan.price !== undefined) {
          const price = Number(plan.price);

          if (!Number.isFinite(price) || price < 0) {
            return res.status(400).json({
              success: false,
              message: "Premium price cannot be negative.",
            });
          }

          updateData["revenueSettings.premiumPlan.price"] = price;
        }

        if (plan.duration !== undefined) {
          const duration = Number(plan.duration);

          if (
            !Number.isInteger(duration) ||
            duration < 1
          ) {
            return res.status(400).json({
              success: false,
              message: "Premium duration must be at least 1 day.",
            });
          }

          updateData["revenueSettings.premiumPlan.duration"] =
            duration;
        }
      }

      // Featured Listing Settings
      if (revenueSettings.featuredPlan !== undefined) {
        const plan = revenueSettings.featuredPlan;

        if (
          !plan ||
          typeof plan !== "object" ||
          Array.isArray(plan)
        ) {
          return res.status(400).json({
            success: false,
            message: "Invalid featured listing settings.",
          });
        }

        if (plan.enabled !== undefined) {
          if (typeof plan.enabled !== "boolean") {
            return res.status(400).json({
              success: false,
              message: "Invalid featured listing status.",
            });
          }

          updateData["revenueSettings.featuredPlan.enabled"] =
            plan.enabled;
        }

        if (plan.price !== undefined) {
          const price = Number(plan.price);

          if (!Number.isFinite(price) || price < 0) {
            return res.status(400).json({
              success: false,
              message: "Featured listing price cannot be negative.",
            });
          }

          updateData["revenueSettings.featuredPlan.price"] = price;
        }

        if (plan.duration !== undefined) {
          const duration = Number(plan.duration);

          if (
            !Number.isInteger(duration) ||
            duration < 1
          ) {
            return res.status(400).json({
              success: false,
              message: "Featured listing duration must be at least 1 day.",
            });
          }

          updateData["revenueSettings.featuredPlan.duration"] =
            duration;
        }
      }
    }

    const settings = await AdminSettings.findOneAndUpdate(
      {},
      { $set: updateData },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Settings saved successfully.",
      settings,
    });
  } catch (error) {
    console.error("Update Admin Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save admin settings.",
    });
  }
};


// ======================================
// UPDATE ADMIN PROFILE
// ======================================
const updateAdminProfile = async (req, res) => {
  try {
    const { name, email, mobile } = req.body;

    const admin = await Admin.findById(req.admin._id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin account not found.",
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Admin name is required.",
        });
      }
      admin.name = name.trim();
    }

    if (email !== undefined) {
      const normalizedEmail = email.trim().toLowerCase();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid email.",
        });
      }

      const existingAdmin = await Admin.findOne({
        email: normalizedEmail,
        _id: { $ne: admin._id },
      });

      if (existingAdmin) {
        return res.status(409).json({
          success: false,
          message: "This email is already in use.",
        });
      }

      admin.email = normalizedEmail;
    }

    if (mobile !== undefined) {
      admin.mobile = mobile.trim();
    }

    await admin.save();

    return res.status(200).json({
      success: true,
      message: "Admin profile updated successfully.",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        mobile: admin.mobile,
        role: "admin",
      },
    });
  } catch (error) {
    console.error("Update Admin Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update admin profile.",
    });
  }
};


// ======================================
// CHANGE ADMIN PASSWORD
// ======================================
const changeAdminPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All password fields are required.",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 8 characters.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password do not match.",
      });
    }

    const admin = await Admin.findById(req.admin._id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin account not found.",
      });
    }

    const isPasswordCorrect = await admin.comparePassword(currentPassword);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect.",
      });
    }

    admin.password = newPassword;
    await admin.save();

    return res.status(200).json({
      success: true,
      message: "Admin password changed successfully. Please login again.",
    });
  } catch (error) {
    console.error("Change Admin Password Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to change admin password.",
    });
  }
};
module.exports = {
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
};

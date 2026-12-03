
const mongoose = require("mongoose");

const adminSettingsSchema = new mongoose.Schema(
  {
    // Website Settings
    websiteName: {
      type: String,
      default: "KaamSaathi",
      trim: true,
    },

    tagline: {
      type: String,
      default: "काम आपका, साथी हमारा!",
      trim: true,
    },

    supportEmail: {
      type: String,
      default: "support@kaamsaathi.in",
      trim: true,
      lowercase: true,
    },

    supportMobile: {
      type: String,
      default: "",
      trim: true,
    },

    maintenance: {
      type: Boolean,
      default: false,
    },

    // Notification Settings
    notifications: {
      newBooking: { type: Boolean, default: true },
      newUser: { type: Boolean, default: true },
      newProvider: { type: Boolean, default: true },
      emailNotification: { type: Boolean, default: true },
    },

    // Revenue Management Settings
    revenueSettings: {
      mode: {
        type: String,
        enum: ["demo", "live"],
        default: "demo",
      },

      currency: {
        type: String,
        default: "INR",
      },

      // Booking Commission
      commission: {
        enabled: {
          type: Boolean,
          default: false,
        },
        rate: {
          type: Number,
          default: 5,
          min: 0,
          max: 100,
        },
      },

      // Premium Membership
      premiumPlan: {
        enabled: {
          type: Boolean,
          default: false,
        },
        name: {
          type: String,
          default: "Premium",
        },
        price: {
          type: Number,
          default: 199,
          min: 0,
        },
        duration: {
          type: Number,
          default: 30,
          min: 1,
        },
      },

      // Featured Provider Listing
      featuredPlan: {
        enabled: {
          type: Boolean,
          default: false,
        },
        name: {
          type: String,
          default: "Featured Listing",
        },
        price: {
          type: Number,
          default: 99,
          min: 0,
        },
        duration: {
          type: Number,
          default: 7,
          min: 1,
        },
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("AdminSettings", adminSettingsSchema);

const mongoose = require("mongoose");

const adminSettingsSchema = new mongoose.Schema(
  {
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
    notifications: {
      newBooking: { type: Boolean, default: true },
      newUser: { type: Boolean, default: true },
      newProvider: { type: Boolean, default: true },
      emailNotification: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AdminSettings", adminSettingsSchema);
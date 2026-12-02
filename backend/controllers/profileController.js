
const User = require("../models/User");

// Update Customer Profile
const updateCustomerProfile = async (req, res) => {
  try {
    const { name, mobile, village } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof mobile !== "string" ||
      !mobile.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "नाम और मोबाइल नंबर जरूरी हैं।",
      });
    }

    if (!/^[0-9]{10}$/.test(mobile.trim())) {
      return res.status(400).json({
        success: false,
        message: "कृपया 10 अंकों का सही मोबाइल नंबर डालें।",
      });
    }

    const existingUser = await User.findOne({
      mobile: mobile.trim(),
      _id: { $ne: req.user._id },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "यह मोबाइल नंबर पहले से रजिस्टर है।",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user || user.role !== "customer") {
      return res.status(404).json({
        success: false,
        message: "Customer नहीं मिला।",
      });
    }

    user.name = name.trim();
    user.mobile = mobile.trim();
    user.village =
      typeof village === "string" ? village.trim() : "";

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Customer Profile सफलतापूर्वक अपडेट हो गई।",
      user: {
        _id: user._id,
        name: user.name,
        mobile: user.mobile,
        village: user.village,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Update Customer Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Customer Profile अपडेट नहीं हो पाई।",
    });
  }
};

// Update Provider Profile & Services
const updateProviderProfile = async (req, res) => {
  try {
    const {
      name,
      mobile,
      village,
      service,
      experience,
      startingPrice,
      description,
    } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof mobile !== "string" ||
      !mobile.trim() ||
      typeof village !== "string" ||
      !village.trim() ||
      typeof service !== "string" ||
      !service.trim() ||
      experience === undefined ||
      startingPrice === undefined ||
      typeof description !== "string" ||
      !description.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "कृपया सभी जरूरी जानकारी भरें।",
      });
    }

    if (!/^[0-9]{10}$/.test(mobile.trim())) {
      return res.status(400).json({
        success: false,
        message: "कृपया 10 अंकों का सही मोबाइल नंबर डालें।",
      });
    }

    const parsedExperience = Number(experience);
    const parsedPrice = Number(startingPrice);

    if (
      !Number.isInteger(parsedExperience) ||
      parsedExperience < 0 ||
      parsedExperience > 60
    ) {
      return res.status(400).json({
        success: false,
        message: "अनुभव 0 से 60 वर्ष के बीच होना चाहिए।",
      });
    }

    if (
      !Number.isFinite(parsedPrice) ||
      parsedPrice < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "कृपया सही शुरुआती कीमत डालें।",
      });
    }

    if (description.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: "Description कम से कम 10 अक्षरों का होना चाहिए।",
      });
    }

    const existingUser = await User.findOne({
      mobile: mobile.trim(),
      _id: { $ne: req.user._id },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "यह मोबाइल नंबर पहले से रजिस्टर है।",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user || user.role !== "provider") {
      return res.status(404).json({
        success: false,
        message: "Service Provider नहीं मिला।",
      });
    }

    // Check whether service-related information has changed
    const serviceDetailsChanged =
      user.service !== service.trim() ||
      user.village !== village.trim() ||
      user.experience !== parsedExperience ||
      user.startingPrice !== parsedPrice ||
      user.description !== description.trim();

    user.name = name.trim();
    user.mobile = mobile.trim();
    user.village = village.trim();
    user.service = service.trim();
    user.experience = parsedExperience;
    user.startingPrice = parsedPrice;
    user.description = description.trim();

    // Re-verification only when service information changes
    if (serviceDetailsChanged) {
      user.isVerified = false;
      user.verificationStatus = "pending";
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: serviceDetailsChanged
        ? "Profile अपडेट हो गई है। आपकी सर्विस की जानकारी दोबारा Verification के लिए भेज दी गई है।"
        : "Provider Profile सफलतापूर्वक अपडेट हो गई।",
      user: {
        _id: user._id,
        name: user.name,
        mobile: user.mobile,
        village: user.village,
        service: user.service,
        experience: user.experience,
        startingPrice: user.startingPrice,
        description: user.description,
        role: user.role,
        isVerified: user.isVerified,
        verificationStatus: user.verificationStatus,
      },
    });
  } catch (error) {
    console.error("Update Provider Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Provider Profile अपडेट नहीं हो पाई।",
    });
  }
};

module.exports = {
  updateCustomerProfile,
  updateProviderProfile,
};


const User = require("../models/User");

// GET VERIFIED SERVICE PROVIDERS
const getVerifiedProviders = async (req, res) => {
  try {
    const { service, village, search } = req.query;

    const filter = {
      role: "provider",
      verificationStatus: "verified",
      isVerified: true,
      isBlocked: false,
    };

    if (service && service.trim()) {
      filter.service = service.trim();
    }

    if (village && village.trim()) {
      filter.village = {
        $regex: village.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i",
      };
    }

    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchRegex = new RegExp(escaped, "i");

      filter.$or = [
        { name: searchRegex },
        { service: searchRegex },
        { village: searchRegex },
      ];
    }

    const providers = await User.find(filter)
      .select(
        "name service village experience startingPrice description isVerified verificationStatus createdAt"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: providers.length,
      providers,
    });
  } catch (error) {
    console.error("Get Verified Providers Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch service providers.",
    });
  }
};

module.exports = {
  getVerifiedProviders,
};

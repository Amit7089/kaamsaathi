
const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// User Registration
const registerUser = async (req, res) => {
  try {
    const {
      name,
      mobile,
      password,
      role,
      service,
      village,
      experience,
      startingPrice,
      description,
    } = req.body;

    // Required fields validation
    if (!name || !mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    if (name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Name must contain at least 2 characters.",
      });
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid mobile number.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    // Allowed roles
    const allowedRoles = ["customer", "provider"];
    const userRole = role || "customer";

    if (!allowedRoles.includes(userRole)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user role.",
      });
    }

    // Provider details validation
    let providerDetails = {};

    if (userRole === "provider") {
      if (
        !service ||
        !village ||
        experience === undefined ||
        startingPrice === undefined ||
        !description
      ) {
        return res.status(400).json({
          success: false,
          message: "Please fill all service provider details.",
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
          message: "Please enter valid experience.",
        });
      }

      if (
        !Number.isFinite(parsedPrice) ||
        parsedPrice < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid starting price.",
        });
      }

      if (description.trim().length < 10) {
        return res.status(400).json({
          success: false,
          message: "Service description must contain at least 10 characters.",
        });
      }

      providerDetails = {
        service: service.trim(),
        village: village.trim(),
        experience: parsedExperience,
        startingPrice: parsedPrice,
        description: description.trim(),
        verificationStatus: "pending",
        isVerified: false,
      };
    }

    // Check existing mobile number
    const existingUser = await User.findOne({ mobile });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Mobile number already registered.",
      });
    }

    // Create user
    const user = await User.create({
      name: name.trim(),
      mobile,
      password,
      role: userRole,
      ...providerDetails,
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      message: "Registration successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        mobile: user.mobile,
        role: user.role,
        service: user.service,
        village: user.village,
        experience: user.experience,
        startingPrice: user.startingPrice,
        description: user.description,
        verificationStatus: user.verificationStatus,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again.",
    });
  }
};

// User Login
const loginUser = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    if (!mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "Mobile number and password are required.",
      });
    }

    const user = await User.findOne({ mobile });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid mobile number or password.",
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid mobile number or password.",
      });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        mobile: user.mobile,
        role: user.role,
        service: user.service,
        village: user.village,
        experience: user.experience,
        startingPrice: user.startingPrice,
        description: user.description,
        verificationStatus: user.verificationStatus,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again.",
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
};

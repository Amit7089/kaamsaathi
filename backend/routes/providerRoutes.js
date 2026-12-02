
const express = require("express");
const router = express.Router();

const {
  getVerifiedProviders,
} = require("../controllers/providerController");

// Public route: Only verified and active providers
router.get("/", getVerifiedProviders);

module.exports = router;

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  getDashboardStats,
} = require("../controllers/dashboardController");

// Dashboard admin
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  getDashboardStats
);

module.exports = router;
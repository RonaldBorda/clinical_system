const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  profile,
  adminPanel,
} = require("../controllers/userController");

// Ruta protegida
router.get(
  "/profile",
  authMiddleware,
  profile
);

// Solo admin
router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("admin"),
  adminPanel
);

module.exports = router;
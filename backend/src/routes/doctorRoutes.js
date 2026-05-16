const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  createDoctor,
  getDoctors,
  getDoctorById,
} = require("../controllers/doctorController");

// Crear doctor
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createDoctor
);

// Obtener doctores
router.get(
  "/",
  authMiddleware,
  getDoctors
);

// Obtener doctor por ID
router.get(
  "/:id",
  authMiddleware,
  getDoctorById
);

module.exports = router;
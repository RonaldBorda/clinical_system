const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  createMedicalRecord,
  getMedicalRecords,
  getMedicalRecordById,
} = require("../controllers/medicalRecordController");


// Crear historial
router.post(
  "/",
  authMiddleware,
  roleMiddleware("doctor", "admin"),
  createMedicalRecord
);


// Obtener historiales
router.get(
  "/",
  authMiddleware,
  roleMiddleware("doctor", "admin"),
  getMedicalRecords
);


// Obtener historial por ID
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("doctor", "admin"),
  getMedicalRecordById
);

module.exports = router;
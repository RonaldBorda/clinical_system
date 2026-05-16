const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  createMedication,
  getMedications,
  getMedicationById,
  updateMedication,
  deleteMedication,
  lowStockMedications,
} = require("../controllers/medicationController");


// Crear medicamento
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createMedication
);


// Obtener medicamentos
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin", "doctor"),
  getMedications
);


// Obtener medicamento por ID
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "doctor"),
  getMedicationById
);


// Actualizar medicamento
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateMedication
);


// Eliminar medicamento
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteMedication
);


// Stock bajo
router.get(
  "/alerts/low-stock",
  authMiddleware,
  roleMiddleware("admin"),
  lowStockMedications
);

module.exports = router;
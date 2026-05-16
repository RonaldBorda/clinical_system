const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
} = require("../controllers/patientController");


// Crear paciente
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin", "recepcionista"),
  createPatient
);


// Obtener todos
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin", "doctor", "recepcionista"),
  getPatients
);


// Obtener por ID
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "doctor", "recepcionista"),
  getPatientById
);


// Actualizar
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "recepcionista"),
  updatePatient
);


// Eliminar
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deletePatient
);

module.exports = router;
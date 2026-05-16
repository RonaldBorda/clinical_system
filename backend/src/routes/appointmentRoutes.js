const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  deleteAppointment,
} = require("../controllers/appointmentController");


// Crear cita
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin", "recepcionista"),
  createAppointment
);


// Obtener citas
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin", "doctor", "recepcionista"),
  getAppointments
);


// Obtener cita por ID
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "doctor", "recepcionista"),
  getAppointmentById
);


// Actualizar estado
router.patch(
  "/:id/status",
  authMiddleware,
  roleMiddleware("admin", "doctor"),
  updateAppointmentStatus
);


// Eliminar cita
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteAppointment
);

module.exports = router;
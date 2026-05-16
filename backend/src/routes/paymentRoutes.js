const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  createPayment,
  getPayments,
  getPaymentById,
  updatePaymentStatus,
  financialReport,
} = require("../controllers/paymentController");

// Registrar pago
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin", "recepcionista"),
  createPayment
);

// Obtener pagos
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin", "recepcionista"),
  getPayments
);

// Obtener pago por ID
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "recepcionista"),
  getPaymentById
);

// Actualizar estado
router.patch(
  "/:id/status",
  authMiddleware,
  roleMiddleware("admin"),
  updatePaymentStatus
);

// Reporte financiero
router.get(
  "/reports/financial",
  authMiddleware,
  roleMiddleware("admin"),
  financialReport
);

module.exports = router;
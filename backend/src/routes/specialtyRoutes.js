const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  createSpecialty,
  getSpecialties,
} = require("../controllers/specialtyController");


// Crear especialidad
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createSpecialty
);


// Obtener especialidades
router.get(
  "/",
  authMiddleware,
  getSpecialties
);

module.exports = router;
const express = require("express");

const router = express.Router();

const {
  register,
  login,
} = require("../controllers/authController");

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Autenticación
 */


/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrar usuario
 *     tags: [Auth]
 *     responses:
 *       201:
 *         description: Usuario registrado
 */
// Registro
router.post("/register", register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login usuario
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Login exitoso
 */
// Login
router.post("/login", login);


module.exports = router;
const jwt = require("jsonwebtoken");
const User = require("../models/User");
// Verificar token
const authMiddleware = async (req, res, next) => {
  try {
    let token = req.headers.authorization;
    // Verificar si existe token
    if (!token) {
      return res.status(401).json({
        message: "No autorizado",
      });
    }
    // Bearer TOKEN
    token = token.split(" ")[1];
    // Verificar token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );
    // Buscar usuario
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "Usuario no encontrado",
      });
    }

    // Guardar usuario en request
    req.user = user;
    next();

  } catch (error) {

    return res.status(401).json({
      message: "Token inválido",
    });
  }
};
module.exports = authMiddleware;
const Specialty = require("../models/Specialty");
// Crear especialidad
const createSpecialty = async (req, res) => {
  try {
    const specialty = await Specialty.create(req.body);
    res.status(201).json({
      message: "Especialidad creada",
      specialty,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Obtener especialidades
const getSpecialties = async (req, res) => {
  try {
    const specialties = await Specialty.find();
    res.json(specialties);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createSpecialty,
  getSpecialties,
};
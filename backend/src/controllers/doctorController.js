const Doctor = require("../models/Doctor");


// Crear doctor
const createDoctor = async (req, res) => {

  try {

    const doctor = await Doctor.create(req.body);

    res.status(201).json({
      message: "Doctor registrado",
      doctor,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener doctores
const getDoctors = async (req, res) => {

  try {

    const doctors = await Doctor.find()
      .populate("specialty");

    res.json(doctors);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener doctor por ID
const getDoctorById = async (req, res) => {

  try {

    const doctor = await Doctor.findById(req.params.id)
      .populate("specialty");

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor no encontrado",
      });
    }

    res.json(doctor);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createDoctor,
  getDoctors,
  getDoctorById,
};
const Patient = require("../models/Patient");


// Crear paciente
const createPatient = async (req, res) => {

  try {

    const patient = await Patient.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Paciente creado",
      patient,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener todos
const getPatients = async (req, res) => {

  try {

    const patients = await Patient.find()
      .populate("createdBy", "name email");

    res.json(patients);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener por ID
const getPatientById = async (req, res) => {

  try {

    const patient = await Patient.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!patient) {
      return res.status(404).json({
        message: "Paciente no encontrado",
      });
    }

    res.json(patient);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Actualizar paciente
const updatePatient = async (req, res) => {

  try {

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!patient) {
      return res.status(404).json({
        message: "Paciente no encontrado",
      });
    }

    res.json({
      message: "Paciente actualizado",
      patient,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Eliminar paciente
const deletePatient = async (req, res) => {

  try {

    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({
        message: "Paciente no encontrado",
      });
    }

    res.json({
      message: "Paciente eliminado",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
};
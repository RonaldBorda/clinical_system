const MedicalRecord = require("../models/MedicalRecord");


// Crear historial clínico
const createMedicalRecord = async (req, res) => {

  try {

    const medicalRecord = await MedicalRecord.create(
      req.body
    );

    res.status(201).json({
      message: "Historial clínico creado",
      medicalRecord,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener todos
const getMedicalRecords = async (req, res) => {

  try {

    const records = await MedicalRecord.find()
      .populate("patient")
      .populate({
        path: "doctor",
        populate: {
          path: "specialty",
        },
      })
      .populate("appointment");

    res.json(records);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener historial por ID
const getMedicalRecordById = async (req, res) => {

  try {

    const record = await MedicalRecord.findById(
      req.params.id
    )
      .populate("patient")
      .populate({
        path: "doctor",
        populate: {
          path: "specialty",
        },
      })
      .populate("appointment");

    if (!record) {
      return res.status(404).json({
        message: "Historial no encontrado",
      });
    }

    res.json(record);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createMedicalRecord,
  getMedicalRecords,
  getMedicalRecordById,
};

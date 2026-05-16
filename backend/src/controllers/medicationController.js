const Medication = require("../models/Medication");


// Crear medicamento
const createMedication = async (req, res) => {

  try {

    const medication = await Medication.create(req.body);

    res.status(201).json({
      message: "Medicamento registrado",
      medication,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener medicamentos
const getMedications = async (req, res) => {

  try {

    const medications = await Medication.find();

    res.json(medications);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener medicamento por ID
const getMedicationById = async (req, res) => {

  try {

    const medication = await Medication.findById(
      req.params.id
    );

    if (!medication) {
      return res.status(404).json({
        message: "Medicamento no encontrado",
      });
    }

    res.json(medication);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Actualizar medicamento
const updateMedication = async (req, res) => {

  try {

    const medication = await Medication.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!medication) {
      return res.status(404).json({
        message: "Medicamento no encontrado",
      });
    }

    res.json({
      message: "Medicamento actualizado",
      medication,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Eliminar medicamento
const deleteMedication = async (req, res) => {

  try {

    const medication = await Medication.findByIdAndDelete(
      req.params.id
    );

    if (!medication) {
      return res.status(404).json({
        message: "Medicamento no encontrado",
      });
    }

    res.json({
      message: "Medicamento eliminado",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Medicamentos con stock bajo
const lowStockMedications = async (req, res) => {

  try {

    const medications = await Medication.find({
      $expr: {
        $lte: ["$stock", "$minStock"],
      },
    });

    res.json(medications);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createMedication,
  getMedications,
  getMedicationById,
  updateMedication,
  deleteMedication,
  lowStockMedications,
};
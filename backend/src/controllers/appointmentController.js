const Appointment = require("../models/Appointment");


// Crear cita
const createAppointment = async (req, res) => {

  try {

    const {
      patient,
      doctor,
      appointmentDate,
      reason,
    } = req.body;

    // Verificar si ya existe cita
    const existingAppointment = await Appointment.findOne({
      doctor,
      appointmentDate,
      status: {
        $ne: "cancelada",
      },
    });

    if (existingAppointment) {
      return res.status(400).json({
        message: "El doctor ya tiene una cita en ese horario",
      });
    }

    const appointment = await Appointment.create({
      patient,
      doctor,
      appointmentDate,
      reason,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Cita creada",
      appointment,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener citas
const getAppointments = async (req, res) => {

  try {

    const appointments = await Appointment.find()
      .populate("patient")
      .populate({
        path: "doctor",
        populate: {
          path: "specialty",
        },
      })
      .populate("createdBy", "name email");

    res.json(appointments);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener cita por ID
const getAppointmentById = async (req, res) => {

  try {

    const appointment = await Appointment.findById(req.params.id)
      .populate("patient")
      .populate({
        path: "doctor",
        populate: {
          path: "specialty",
        },
      });

    if (!appointment) {
      return res.status(404).json({
        message: "Cita no encontrada",
      });
    }

    res.json(appointment);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Actualizar estado
const updateAppointmentStatus = async (req, res) => {

  try {

    const { status } = req.body;

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      {
        status,
      },
      {
        new: true,
      }
    );

    if (!appointment) {
      return res.status(404).json({
        message: "Cita no encontrada",
      });
    }

    res.json({
      message: "Estado actualizado",
      appointment,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Eliminar cita
const deleteAppointment = async (req, res) => {

  try {

    const appointment = await Appointment.findByIdAndDelete(
      req.params.id
    );

    if (!appointment) {
      return res.status(404).json({
        message: "Cita no encontrada",
      });
    }

    res.json({
      message: "Cita eliminada",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  deleteAppointment,
};
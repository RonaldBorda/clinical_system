const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const Payment = require("../models/Payment");
const Medication = require("../models/Medication");

// Dashboard general
const getDashboardStats = async (req, res) => {
  try {
    // Conteos básicos
    const totalPatients = await Patient.countDocuments();
    const totalDoctors = await Doctor.countDocuments();
    const totalAppointments =
      await Appointment.countDocuments();

    // Citas por estado
    const pendingAppointments =
      await Appointment.countDocuments({
        status: "pendiente",
      });

    const completedAppointments =
      await Appointment.countDocuments({
        status: "completada",
      });

    const cancelledAppointments =
      await Appointment.countDocuments({
        status: "cancelada",
      });

    // Pagos realizados
    const payments = await Payment.find({
      status: "pagado",
    });

    const totalIncome = payments.reduce(
      (acc, payment) => acc + payment.amount,
      0
    );

    // Stock bajo
    const lowStockMedications =
      await Medication.find({
        $expr: {
          $lte: ["$stock", "$minStock"],
        },
      });

    res.json({
      totalPatients,
      totalDoctors,
      totalAppointments,

      appointments: {
        pending: pendingAppointments,
        completed: completedAppointments,
        cancelled: cancelledAppointments,
      },

      finances: {
        totalIncome,
        totalPayments: payments.length,
      },

      inventory: {
        lowStockCount: lowStockMedications.length,
        lowStockMedications,
      },
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};
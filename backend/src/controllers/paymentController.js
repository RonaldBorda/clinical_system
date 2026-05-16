const Payment = require("../models/Payment");


// Crear pago
const createPayment = async (req, res) => {

  try {

    const payment = await Payment.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Pago registrado",
      payment,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener pagos
const getPayments = async (req, res) => {

  try {

    const payments = await Payment.find()
      .populate({
        path: "appointment",
        populate: [
          {
            path: "patient",
          },
          {
            path: "doctor",
          },
        ],
      })
      .populate("createdBy", "name email");

    res.json(payments);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Obtener pago por ID
const getPaymentById = async (req, res) => {

  try {

    const payment = await Payment.findById(req.params.id)
      .populate({
        path: "appointment",
        populate: [
          {
            path: "patient",
          },
          {
            path: "doctor",
          },
        ],
      });

    if (!payment) {
      return res.status(404).json({
        message: "Pago no encontrado",
      });
    }

    res.json(payment);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Actualizar estado
const updatePaymentStatus = async (req, res) => {

  try {

    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    if (!payment) {
      return res.status(404).json({
        message: "Pago no encontrado",
      });
    }

    res.json({
      message: "Estado actualizado",
      payment,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Reporte financiero básico
const financialReport = async (req, res) => {

  try {

    const payments = await Payment.find({
      status: "pagado",
    });

    const totalIncome = payments.reduce(
      (acc, payment) => acc + payment.amount,
      0
    );

    res.json({
      totalPayments: payments.length,
      totalIncome,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createPayment,
  getPayments,
  getPaymentById,
  updatePaymentStatus,
  financialReport,
};
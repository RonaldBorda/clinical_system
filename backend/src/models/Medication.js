const mongoose = require("mongoose");

const medicationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },

    description: {
      type: String,
    },

    category: {
      type: String,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
    },

    minStock: {
      type: Number,
      default: 5,
    },

    price: {
      type: Number,
      required: true,
    },

    expirationDate: {
      type: Date,
    },

    supplier: {
      type: String,
    },

    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Medication",
  medicationSchema
);
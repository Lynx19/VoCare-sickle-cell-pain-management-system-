const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    hospitalNumber: {
      type: String,
      required: true,
      unique: true
    },
    age: {
      type: Number,
      required: true
    },
    sex: {
      type: String,
      enum: ["Male", "Female"],
      required: true
    },
    weight: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Patient", PatientSchema);

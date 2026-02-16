const mongoose = require("mongoose");

const MedicationAdministrationSchema = new mongoose.Schema(
  {
    medicationOrderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MedicationOrder",
      required: true
    },

    administeredByRole: {
      type: String,
      enum: ["Nurse"],
      default: "Nurse"
    },

    administeredByName: {
      type: String
    },

    administeredAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "MedicationAdministration",
  MedicationAdministrationSchema
);

const mongoose = require("mongoose");

const AdmissionSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },

    diagnosis: {
      type: String,
      default: "Sickle Cell Pain Crisis"
    },

    severity: {
      type: String,
      enum: ["Mild", "Moderate", "Severe"],
      required: true
    },

    baselinePainScore: {
      type: Number,
      min: 0,
      max: 10,
      required: true
    },

    painLocations: {
      type: [String],
      default: []
    },

    safetyFlags: {
      renalImpairment: { type: Boolean, default: false },
      nsaidAllergy: { type: Boolean, default: false },
      opioidReaction: { type: Boolean, default: false }
    },

    // ✅ NEW
    doctorName: {
      type: String,
      required: true,
      trim: true
    },

    status: {
      type: String,
      enum: ["Active", "Discharged"],
      default: "Active"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Admission", AdmissionSchema);

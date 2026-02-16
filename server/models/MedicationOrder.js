const mongoose = require("mongoose");

const MedicationOrderSchema = new mongoose.Schema(
  {
    admissionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admission",
      required: true
    },

    medicationName: {
      type: String,
      required: true
    },

    dose: {
      type: String,
      required: true
    },

    route: {
      type: String,
      enum: ["Oral", "IV", "IM", "SC"],
      required: true
    },

    frequencyValue: {
      type: Number,
      required: true
    },

    frequencyUnit: {
      type: String,
      enum: ["Hours", "Days"],
      required: true
    },

    startTime: {
      type: Date,
      default: Date.now
    },

    nextDueTime: {
      type: Date,
      required: true
    },

    prescribedBy: {
      type: String,
      default: "Doctor"
    },

    active: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

MedicationOrderSchema.index({ active: 1, nextDueTime: 1 });

module.exports = mongoose.model("MedicationOrder", MedicationOrderSchema);

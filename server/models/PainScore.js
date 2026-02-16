const mongoose = require("mongoose");

const PainScoreSchema = new mongoose.Schema(
  {
    admissionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admission",
      required: true
    },

    score: {
      type: Number,
      min: 0,
      max: 10,
      required: true
    },

    scale: {
      type: String,
      enum: ["NRS", "FLACC", "Wong-Baker"],
      default: "NRS"
    },

    recordedByRole: {
      type: String,
      enum: ["Doctor", "Nurse"],
      required: true
    },

    recordedByName: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("PainScore", PainScoreSchema);

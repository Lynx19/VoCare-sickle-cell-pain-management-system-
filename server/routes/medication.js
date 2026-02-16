const express = require("express");
const MedicationOrder = require("../models/MedicationOrder");

const router = express.Router();

/* -----------------------------------------
   Helper: Calculate next due time
------------------------------------------ */
const calculateNextDueTime = (start, value, unit) => {
  const date = new Date(start);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid startTime");
  }

  if (!Number.isFinite(value) || value <= 0) {
    throw new Error("frequencyValue must be a positive number");
  }

  if (unit === "Hours") {
    date.setHours(date.getHours() + value);
  } else if (unit === "Days") {
    date.setDate(date.getDate() + value);
  } else {
    throw new Error("Invalid frequencyUnit");
  }

  return date;
};

/* -----------------------------------------
   POST: Doctor prescribes medication
------------------------------------------ */
router.post("/", async (req, res) => {
  try {
    const {
      admissionId,
      medicationName,
      dose,
      route,
      frequencyValue,
      frequencyUnit,
      startTime,
      prescribedBy
    } = req.body;

    const nextDueTime = calculateNextDueTime(
      startTime || new Date(),
      frequencyValue,
      frequencyUnit
    );

    const medication = await MedicationOrder.create({
      admissionId,
      medicationName,
      dose,
      route,
      frequencyValue,
      frequencyUnit,
      startTime,
      nextDueTime,
      prescribedBy
    });

    res.status(201).json(medication);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/* -----------------------------------------
   GET: Medications due now or within window (raw list)
------------------------------------------ */
router.get("/due", async (req, res) => {
  try {
    const now = new Date();
    const windowMinutes = Number(req.query.windowMinutes || 0);
    const cutoff = new Date(now.getTime() + Math.max(windowMinutes, 0) * 60000);

    const dueMeds = await MedicationOrder.find({
      active: true,
      nextDueTime: { $lte: cutoff }
    }).populate({
      path: "admissionId",
      populate: { path: "patientId" }
    });

    res.json(dueMeds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* -----------------------------------------
   GET: Medications for a specific admission
------------------------------------------ */
router.get("/admission/:admissionId", async (req, res) => {
  try {
    const meds = await MedicationOrder.find({
      admissionId: req.params.admissionId,
      active: true
    }).sort({ createdAt: -1 });

    res.json(meds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* -----------------------------------------
   NEW: Per-Patient Medication Alerts (Dashboard)
------------------------------------------ */
router.get("/alerts/patients", async (req, res) => {
  try {
    const now = new Date();
    const windowMinutes = Number(req.query.windowMinutes || 0);
    const cutoff = new Date(now.getTime() + Math.max(windowMinutes, 0) * 60000);
    const groupBy = req.query.groupBy === "patient" ? "patient" : "admission";
    const groupByField = groupBy === "patient" ? "$patient._id" : "$admissionId";

    const alerts = await MedicationOrder.aggregate([
      {
        $match: {
          active: true,
          nextDueTime: { $lte: cutoff }
        }
      },
      {
        $sort: { nextDueTime: 1 }
      },
      {
        $lookup: {
          from: "admissions",
          localField: "admissionId",
          foreignField: "_id",
          as: "admission"
        }
      },
      { $unwind: "$admission" },
      {
        $lookup: {
          from: "patients",
          localField: "admission.patientId",
          foreignField: "_id",
          as: "patient"
        }
      },
      { $unwind: "$patient" },
      {
        $group: {
          _id: groupByField,
          dueCount: { $sum: 1 },
          nextMedication: { $first: "$$ROOT" },
          admissionId: { $first: "$admissionId" },
          patient: { $first: "$patient" }
        }
      },
      {
        $project: {
          admissionId: "$admissionId",
          patientId: "$patient._id",
          patientName: {
            $cond: [
              {
                $and: [
                  { $ne: ["$patient.fullName", null] },
                  { $ne: ["$patient.fullName", ""] }
                ]
              },
              "$patient.fullName",
              {
                $cond: [
                  {
                    $and: [
                      { $ne: ["$patient.hospitalNumber", null] },
                      { $ne: ["$patient.hospitalNumber", ""] }
                    ]
                  },
                  { $concat: ["Patient #", "$patient.hospitalNumber"] },
                  "Unknown patient"
                ]
              }
            ]
          },
          dueCount: 1,
          nextMedication: {
            medicationName: "$nextMedication.medicationName",
            dose: "$nextMedication.dose",
            route: "$nextMedication.route",
            nextDueTime: "$nextMedication.nextDueTime",
            prescribedBy: "$nextMedication.prescribedBy"
          }
        }
      }
    ]);

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;


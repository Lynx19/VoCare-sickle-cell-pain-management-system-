const express = require("express");
const MedicationOrder = require("../models/MedicationOrder");
const MedicationAdministration = require("../models/MedicationAdministration");

const router = express.Router();

const calculateNextDueTime = (start, value, unit) => {
  const date = new Date(start);
  unit === "Hours"
    ? date.setHours(date.getHours() + value)
    : date.setDate(date.getDate() + value);
  return date;
};

router.get("/history", async (req, res) => {
  try {
    const administrations = await MedicationAdministration.find()
      .sort({ administeredAt: -1 })
      .populate({
        path: "medicationOrderId",
        populate: {
          path: "admissionId",
          populate: { path: "patientId" }
        }
      });

    const history = administrations.map(entry => {
      const order = entry.medicationOrderId || {};
      const admission = order.admissionId || {};
      const patient = admission.patientId || {};

      return {
        id: entry._id,
        administeredAt: entry.administeredAt,
        administeredByRole: entry.administeredByRole,
        administeredByName: entry.administeredByName,
        medicationName: order.medicationName,
        dose: order.dose,
        route: order.route,
        patientName: patient.fullName,
        patientId: patient._id
      };
    });

    res.json(history);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { medicationOrderId, administeredByName } = req.body;

    const order = await MedicationOrder.findById(medicationOrderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    await MedicationAdministration.create({
      medicationOrderId,
      administeredByName
    });

    order.nextDueTime = calculateNextDueTime(
      new Date(),
      order.frequencyValue,
      order.frequencyUnit
    );

    await order.save();

    res.json({ message: "Medication administered", nextDueTime: order.nextDueTime });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

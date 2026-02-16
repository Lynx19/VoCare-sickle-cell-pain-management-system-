const express = require("express");
const mongoose = require("mongoose");
const Admission = require("../models/admission");

const router = express.Router();

const buildAdmissionsPipeline = ({ match, includePatient, sort }) => {
  const pipeline = [
    { $match: match },
    ...(sort ? [{ $sort: sort }] : []),
    {
      $lookup: {
        from: "painscores",
        let: { admissionId: "$_id" },
        pipeline: [
          { $match: { $expr: { $eq: ["$admissionId", "$$admissionId"] } } },
          { $sort: { createdAt: -1 } },
          { $limit: 1 }
        ],
        as: "latestPainScore"
      }
    },
    {
      $addFields: {
        currentPainScore: {
          $ifNull: [{ $first: "$latestPainScore.score" }, "$baselinePainScore"]
        },
        currentPainScoreAt: { $first: "$latestPainScore.createdAt" },
        currentPainScoreScale: { $first: "$latestPainScore.scale" },
        currentPainScoreRecordedByRole: { $first: "$latestPainScore.recordedByRole" },
        currentPainScoreRecordedByName: { $first: "$latestPainScore.recordedByName" }
      }
    },
    { $project: { latestPainScore: 0 } }
  ];

  if (includePatient) {
    pipeline.push(
      {
        $lookup: {
          from: "patients",
          localField: "patientId",
          foreignField: "_id",
          as: "patientId"
        }
      },
      { $unwind: "$patientId" }
    );
  }

  return pipeline;
};

/**
 * Create admission
 */
router.post("/", async (req, res) => {
  try {
    const admission = await Admission.create(req.body);
    res.status(201).json(admission);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/**
 * Get all ACTIVE admissions
 */
router.get("/active", async (req, res) => {
  try {
    const admissions = await Admission.aggregate(
      buildAdmissionsPipeline({
        match: { status: "Active" },
        includePatient: true
      })
    );

    res.json(admissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * Get admissions for a specific patient
 */
router.get("/patient/:patientId", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.patientId)) {
      return res.status(400).json({ message: "Invalid patient ID" });
    }

    const admissions = await Admission.aggregate(
      buildAdmissionsPipeline({
        match: { patientId: new mongoose.Types.ObjectId(req.params.patientId) },
        includePatient: false,
        sort: { createdAt: -1 }
      })
    );

    res.json(admissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * Update admission status (Active / Discharged)
 */
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Active", "Discharged"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!admission) {
      return res.status(404).json({ message: "Admission not found" });
    }

    res.json(admission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

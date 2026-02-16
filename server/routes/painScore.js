const express = require("express");
const mongoose = require("mongoose");
const PainScore = require("../models/PainScore");

const router = express.Router();

// Record pain score (Doctor or Nurse)
router.post("/", async (req, res) => {
  try {
    // 🔒 Validate admissionId
    if (!mongoose.Types.ObjectId.isValid(req.body.admissionId)) {
      return res
        .status(400)
        .json({ message: "Invalid admission ID provided" });
    }

    const painScore = await PainScore.create(req.body);
    res.status(201).json(painScore);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// Weekly severe pain counts (last 7 days)
router.get("/weekly-severe", async (req, res) => {
  try {
    const threshold = Number(req.query.threshold || 7);
    const now = new Date();
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - 6);

    const results = await PainScore.aggregate([
      {
        $match: {
          score: { $gte: threshold },
          createdAt: { $gte: start, $lte: now }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const byDate = new Map(results.map(item => [item._id, item.count]));
    const days = [];

    for (let i = 0; i < 7; i += 1) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      const dateKey = day.toISOString().slice(0, 10);
      days.push({
        date: dateKey,
        count: byDate.get(dateKey) || 0
      });
    }

    res.json(days);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get pain scores for admission
router.get("/:admissionId", async (req, res) => {
  const scores = await PainScore.find({
    admissionId: req.params.admissionId
  }).sort({ createdAt: 1 });

  res.json(scores);
});

module.exports = router;

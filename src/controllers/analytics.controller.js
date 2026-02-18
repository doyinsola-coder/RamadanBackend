import {
  getRamadanProgress,
  getCompletionHistory,
  getWorshipTotals,
  getStreakInsights
} from "../services/analytics.service.js";

export const ramadanProgress = async (req, res) => {
  try {
    const data = await getRamadanProgress(req.user._id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const completionHistory = async (req, res) => {
  try {
    const data = await getCompletionHistory(req.user._id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const worshipTotals = async (req, res) => {
  try {
    const data = await getWorshipTotals(req.user._id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const streakInsights = async (req, res) => {
  try {
    const data = await getStreakInsights(req.user._id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

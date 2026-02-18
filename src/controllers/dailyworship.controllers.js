import {
  getOrCreateTodayWorship,
  updateTodayWorship
} from "../services/dailyworship.services.js";

/**
 * GET /api/worship/today
 */
export const getTodayWorship = async (req, res) => {
  try {
    const { id: userId } = req.user;

    // These will come from your Ramadan logic
    const ramadanDay = req.ramadanDay;
    const islamicDate = req.islamicDate;

    const worship = await getOrCreateTodayWorship({
      userId,
      ramadanDay,
      islamicDate
    });

    res.status(200).json(worship);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * PATCH /api/worship/update
 */
export const updateWorship = async (req, res) => {
  try {
    const { id: userId } = req.user;
    const ramadanDay = req.ramadanDay;

    const worship = await updateTodayWorship({
      userId,
      ramadanDay,
      updates: req.body
    });

    res.status(200).json(worship);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

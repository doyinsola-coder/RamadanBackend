import DailyWorship from "../models/DailyWorship.js";
import User from "../models/user.js";

/**
 * Get Ramadan progress summary
 */
export const getRamadanProgress = async (userId) => {
  const records = await DailyWorship.find({ userId });

  const totalDays = records.length;
  const completedDays = records.filter(r => r.isCompleted).length;

  const progressPercentage = totalDays === 0
    ? 0
    : Math.round((completedDays / totalDays) * 100);

  return {
    totalDays,
    completedDays,
    progressPercentage
  };
};

/**
 * Completion history (for charts)
 */
export const getCompletionHistory = async (userId) => {
  const records = await DailyWorship.find({ userId })
    .sort({ ramadanDay: 1 });

  return records.map(r => ({
    day: r.ramadanDay,
    completion: r.completionPercentage
  }));
};

/**
 * Worship totals
 */
export const getWorshipTotals = async (userId) => {
  const records = await DailyWorship.find({ userId });

  const totals = {
    quranPages: 0,
    hadithCount: 0,
    seerahMinutes: 0,
    dhikrCount: 0,
    charityCount: 0,
    nightPrayerCount: 0
  };

  records.forEach(r => {
    totals.quranPages += r.quranPages;
    totals.hadithCount += r.hadithCount;
    totals.seerahMinutes += r.seerahMinutes;
    totals.dhikrCount += r.dhikrCount;
    if (r.charity) totals.charityCount++;
    if (r.nightPrayer) totals.nightPrayerCount++;
  });

  return totals;
};

/**
 * Streak analytics
 */
export const getStreakInsights = async (userId) => {
  const user = await User.findById(userId);

  if (!user) throw new Error("User not found");

  return {
    currentStreak: user.currentStreak,
    longestStreak: user.longestStreak
  };
};

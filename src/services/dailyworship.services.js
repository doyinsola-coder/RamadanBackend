import DailyWorship from "../models/dailyworship.js";

/**
 * Get or create today's worship record
 */
export const getOrCreateTodayWorship = async ({ userId, ramadanDay, islamicDate }) => {
  let worship = await DailyWorship.findOne({
    userId,
    ramadanDay
  });

  if (!worship) {
    worship = await DailyWorship.create({
      userId,
      ramadanDay,
      date: islamicDate,
      // All other fields have defaults in the schema
    });
  }

  return worship;
};

/**
 * Update today's worship record
 */
export const updateTodayWorship = async ({ userId, ramadanDay, updates }) => {
  const worship = await DailyWorship.findOne({
    userId,
    ramadanDay
  });

  if (!worship) {
    const error = new Error("Worship record not found");
    error.statusCode = 404;
    throw error;
  }

  if (worship.locked) {
    const error = new Error("Cannot update locked worship day");
    error.statusCode = 403;
    throw error;
  }

  // Define allowed fields to update
  const allowedUpdates = [
    'quranPages',
    'hadithCount',
    'seerahMinutes',
    'dhikrCount',
    'charity',
    'nightPrayer'
  ];

  // Update only allowed fields
  allowedUpdates.forEach(field => {
    if (updates[field] !== undefined) {
      worship[field] = updates[field];
    }
  });

  // Calculate completion percentage
  worship.completionPercentage = calculateCompletion(worship);
  worship.isCompleted = worship.completionPercentage === 100;

  await worship.save();
  return worship;
};

/**
 * Helper: Calculate completion percentage
 * Adjust weights based on your requirements
 */
const calculateCompletion = (worship) => {
  const weights = {
    quranPages: worship.quranPages >= 20 ? 30 : (worship.quranPages / 20) * 30,
    hadithCount: worship.hadithCount >= 5 ? 15 : (worship.hadithCount / 5) * 15,
    seerahMinutes: worship.seerahMinutes >= 30 ? 15 : (worship.seerahMinutes / 30) * 15,
    dhikrCount: worship.dhikrCount >= 100 ? 15 : (worship.dhikrCount / 100) * 15,
    charity: worship.charity > 0 ? 10 : 0,
    nightPrayer: worship.nightPrayer ? 15 : 0
  };

  const total = Object.values(weights).reduce((sum, val) => sum + val, 0);
  return Math.round(total);
};

/**
 * Lock a worship day
 */
export const lockWorshipDay = async ({ userId, ramadanDay }) => {
  const worship = await DailyWorship.findOne({
    userId,
    ramadanDay
  });

  if (!worship || worship.locked) {
    return null;
  }

  worship.locked = true;
  await worship.save();

  return {
    isCompleted: worship.isCompleted
  };
};
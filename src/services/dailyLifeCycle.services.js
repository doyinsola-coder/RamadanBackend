// src/services/dayLifecycle.service.js

import DailyWorship from '../models/DailyWorship.js';
import User from '../models/User.js';
import { getCurrentRamadanDay } from './ramadanTime.services.js';
import { calculateCompletion } from './worshipCcompletion.services.js';

export const resolveToday = async (user) => {
  const today = getCurrentRamadanDay(user.timezone);

  // 1️⃣ Lock past days
  const pastDays = await DailyWorship.find({
    userId: user._id,
    ramadanDay: { $lt: today },
    locked: false
  });

  for (const record of pastDays) {
    const { percentage, isCompleted } = calculateCompletion(record);

    record.completionPercent = percentage;
    record.isCompleted = isCompleted;
    record.locked = true;
    await record.save();

    // 🔥 Update streak
    if (isCompleted) {
      user.currentStreak += 1;
      user.longestStreak = Math.max(
        user.longestStreak,
        user.currentStreak
      );
    } else {
      user.currentStreak = 0;
    }
  }

  await user.save();

  // 2️⃣ Ensure today's record exists
  const existing = await DailyWorship.findOne({
    userId: user._id,
    ramadanDay: today
  });

  if (!existing) {
    await DailyWorship.create({
      userId: user._id,
      ramadanDay: today,
      locked: false
    });
  }

  return today;
};

import User from "../models/user.js";

export const updateStreak = async ({ userId, isCompleted }) => {
  const user = await User.findById(userId);

  if (!user) return;

  if (isCompleted) {
    user.currentStreak += 1;
    user.longestStreak = Math.max(
      user.longestStreak,
      user.currentStreak
    );
  } else {
    user.currentStreak = 0;
  }

  await user.save();
};

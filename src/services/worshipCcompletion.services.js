// src/services/worshipCompletion.service.js

const MINIMUMS = {
  quranPages: 1,
  dhikrCount: 10,
  hadithCount: 1
};

export const calculateCompletion = (record) => {
  let total = 0;
  let completed = 0;

  Object.keys(MINIMUMS).forEach((key) => {
    total++;
    if ((record[key] || 0) >= MINIMUMS[key]) {
      completed++;
    }
  });

  const percentage = Math.round((completed / total) * 100);

  return {
    percentage,
    isCompleted: percentage >= 60
  };
};

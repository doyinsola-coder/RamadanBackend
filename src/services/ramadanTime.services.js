// src/services/ramadanTime.service.js

export const getCurrentRamadanDay = (userTimezone) => {
  // TEMPORARY SIMPLE LOGIC (replace with Maghrib later)
  // Ramadan started on day 1 at server start
  const RAMADAN_START = new Date(process.env.RAMADAN_START_DATE);

  const now = new Date(
    new Date().toLocaleString('en-US', { timeZone: userTimezone })
  );

  const diffMs = now - RAMADAN_START;
  const day = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;

  return Math.max(1, Math.min(day, 30));
};

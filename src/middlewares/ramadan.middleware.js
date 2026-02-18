/**
 * Ramadan day & Islamic date middleware
 * Must run AFTER auth (protect)
 */

export const ramadanContext = (req, res, next) => {
  try {
    /**
     * 1️⃣ Ramadan start date (Maghrib of Day 1)
     * Change this when Ramadan starts
     */
    const RAMADAN_START = new Date("2026-02-17T18:30:00"); 
    // Example: Feb 17, 2026 – 6:30pm Maghrib

    /**
     * 2️⃣ Current time (server time)
     */
    const now = new Date();

    /**
     * 3️⃣ Calculate how many days have passed since Ramadan started
     */
    const msInDay = 1000 * 60 * 60 * 24;
    const diffInMs = now - RAMADAN_START;
    const dayOffset = Math.floor(diffInMs / msInDay);

    /**
     * 4️⃣ Ramadan day number (1–30)
     */
    const ramadanDay = dayOffset + 1;

    if (ramadanDay < 1 || ramadanDay > 30) {
      return res.status(400).json({
        message: "Ramadan is not active"
      });
    }

    /**
     * 5️⃣ Islamic date (Maghrib-based)
     * This represents the current Ramadan day start
     */
    const islamicDate = new Date(
      RAMADAN_START.getTime() + dayOffset * msInDay
    );

    /**
     * 6️⃣ Attach to request
     */
    req.ramadanDay = ramadanDay;
    req.islamicDate = islamicDate;

    next();
  } catch (error) {
    res.status(500).json({
      message: "Failed to resolve Ramadan context"
    });
  }
};

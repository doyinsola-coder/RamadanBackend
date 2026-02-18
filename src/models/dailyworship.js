import { Schema, model } from "mongoose";

const dailyWorshipSchema = new Schema(
  {
    // Who this worship record belongs to
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Ramadan day number (1 – 30)
    ramadanDay: {
      type: Number,
      required: true,
      min: 1,
      max: 30
    },

    // The Islamic date (Maghrib-based day)
    date: {
      type: Date,
      required: true
    },

    // ---- Worship activities ----
    quranPages: {
      type: Number,
      default: 0
    },

    hadithCount: {
      type: Number,
      default: 0
    },

    seerahMinutes: {
      type: Number,
      default: 0
    },

    dhikrCount: {
      type: Number,
      default: 0
    },

    charity: {
      type: Number,
      default: 0
    },

    nightPrayer: {
      type: Boolean,
      default: false
    },

    // ---- System-calculated fields ----
    completionPercentage: {
      type: Number,
      default: 0
    },

    isCompleted: {
      type: Boolean,
      default: false
    },

    // Prevents editing past days
    locked: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

/**
 * ONE worship record per user per Ramadan day
 */
dailyWorshipSchema.index(
  { userId: 1, ramadanDay: 1 },
  { unique: true }
);

const DailyWorship = model("DailyWorship", dailyWorshipSchema);

export default DailyWorship;

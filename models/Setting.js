// models/Setting.js
// Shared pricing document (key: "pricing"), same collection the customer app
// reads. The admin panel edits it here; the customer app picks it up at runtime.

const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: "pricing" },
    plans: {
      daily:   { price: { type: Number, default: 30 },   durationDays: { type: Number, default: 1 } },
      monthly: { price: { type: Number, default: 650 },  durationDays: { type: Number, default: 30 } },
      yearly:  { price: { type: Number, default: 1200 }, durationDays: { type: Number, default: 365 } },
    },
    // dailyPrice = Find Ride Daily plan price (shown on the Find plan card and
    // charged on purchase). MUST be in the schema or Mongoose strict mode drops
    // it on save, so an admin price change would never persist.
    findRide: {
      dailyPrice:    { type: Number, default: 30 },
      unlockFee:     { type: Number, default: 49 },
      processingFee: { type: Number, default: 1 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Setting", settingSchema);

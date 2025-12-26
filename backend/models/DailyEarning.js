const mongoose = require("mongoose");

const DailyEarningSchema = new mongoose.Schema(
  {
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },

    date: {
      type: String, // YYYY-MM-DD
      required: true,
    },

    totalEarning: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DailyEarning", DailyEarningSchema);

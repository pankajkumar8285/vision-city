import mongoose from "mongoose";

const surveySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    waterSource: { type: String, required: true },
    familyMembers: { type: Number, required: true },
    dailyUse: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Survey = mongoose.model("Survey", surveySchema);

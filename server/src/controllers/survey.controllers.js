import { asyncHandler } from "../utils/asyncHandler.js";
import { Survey } from "../models/survey.model.js";

// Submit a new survey
export const createSurvey = asyncHandler(async (req, res) => {
  const { waterSource, familyMembers, dailyUse } = req.body;

  if (!waterSource || !familyMembers || !dailyUse) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const survey = await Survey.create({
    user: req.user._id, // from auth middleware
    waterSource,
    familyMembers,
    dailyUse,
  });

  res.status(201).json({ message: "Survey submitted successfully", survey });
});

// Get all surveys of the logged-in user
export const getUserSurveys = asyncHandler(async (req, res) => {
  const surveys = await Survey.find({ user: req.user._id });
  res.status(200).json({ surveys });
});


// Check if user already submitted a survey
export const hasSurvey = asyncHandler(async (req, res) => {
  const survey = await Survey.findOne({ user: req.user._id });
  res.status(200).json({ hasSurvey: !!survey });
});

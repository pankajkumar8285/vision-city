import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// ================== SIGN UP ==================
export const userSignUp = asyncHandler(async (req, res) => {
  const { fullname, phoneNumber, email, password } = req.body;

  if (!fullname || !phoneNumber || !email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  // Check if user exists by email or phone
  const existedUser = await User.findOne({
    $or: [{ email }, { phoneNumber }],
  });

  if (existedUser) {
    throw new ApiError(409, "Email or phone number already registered");
  }

  const user = await User.create({ fullname, phoneNumber, email, password });
  const createdUser = await User.findById(user._id).select("-password");

  // Generate token
  const token = user.generateAccessToken();

  // Cookie options
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
  };

  return res
    .status(201)
    .cookie("accessToken", token, options)
    .json(new ApiResponse(200, createdUser, "User registered successfully"));
});

// ================== SIGN IN ==================
export const userSignIn = asyncHandler(async (req, res) => {
  const { identifier, password } = req.body;

  if (!identifier || !password) {
    throw new ApiError(400, "Identifier and password are required");
  }

  const user = await User.findOne({
    $or: [{ email: identifier }, { phoneNumber: identifier }],
  });

  if (!user) {
    throw new ApiError(404, "User does not exist");
  }

  const isPasswordValid = await user.isPasswordCorrect(password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Incorrect credentials");
  }

  const token = user.generateAccessToken();
  const loggedInUser = await User.findById(user._id).select("-password");

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
  };

  return res
    .status(200)
    .cookie("accessToken", token, options)
    .json(new ApiResponse(200, { user: loggedInUser }, "User logged in successfully"));
});

// ================== LOGOUT ==================
export const logoutUser = asyncHandler(async (req, res) => {
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .json(new ApiResponse(200, {}, "User logged out"));
});

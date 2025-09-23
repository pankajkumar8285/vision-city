import express from "express";
import {
  logoutUser,
  userSignIn,
  userSignUp,
} from "../controllers/user.controllers.js";
import { verifyUser } from "../middlewares/userAuth.middlewares.js";

const router = express.Router();

router.route("/register").post(userSignUp);

router.route("/login").post(userSignIn);
router.route("/logout").post(verifyUser,logoutUser);

export default router;

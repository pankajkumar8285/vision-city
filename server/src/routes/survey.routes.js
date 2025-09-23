import express from "express";
import { createSurvey, getUserSurveys,hasSurvey } from "../controllers/survey.controllers.js";
import { verifyUser } from "../middlewares/userAuth.middlewares.js";

const router = express.Router();

router.post("/",verifyUser,createSurvey);       // POST /api/v1/surveys
router.get("/", verifyUser,getUserSurveys);      // GET /api/v1/surveys
router.get("/check",verifyUser,hasSurvey);


export default router;

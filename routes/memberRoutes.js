import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { join, getProfileByCode, getMyProfile, getDownlineSummary } from "../controllers/memberController.js";
const router = Router();
router.post("/join", join);
router.get("/profile/:member_code", getProfileByCode);
router.get("/me", auth, getMyProfile);
router.get("/downline/:member_code", getDownlineSummary);
export default router;
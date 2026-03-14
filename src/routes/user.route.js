import { Router } from "express";
import {
  userRagister,
  userLogin,
  genrateAccessTokenAndRefreshToken,
} from "../controller/user.controller.js";
import verifyJWT from "../middleware/auth.middleware.js";
const router = Router();

router.post("/userRagister", userRagister);
router.post("/userLogin", userLogin);
router.post("/refreshToken", verifyJWT, genrateAccessTokenAndRefreshToken);
export default router;

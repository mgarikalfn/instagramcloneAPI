import { Router } from "express";
import { loginController, meController, signupController } from "../controller/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/signup" , signupController);

router.post("/login" , loginController);

router.get("/me",authMiddleware,meController);

export default router;

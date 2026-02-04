import { Router } from "express";
import authController from "../controllers/auth.controllers";

const router = Router();

// /auth/register
router.post("/register", authController.register);
// /auth/login
router.post("/login", authController.login);
// /auth/logout
router.post("/logout", authController.logout);

export default router;
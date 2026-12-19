import express from "express";

import {
  Register,
  Login,
  Logout,
  GetMe,
} from "../controllers/Auth.controller.js";

import { isAuthenticated } from "../middleware/Auth.middleware.js";

const router = express.Router();

router.post("/register", Register);
router.post("/login", Login);
router.post("/logout", Logout);
router.get("/getme", isAuthenticated, GetMe);

export default router;

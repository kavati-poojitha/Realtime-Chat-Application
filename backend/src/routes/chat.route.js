import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { initChat, getToken } from "../controllers/chat.controller.js";

const router = express.Router();

router.post("/init", protectRoute, initChat);
router.get("/token", protectRoute, getToken);

export default router;

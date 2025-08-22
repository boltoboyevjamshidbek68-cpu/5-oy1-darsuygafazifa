import { Router } from "express";
import validate from "../middleware/validate.js";
import authenticate from "../middleware/authenticate.js";
import { register, login, me } from "../controllers/authController.js";

const router = Router();

router.post("/register", validate({
  username: { required: true, type: "string", min: 3, max: 30, trim: true },
  password: { required: true, type: "string", min: 6, max: 100 }
}), register);

router.post("/login", validate({
  username: { required: true, type: "string", min: 3, max: 30, trim: true },
  password: { required: true, type: "string", min: 6, max: 100 }
}), login);

router.get("/me", authenticate, me);

export default router;

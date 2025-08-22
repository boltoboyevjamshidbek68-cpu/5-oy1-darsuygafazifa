import { Router } from "express";
import authenticate from "../middleware/authenticate.js";
import validate from "../middleware/validate.js";
import { getAll, createOne, toggleOne, updateOne, removeOne } from "../controllers/todoController.js";

const router = Router();

router.use(authenticate);

router.get("/", getAll);

router.post("/", validate({
  title: { required: true, type: "string", min: 1, max: 200, trim: true }
}), createOne);

router.patch("/:id/toggle", toggleOne);

router.put("/:id", validate({
  title: { required: true, type: "string", min: 1, max: 200, trim: true }
}), updateOne);

router.delete("/:id", removeOne);

export default router;

import { Router } from "express";
import { registerUser, getUsers } from "../controllers/userController.js";

const router = Router();

router.post("/users", registerUser);
router.get("/users", getUsers);

export default router;

import { Router } from "express";
import categoryController from "../controllers/categoryController.js";
import auth from "../middleware/auth.js";

const router = Router()


router.post("/create" , categoryController.CreateCategory)

export default router
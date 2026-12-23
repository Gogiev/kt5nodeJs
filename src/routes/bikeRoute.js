import { Router } from "express";
import bikeController from "../controllers/bikeController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js"


const router = Router();
router.get("/api/bikes" , bikeController.getBike)
router.get("/api/bikes/:id", bikeController.getOneBike)
router.patch("/api/bikes/:id", auth.authUser,admin.checkAdmin,bikeController.UpdateBike)
router.delete("/api/bikes/:id", auth.authUser,admin.checkAdmin,bikeController.DeleteBike)
router.post("/api/bikes" ,auth.authUser, admin.checkAdmin ,bikeController.CreateBike)

export default router;
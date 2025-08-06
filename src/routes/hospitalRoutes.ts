import { Router } from "express";
import { HospitalController } from "../controllers/hospitalController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();
const hospitalController = new HospitalController();

router.post("/", authMiddleware, hospitalController.addHospital);
router.get("/", authMiddleware, hospitalController.fetchHospitals);

export default router;

// backend/src/routes/vehicle.routes.ts

import { Router } from "express";
import { addVehicle, getAvailableVehicles,  getAllVehicles} from "../controllers/vehicle.controller";

const router = Router();

// POST /api/vehicles -> Add a new vehicle
router.post("/", addVehicle);

// GET /api/vehicles/available -> Find available vehicles
router.get("/available", getAvailableVehicles);

router.get("/all", getAllVehicles);

export default router;

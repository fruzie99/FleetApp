
import express from "express";
import {
  createTrip,
  updateTrip,
  getTrip,
  deleteTrip,
  endTrip
} from "../controllers/trip.controller.js";

const router = express.Router();

router.post("/create", createTrip);
router.patch("/update/:id", updateTrip);
router.patch("/end/:id", endTrip);
router.get("/:id", getTrip);
router.delete("/delete/:id", deleteTrip);

export default router;

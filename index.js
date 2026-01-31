
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import userRoutes from "./src/routes/user.routes.js";
import vehicleRoutes from "./src/routes/vehicle.routes.js";
import tripRoutes from "./src/routes/trip.routes.js";
import analyticsRoutes from "./src/routes/analytics.routes.js";

import logger from "./src/middleware/logger.middleware.js";
import notFound from "./src/middleware/notFound.middleware.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/users", userRoutes);
app.use("/vehicles", vehicleRoutes);
app.use("/trips", tripRoutes);
app.use("/analytics", analyticsRoutes);

app.use(notFound);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

import express from "express";
import cors from "cors";
import partidasRoutes from "./service/partidasService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/partidas", partidasRoutes);

export default app;
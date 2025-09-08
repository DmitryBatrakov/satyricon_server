import express from "express";
import { wineController } from "../controllers/wine/WineController.ts";

export const wineRouter = express.Router();

wineRouter.get("/", wineController.getAll);
wineRouter.post("/", wineController.addWine);
wineRouter.get("/type/:type", wineController.getByType);
wineRouter.put("/:id", wineController.updateWine);
wineRouter.delete("/:id", wineController.removeWine);

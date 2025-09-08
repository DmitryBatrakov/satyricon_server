import express from "express";
import { freeAclWineController } from "../controllers/freeAlcohol/freeWine/freeAlcWineController.ts";

export const freeAlcWineRouter = express.Router();

freeAlcWineRouter.get("/", freeAclWineController.getAllFreeAlcWine);
freeAlcWineRouter.post("/", freeAclWineController.addFreeAlcWine);
freeAlcWineRouter.put("/:id", freeAclWineController.updateFreeAlcWine);
freeAlcWineRouter.delete("/:id", freeAclWineController.removeFreeAlcWine);
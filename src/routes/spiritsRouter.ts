import express from "express"
import { spiritController } from "../controllers/spirits/SpiritsController.ts"

export const spiritsRouter = express.Router()

spiritsRouter.get("/", spiritController.getAll)
spiritsRouter.post("/", spiritController.addSpirits);
spiritsRouter.get("/type/:type", spiritController.getByType);
spiritsRouter.put("/:id", spiritController.updateSpirits);
spiritsRouter.delete("/:id", spiritController.removeSpirits);

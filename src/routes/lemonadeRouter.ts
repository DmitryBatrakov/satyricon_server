import express from "express"
import { lemonadeController } from "../controllers/freeAlcohol/lemonade/lemonadeController.ts";

export const lemonadeRouter = express.Router();

lemonadeRouter.get("/", lemonadeController.getAllLemonade);
lemonadeRouter.post("/", lemonadeController.addLemonade);
lemonadeRouter.put("/:id", lemonadeController.updateLemonade);
lemonadeRouter.delete("/:id", lemonadeController.removeLemonade);

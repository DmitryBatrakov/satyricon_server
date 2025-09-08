import express from "express"
import { coffeeController } from "../controllers/freeAlcohol/coffee/coffeeController.ts";


export const coffeeRouter = express.Router();

coffeeRouter.get("/", coffeeController.getAllCoffee);
coffeeRouter.post("/", coffeeController.addCoffee);
coffeeRouter.put('/:id', coffeeController.updateCoffee);
coffeeRouter.delete('/:id', coffeeController.removeCoffee);

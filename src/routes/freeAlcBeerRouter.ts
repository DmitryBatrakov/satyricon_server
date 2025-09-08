import express from "express"
import { freeAlcBeerController } from "../controllers/freeAlcohol/freeBeer/freeBeerAlcController.ts";


export const freeAlcBeerRouter = express.Router();

freeAlcBeerRouter.get("/", freeAlcBeerController.getAllFreeAlcBeers);
freeAlcBeerRouter.post("/", freeAlcBeerController.addFreeAlcBeer);
freeAlcBeerRouter.put("/:id", freeAlcBeerController.updateFreeAlcBeer);
freeAlcBeerRouter.delete("/:id", freeAlcBeerController.removeFreeAlcBeer);
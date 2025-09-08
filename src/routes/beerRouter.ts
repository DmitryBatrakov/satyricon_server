import express from "express";
import { beerController } from "../controllers/beer/BeerController.ts";


export const beerRouter = express.Router();

beerRouter.get("/", beerController.getAllBeers);
beerRouter.post("/", beerController.addBeer);
beerRouter.get('/:type', beerController.getByType)
beerRouter.put("/:id", beerController.updateBeer);
beerRouter.delete('/:id', beerController.removeBeer);


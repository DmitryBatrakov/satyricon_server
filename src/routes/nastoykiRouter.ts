import express from "express";
import { nastoykiController } from "../controllers/nastoyki/NastoykiController.ts";

export const nastoykiRouter = express.Router();

nastoykiRouter.get('/', nastoykiController.getAllNastoyki);
nastoykiRouter.post('/', nastoykiController.addNastoyki);

nastoykiRouter.get('/prices', nastoykiController.getAllPrices);
nastoykiRouter.post('/prices', nastoykiController.addNastoykiPrices);
nastoykiRouter.put('/prices', nastoykiController.updateAllPrices);

nastoykiRouter.put('/:id', nastoykiController.updateNastoyki);
nastoykiRouter.delete('/:id', nastoykiController.removeNastoyki);
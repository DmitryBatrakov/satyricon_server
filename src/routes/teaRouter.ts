import express from "express"
import { teaController } from "../controllers/freeAlcohol/tea/teaController.ts";

export const teaRouter = express.Router();

teaRouter.get("/", teaController.getAllTea);
teaRouter.post("/", teaController.addTea);
teaRouter.put("/:id", teaController.updateTea);
teaRouter.delete("/:id", teaController.removeTea);

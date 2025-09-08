import { Request, Response, NextFunction } from "express";
import { FreeAlcBeerService } from "../../../services/freeAlcohol/freeBeer/freeAlcBeerService.ts";
import {
  BeerIdParamSchema,
  sanitizeBeerCreate,
  sanitizeBeerUpdate,
} from "../../../validation/beerValidator.ts";
import { HttpError } from "../../../errorHandler/HttpError.ts";
import { FreeAlcoholBeerDto } from "../../../model/FreeAlcohol.ts";
import { FreeAlcBeerServiceImplFirestore } from "../../../services/freeAlcohol/freeBeer/freeAlcBeerServiceImplFirestore.ts";

const freeAlcBeerService: FreeAlcBeerService =
  new FreeAlcBeerServiceImplFirestore();

export const freeAlcBeerController = {
  getAllFreeAlcBeers: async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const beers = await freeAlcBeerService.getAll();
      res.status(200).json(beers);
    } catch (err) {
      console.error(err);
      next(err);
    }
  },

  addFreeAlcBeer: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = sanitizeBeerCreate(req.body);
      const created = await freeAlcBeerService.add(dto);
      res.status(201).json(created);
    } catch (err) {
      console.error(err);
      next(err);
    }
  },

  updateFreeAlcBeer: async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { id } = BeerIdParamSchema.parse(req.params);
      if (!id) throw new HttpError(400, "Beer ID is required");
      const dto = sanitizeBeerUpdate(req.body) as FreeAlcoholBeerDto;
      const updated = await freeAlcBeerService.update(id, dto);
      res.status(200).json(updated);
    } catch (err) {
      console.error(err);
      next(err);
    }
  },

  removeFreeAlcBeer: async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { id } = BeerIdParamSchema.parse(req.params);
      if (!id) throw new HttpError(400, "Beer ID is required");
      await freeAlcBeerService.remove(id);
      res.status(204).send();
    } catch (err) {
      console.log(err);
      next(err);
    }
  },
};

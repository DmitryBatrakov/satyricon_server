import { Request, Response, NextFunction } from "express";
import { BeerService } from "../../services/beer/beerService.ts";
import { BeerServiceImplFirestore } from "../../services/beer/beerServiceImplFirestore.ts";
import { HttpError } from "../../errorHandler/HttpError.ts";
import {
  BeerIdParamSchema,
  sanitizeBeerCreate,
  sanitizeBeerUpdate,
} from "../../validation/beerValidator.ts";
import { BeerDto } from "../../model/Beer.ts";

const beerService: BeerService = new BeerServiceImplFirestore();

export const beerController = {
  getAllBeers: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const beers = await beerService.getAll();
       res.setHeader(
        "Cache-Control",
        "public, max-age=300, stale-while-revalidate=600"
      );
      res.json(beers);
    } catch (err) {
      next(err);
    }
  },

  getByType: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const raw = (req.params.type ?? "").trim();

      if (!raw) throw new HttpError(400, "Path parameter 'type' is required");

      const beers = await beerService.getByType(raw);
      res.status(200).json(beers);
    } catch (err) {
      next(err);
    }
  },

  addBeer: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = sanitizeBeerCreate(req.body);
      const created = await beerService.addBeer(dto);
      res.status(201).json(created);
    } catch (err) {
      console.error(err);
      next(err);
    }
  },

  updateBeer: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = BeerIdParamSchema.parse(req.params);
      if (!id) throw new HttpError(400, "Beer ID is required");
      const dto = sanitizeBeerUpdate(req.body) as BeerDto;
      const updated = await beerService.updateBeer(id, dto);
      res.json(updated);
    } catch (err) {
      console.error(err);
      next(err);
    }
  },

  removeBeer: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = BeerIdParamSchema.parse(req.params);
      if (!id) throw new HttpError(400, "Beer ID is required");
      await beerService.removeBeer(id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};

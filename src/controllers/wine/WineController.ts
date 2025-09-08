import { Request, Response, NextFunction } from "express";
import { WineService } from "../../services/wine/wineService.ts";
import { Wine, WineDto, WineTypes } from "../../model/Wine.ts";
import { HttpError } from "../../errorHandler/HttpError.ts";
import { WineServiceImplFirestore } from "../../services/wine/wineServiceImplFirestore.ts";
import {
    IdParamScheme,
    sanitizeWineCreate,
    sanitizeWineUpdate,
} from "../../validation/wineValidators.ts";

const wineService: WineService = new WineServiceImplFirestore();

export const wineController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const wines = await wineService.getAll();
            res.status(200).json(wines);
        } catch (err) {
            next(err);
        }
    },

    getByType: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const raw = String(req.params.type ?? "")
                .trim()
                .toLowerCase();

            if (!raw) {
                throw new HttpError(400, "Query parameter 'type' is required");
            }

            const allowed = Object.values(WineTypes) as WineTypes[];
            if (!allowed.includes(raw as WineTypes)) {
                throw new HttpError(
                    400,
                    `Invalid 'type'. Use one of: ${allowed.join(", ")}`
                );
            }

            const wines = await wineService.getByType(raw as WineTypes);
            res.status(200).json(wines);
        } catch (err) {
            next(err);
        }
    },

    addWine: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dto = sanitizeWineCreate(req.body);
            const created = await wineService.addWine(dto);
            res.status(201).json(created);
        } catch (err) {
            console.error("addWine error:", err);
            next(err);
        }
    },

    // updateWine: async (req: Request, res: Response, next: NextFunction) => {
    //   try {
    //     const id = req.params.id;

    //     if (!id) {
    //       throw new HttpError(400, "Wine ID is required");
    //     }

    //     const dto = sanitizeWineUpdate(req.body) as WineDto;
    //     const updated = await wineService.updateWine(id, dto);
    //     res.json(updated);
    //   } catch (err) {
    //     console.log(err)
    //     next(err);
    //   }
    // },

    updateWine: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = IdParamScheme.parse(req.params); 
            const dto = sanitizeWineUpdate(req.body) as WineDto;

            const updated = await wineService.updateWine(id, dto);

            res.status(200).json(updated);
        } catch (err) {
            next(err);
        }
    },

    removeWine: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;

            if (!id) {
                throw new HttpError(400, "Wine ID is required");
            }

            await wineService.removeWine(id);
            res.status(204).send();
        } catch (err) {
            next(err);
        }
    },
};

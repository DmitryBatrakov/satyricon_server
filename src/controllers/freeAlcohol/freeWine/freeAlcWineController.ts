import { Request, Response, NextFunction } from "express";
import { FreeAlcWineService } from "../../../services/freeAlcohol/freeWine/freeAlcWineService.ts";
import { FreeAlcWineServiceImplFirestore } from "../../../services/freeAlcohol/freeWine/freeAlcWineServiceImplFirestore.ts";
import { HttpError } from "../../../errorHandler/HttpError.ts";
import { FreeAlcoholWineDto } from "../../../model/FreeAlcohol.ts";
import { FreeAlcWineIdParamsSchema, sanitizeFreeAlcWineCreate, sanitizeFreeAlcWineUpdate } from "../../../validation/freeAlcWineValidator.ts";


const freeAlcWineService: FreeAlcWineService = new FreeAlcWineServiceImplFirestore();

export const freeAclWineController = {

    getAllFreeAlcWine: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const wines = await freeAlcWineService.getAll();
            res.status(200).json(wines)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },

    addFreeAlcWine: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dto = sanitizeFreeAlcWineCreate(req.body);
            const created = await freeAlcWineService.add(dto)
            res.status(201).json(created)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },

    updateFreeAlcWine: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = FreeAlcWineIdParamsSchema.parse(req.params);
            if (!id) throw new HttpError(400, "Wine ID is required");
            const dto = sanitizeFreeAlcWineUpdate(req.body) as FreeAlcoholWineDto;
            const updated = await freeAlcWineService.update(id, dto);
            res.status(200).json(updated)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },
    
    removeFreeAlcWine: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = FreeAlcWineIdParamsSchema.parse(req.params);
            if (!id) throw new HttpError(400, "Wine ID is required");
            await freeAlcWineService.remove(id)
            res.status(204).send();
        } catch (err) {
            console.error(err)
            next(err)
        }
    }
}
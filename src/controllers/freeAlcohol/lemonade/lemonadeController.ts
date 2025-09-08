import { Request, Response, NextFunction } from "express";
import { LemonadeService } from "../../../services/freeAlcohol/lemonade/lemonadeService.ts";
import { LemonadeServiceImplFirestore } from "../../../services/freeAlcohol/lemonade/lemonadeServiceImplFirestore.ts";
import { freeAclSimpleItemsIdParamSchema, sanitizeFreeAlcSimpleItemsSchemaCreate, sanitizeFreeAlcSimpleItemsSchemaUpdate } from "../../../validation/freeAclSimpleItemsValidator.ts";
import { HttpError } from "../../../errorHandler/HttpError.ts";
import { CraftLemonadeDto } from "../../../model/FreeAlcohol.ts";

const lemonadeService: LemonadeService = new LemonadeServiceImplFirestore();

export const lemonadeController = {
    getAllLemonade: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const lemonade = await lemonadeService.getAllLemonade();
            res.status(200).json(lemonade)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },

    addLemonade: async (req: Request, res: Response, next: NextFunction) => {
        try {
             const dto = sanitizeFreeAlcSimpleItemsSchemaCreate(req.body);
             const created = await lemonadeService.addLemonade(dto)
             res.status(200).json(created)
        } catch (err) {
            console.log(err)
            next(err)
        }
    },

    updateLemonade: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = freeAclSimpleItemsIdParamSchema.parse(req.params);
            if (!id) throw new HttpError(400, "Coffee ID is required");
            const dto = sanitizeFreeAlcSimpleItemsSchemaUpdate(req.body) as CraftLemonadeDto;
            const updated = await lemonadeService.updateLemonade(id, dto);
            res.status(200).json(updated)
        } catch (err) {
            console.error(err);    
            next(err);
        }
    },

    removeLemonade: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = freeAclSimpleItemsIdParamSchema.parse(req.params);
            await lemonadeService.removeLemonade(id)
            res.status(204).send()
        } catch (err) {
            console.error(err)
            next(err)
        }
    },
}
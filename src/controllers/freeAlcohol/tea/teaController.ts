import { Request, Response, NextFunction } from "express";
import { TeaService } from "../../../services/freeAlcohol/tea/teaService.ts";
import { TeaServiceImplFirestore } from "../../../services/freeAlcohol/tea/teaServiceImplFirestore.ts";
import { freeAclSimpleItemsIdParamSchema, sanitizeFreeAlcSimpleItemsSchemaCreate, sanitizeFreeAlcSimpleItemsSchemaUpdate } from "../../../validation/freeAclSimpleItemsValidator.ts";
import { HttpError } from "../../../errorHandler/HttpError.ts";
import { TeaDto } from "../../../model/FreeAlcohol.ts";


const teaService: TeaService = new TeaServiceImplFirestore();

export const teaController = {
    getAllTea: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const tea = await teaService.getAllTea();
            res.status(200).json(tea)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },

    addTea: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dto = sanitizeFreeAlcSimpleItemsSchemaCreate(req.body);
            const created = await teaService.addTea(dto);
            res.status(200).json(created)
        } catch (err) {
            console.error(err)
            next(err)
        }
    }, 

    updateTea: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = freeAclSimpleItemsIdParamSchema.parse(req.params);
            if (!id) throw new HttpError(400, "Tea ID is required");
            const dto = sanitizeFreeAlcSimpleItemsSchemaUpdate(req.body) as TeaDto;
            const updated = await teaService.updateTea(id, dto)
            res.status(200).json(updated)
        } catch (err) {
            console.error(err)
            next(err)
        }
    }, 

    removeTea: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = freeAclSimpleItemsIdParamSchema.parse(req.params);
            if (!id) throw new HttpError(400, "Tea ID is required");
            await teaService.removeTea(id)
            res.status(204).send() 
        } catch (err) {
            console.error(err)
            next(err)
        }
    }
}
import { Request, Response, NextFunction } from "express";
import { SpiritsService } from "../../services/spirits/spiritsService.ts";
import { SpiritsServiceImplFirestore } from "../../services/spirits/spiritsServiceImplFirestore.ts";
import { HttpError } from "../../errorHandler/HttpError.ts";
import { SpiritsDto, SpiritsTypes } from "../../model/Spirits.ts";
import { GetByTypeSchema, sanitizeSpiritsCreate, sanitizeSpiritsUpdate } from "../../validation/spiritsValidator.ts";


const spiritsService: SpiritsService = new SpiritsServiceImplFirestore();

export const spiritController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const spirits = await spiritsService.getAll();
            res.status(200).json(spirits)        
        } catch (err) {
             console.error(err);
            next(err)
        }
    }, 

    getByType: async (req: Request, res: Response, next: NextFunction) => {
        try {
             console.log("GET /type/:type → params:", req.params);
            const { type } = GetByTypeSchema.parse({ type: req.params.type });
            const spirits = await spiritsService.getByType(type as SpiritsTypes);
            res.status(200).json(spirits);
        } catch (err) { 
            console.error("Error in getByType:", err); 
            next(err); 
        }
    },

    addSpirits: async (req: Request, res: Response, next: NextFunction) =>{
        try {
            const dto = sanitizeSpiritsCreate(req.body)
            const created = await spiritsService.addSpirits(dto)
            res.status(201).json(created)

        } catch (err) {
           console.error("addSpirits error:", err);
            
            next(err)
        }
    },

    updateSpirits: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;

            if(!id) throw new HttpError(400, "Spirits id is required");

            const dto = sanitizeSpiritsUpdate(req.body) as SpiritsDto;
            const update = await spiritsService.updateSpirits(id, dto);
            res.json(update)
        } catch (err) {
            console.error(err);
            
            next(err);
        }
    },

    removeSpirits: async(req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;

            if(!id) throw new HttpError(400, "Spirits ID is required");

            await spiritsService.removeSpirits(id)
            res.status(204).send()
        } catch (err) {
            next(err)
        }
    }
}
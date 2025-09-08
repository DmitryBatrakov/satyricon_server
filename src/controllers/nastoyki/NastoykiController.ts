import { NextFunction, Request, Response } from "express"
import { NastoykiService } from "../../services/nastoyki/nastoykiService.ts"
import { NastoykiServiceImplFirestore } from "../../services/nastoyki/nastoykiServiceImplFirestore.ts"
import { HttpError } from "../../errorHandler/HttpError.ts"
import { NastoykiDto, NastoykiPricesDto } from "../../model/Nastoyki.ts"
import { sanitizeNastoykiCreate, sanitizeNastoykiPricesCreate, sanitizeNastoykiPricesUpdate, sanitizeNastoykiUpdate } from "../../validation/nastoykiValidator.ts"


const nastoykiService: NastoykiService = new NastoykiServiceImplFirestore();

export const nastoykiController = {

    //============================Nastoyki==============================
    getAllNastoyki: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const nastoyki = await nastoykiService.getAllNastoyki();
            res.status(200).json(nastoyki)
        } catch (err) {
            console.error(err)
            next(err)
        }        
    },

    addNastoyki: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dto = sanitizeNastoykiCreate(req.body)
            const created = await nastoykiService.addNastoyki(dto)
            res.status(200).json(created)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },

    updateNastoyki: async (req: Request, res: Response, next: NextFunction) => {
        try {
           const id = req.params.id;
           
           if (!id) throw new HttpError(400, "Nastoyki ID is required");
           const dto = sanitizeNastoykiUpdate(req.body) as NastoykiDto;
           const updated = await nastoykiService.updateNastoyki(id, dto)
           res.json(updated)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },

    removeNastoyki: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;

            if(!id) throw new HttpError(400, "Nastoyka ID is required");

            await nastoykiService.removeNastoyki(id)
            res.status(200).send()
        } catch (err) {
            console.error(err)
            next(err);
        }
    },

    //===============================Prices============================

    getAllPrices: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const prices = await nastoykiService.getAllPrices();
            if(!prices) throw new HttpError(400, "Prices not found");
            res.status(200).json(prices)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },

    addNastoykiPrices: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const prices = sanitizeNastoykiPricesCreate(req.body);
            const created = await nastoykiService.addNastoykiPrices(prices)
            res.status(201).json(created)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },

    updateAllPrices: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const prices = sanitizeNastoykiPricesUpdate(req.body);
            const updated = await nastoykiService.updateAllPrices(prices);
            res.status(200).json(updated);
        } catch (err) {
            console.error(err);
            next(err);
        }
    }
}
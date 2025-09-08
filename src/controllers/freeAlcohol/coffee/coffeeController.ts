import { Request, Response, NextFunction } from "express";
import { CoffeeService } from "../../../services/freeAlcohol/coffee/coffeeService.ts";
import { CoffeeServiceImplFirestore } from "../../../services/freeAlcohol/coffee/coffeeServiceImplFirestore.ts";
import { HttpError } from "../../../errorHandler/HttpError.ts";
import { CoffeeDto } from "../../../model/FreeAlcohol.ts";
import { freeAclSimpleItemsIdParamSchema, sanitizeFreeAlcSimpleItemsSchemaCreate, sanitizeFreeAlcSimpleItemsSchemaUpdate } from "../../../validation/freeAclSimpleItemsValidator.ts";


const coffeeService: CoffeeService = new CoffeeServiceImplFirestore();

export const coffeeController = {
    getAllCoffee: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const coffee = await coffeeService.getAllCoffee();
            res.json(coffee)
        } catch (err) {
            next(err)
        }
    },

    addCoffee: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dto = sanitizeFreeAlcSimpleItemsSchemaCreate(req.body);
            const created = await coffeeService.addCoffee(dto)
            res.status(201).json(created)
        } catch (err) {
            console.error(err)
            next(err)
        }
    },

    updateCoffee: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = freeAclSimpleItemsIdParamSchema.parse(req.params);
            if (!id) throw new HttpError(400, "Coffee ID is required");
            const dto = sanitizeFreeAlcSimpleItemsSchemaUpdate(req.body) as CoffeeDto;
            const updated = await coffeeService.updateCoffee(id, dto)
            res.status(200).json(updated)
        } catch (err) {
            console.log(err)
            next(err)
        }
    },

    removeCoffee: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = freeAclSimpleItemsIdParamSchema.parse(req.params);
            await coffeeService.removeCoffee(id)
            res.status(204).send()
        } catch (err) {
            console.error(err)
            next(err)
        }
    },
}
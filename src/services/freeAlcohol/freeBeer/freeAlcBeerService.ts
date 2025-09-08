import { FreeAlcoholBeer, FreeAlcoholBeerDto } from "../../../model/FreeAlcohol.ts";

export interface FreeAlcBeerService {
    getAll: () => Promise<FreeAlcoholBeer[]>;
    add: (dto: FreeAlcoholBeerDto) => Promise<FreeAlcoholBeer>;
    update: (id: string, dto: FreeAlcoholBeerDto) => Promise<FreeAlcoholBeer>;
    remove: (id: string) => Promise<void>    
}
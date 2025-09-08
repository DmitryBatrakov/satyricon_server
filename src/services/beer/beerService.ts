import { Beer, BeerDto } from "../../model/Beer.ts";

export interface BeerService {
    getAll: () => Promise<Beer[]>;
    getByType: (type: string) => Promise<Beer[]>
    addBeer: (dto: BeerDto) => Promise<Beer>;
    updateBeer: (id: string, dto: BeerDto) => Promise<Beer>;
    removeBeer: (id: string) => Promise<void>
}
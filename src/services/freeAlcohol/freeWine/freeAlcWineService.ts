import { FreeAlcoholWine, FreeAlcoholWineDto } from "../../../model/FreeAlcohol.ts";


export interface FreeAlcWineService {
    getAll: () => Promise<FreeAlcoholWine[]>;
    add: (dto: FreeAlcoholWineDto) => Promise<FreeAlcoholWine>;
    update: (id: string, dto: FreeAlcoholWineDto) => Promise<FreeAlcoholWine>;
    remove: (id: string) => Promise<void>;
}

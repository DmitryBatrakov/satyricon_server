import { CraftLemonade, CraftLemonadeDto } from "../../../model/FreeAlcohol.ts";


export interface LemonadeService {
    getAllLemonade: () => Promise<CraftLemonade[]>;
    addLemonade: (dto: CraftLemonadeDto) => Promise<CraftLemonade>
    updateLemonade: (id: string, dto: CraftLemonadeDto) => Promise<CraftLemonade>
    removeLemonade: (id: string) => Promise<void>;
}
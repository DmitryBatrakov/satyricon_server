import { Coffee, CoffeeDto, CraftLemonade, CraftLemonadeDto, Tea, TeaDto } from "../../../model/FreeAlcohol.ts";


export interface CoffeeService {
    getAllCoffee: () => Promise<Coffee[]>;
    addCoffee: (dto: CoffeeDto) => Promise<Coffee>
    updateCoffee: (id: string, dto: CoffeeDto) => Promise<Coffee>
    removeCoffee: (id: string) => Promise<void>;
}
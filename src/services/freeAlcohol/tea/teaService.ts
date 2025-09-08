import { Tea, TeaDto } from "../../../model/FreeAlcohol.ts";


export interface TeaService {
    getAllTea: () => Promise<Tea[]>;
    addTea: (dto: TeaDto) => Promise<Tea>
    updateTea: (id: string, dto: TeaDto) => Promise<Tea>
    removeTea: (id: string) => Promise<void>;
}
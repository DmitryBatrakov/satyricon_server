import { Nastoyki, NastoykiDto, NastoykiPrices, NastoykiPricesDto } from "../../model/Nastoyki.ts";


export interface NastoykiService {
    getAllNastoyki: () => Promise<Nastoyki[]>;
    addNastoyki: ( dto: NastoykiDto) => Promise<Nastoyki>;
    updateNastoyki: (id: string, dto: NastoykiDto) => Promise<Nastoyki>;
    removeNastoyki: (id: string) => Promise<void>;
    
    
    
    getAllPrices: () => Promise<NastoykiPrices>;
    addNastoykiPrices: (dto: NastoykiPricesDto) => Promise<NastoykiPrices>
    updateAllPrices: (dto: Partial<NastoykiPricesDto>) => Promise<NastoykiPrices>
}
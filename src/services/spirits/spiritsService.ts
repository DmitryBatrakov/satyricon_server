import { Spirits, SpiritsDto, SpiritsTypes } from "../../model/Spirits.ts";


export interface SpiritsService {
    getAll: () => Promise<Spirits[]>;
    getByType: (type: SpiritsTypes) => Promise<Spirits[]>
    addSpirits: (dto: SpiritsDto) => Promise<Spirits>;
    updateSpirits: (id: string, dto: SpiritsDto) => Promise<Spirits>;
    removeSpirits: (id: string) => Promise<void>;
}
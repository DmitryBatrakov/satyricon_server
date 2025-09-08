import { Wine, WineDto, WineTypes } from "../../model/Wine.ts";

export interface WineService {
  getAll: () => Promise<Wine[]>;
  getByType: (type: WineTypes) => Promise<Wine[]>;
  addWine: (dto: WineDto) => Promise<Wine>;
  updateWine: (id: string, dto: WineDto) => Promise<Wine>;
  removeWine: (id: string) => Promise<void>;
}

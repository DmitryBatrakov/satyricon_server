import { boolean, z } from "zod"
import type { FreeAlcoholBeerDto, FreeAlcoholWine, FreeAlcoholWineDto  } from "../model/FreeAlcohol.ts"
import { NAME_REGEX } from "../utils/tools.ts";

const NameSchema = z
.string()
.trim()
.min(1, "Name is required")
.max(80, "Name must be as most 80 character")
.regex(NAME_REGEX, "name contains invalid characters");


const FreeAlcWineScheme = z.object({
    name: NameSchema,
    glassPrice: z.coerce.number().positive().max(5000).optional(),
    bottlePrice: z.coerce.number().positive().max(9000),
    isAvailable: z.coerce.boolean(),
}).strict();

export const freeAlcWineCreateSchema = FreeAlcWineScheme;
export const freeAlcWineUpdateSchema = FreeAlcWineScheme.partial();

export const FreeAlcWineIdParamsSchema = z.object({
    id: z.string().trim().min(1),
}).strict();

export function sanitizeFreeAlcWineCreate(input: unknown): FreeAlcoholWineDto {
    return freeAlcWineCreateSchema.parse(input)
}

export function sanitizeFreeAlcWineUpdate(input: unknown): Partial<FreeAlcoholWineDto> {
    return freeAlcWineUpdateSchema.parse(input)
}

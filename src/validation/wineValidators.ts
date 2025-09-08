import { z } from "zod";
import { WineTypes } from "../model/Wine.ts";
import type { WineDto } from "../model/Wine.ts";
import { NAME_REGEX } from "../utils/tools.ts";

const wineTypeValues = Object.values(WineTypes) as [string, ...string[]];

const TypeScheme = z
  .string()
  .trim()
  .transform((s) => s.toLowerCase())
  .pipe(z.enum(wineTypeValues));


const NameScheme = z
  .string()
  .trim()
  .min(1, "name is required")
  .max(80, "name must be at most 80 characters")
  .regex(NAME_REGEX, "name contains invalid characters");


const Base = z.object({
  name: NameScheme,
  type: TypeScheme,
  glassPrice:  z.coerce.number().nonnegative().max(100000).optional(),
  bottlePrice: z.coerce.number().nonnegative().max(100000),
  glassVolume: z.coerce.number().positive().max(1000),
  bottleVolume:z.coerce.number().positive().max(5000),
  isAvailable: z.coerce.boolean(),
}).strict();

export const WineCreateScheme = Base;

export const WineUpdateScheme = Base.partial().superRefine((data, ctx) => {
  if (Object.keys(data).length === 0) {
    ctx.addIssue({  code: "custom", message: "At least one field must be provided for update", path: [] });
  }
});

export const IdParamScheme = z.object({
  id: z.string().trim().min(1),
}).strict();

export const GetByTypeScheme = z.object({
  type: TypeScheme,
}).strict();

export function sanitizeWineCreate(input: unknown): WineDto {
  return WineCreateScheme.parse(input);
}
export function sanitizeWineUpdate(input: unknown): Partial<WineDto> {
  return WineUpdateScheme.parse(input);
}

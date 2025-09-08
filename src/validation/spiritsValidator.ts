import { z } from "zod";
import { SpiritsTypes } from "../model/Spirits.ts";
import type { SpiritsDto } from "../model/Spirits.ts";
import { NAME_REGEX } from "../utils/tools.ts";

const spiritsTypeValues = Object.values(SpiritsTypes) as [string, ...string[]];

const TypeSchema = z
  .string()
  .trim()
  .transform((s) => s.toLowerCase())
  .pipe(z.enum(spiritsTypeValues));

const NameScheme = z
    .string()
    .trim()
    .min(1, "name is required")
    .max(80, "name must be at most 80 characters")
    .regex(NAME_REGEX, "Name can contain only letters and spaces");


const Base = z.object({
  name: NameScheme,
  type: TypeSchema,
  volume: z.coerce.number().positive().max(5000),
  price: z.coerce.number().nonnegative().max(100000),
  isAvailable: z.coerce.boolean(),
}).strict();

export const SpiritsCreateSchema = Base;

export const SpiritsUpdateSchema = Base.partial().superRefine((data, ctx) => {
  if (Object.keys(data).length === 0) {
    ctx.addIssue({ code: "custom", message: "At least one field must be provided for update", path: [] });
  }
});


export const IdParamSchema = z.object({
  id: z.string().trim().min(1),
}).strict();

export const GetByTypeSchema = z.object({
  type: TypeSchema,
}).strict();

export function sanitizeSpiritsCreate(input: unknown): SpiritsDto {
  return SpiritsCreateSchema.parse(input);
}

export function sanitizeSpiritsUpdate(input: unknown): Partial<SpiritsDto> {
  return SpiritsUpdateSchema.parse(input);
}

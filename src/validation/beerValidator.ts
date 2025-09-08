import { z } from "zod";
import type { BeerDto } from "../model/Beer.ts";
import { NAME_REGEX } from "../utils/tools.ts";

const TypeSchema = z.string().trim().toLowerCase();

const NameSchema = z
  .string()
  .trim()
  .min(1, "name is required")
  .max(80, "name must be at most 80 characters")
  .regex(NAME_REGEX, "name contains invalid characters");

const Base = z.object({
  name: NameSchema,
  type: TypeSchema,
  volume: z.coerce.number().positive().max(5000),
  price: z.coerce.number().nonnegative().max(100000),
  isAvailable: z.coerce.boolean(),
}).strict();

export const BeerCreateSchema = Base;
export const BeerUpdateSchema = Base.partial(); 

export const BeerIdParamSchema = z.object({
  id: z.string().trim().min(1),
}).strict();

export function sanitizeBeerCreate(input: unknown): BeerDto {
  return BeerCreateSchema.parse(input);
}

export function sanitizeBeerUpdate(input: unknown): Partial<BeerDto> {
  return BeerUpdateSchema.parse(input);
}

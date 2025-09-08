import { z } from "zod"
import type { CoffeeDto } from "../model/FreeAlcohol.ts"
import { NAME_REGEX } from "../utils/tools.ts";

const NameSchema = z
  .string()
  .trim()
  .min(1, "Name is required")
  .max(80, "Name must be as most 80 characters")
  .regex(NAME_REGEX, "name contains invalid characters");

const FreeAclSimpleItems = z.object({
  name: NameSchema,
  price: z.coerce.number().positive().max(5000)
}).strict();

export const freeAclSimpleItemsCreateSchema = FreeAclSimpleItems;
export const freeAclSimpleItemsUpdateSchema = FreeAclSimpleItems.partial();

export const freeAclSimpleItemsIdParamSchema = z.object({
  id: z.string().trim().min(1),
}).strict()

export function sanitizeFreeAlcSimpleItemsSchemaCreate(input: unknown): CoffeeDto {
  return freeAclSimpleItemsCreateSchema.parse(input)
}

export function sanitizeFreeAlcSimpleItemsSchemaUpdate(input: unknown): Partial<CoffeeDto> {
  return freeAclSimpleItemsUpdateSchema.parse(input)
}
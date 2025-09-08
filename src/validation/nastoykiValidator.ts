import { z } from 'zod';
import { NAME_REGEX } from '../utils/tools.ts';

export const NastoykiTypeSchema= z 
    .string()
    .trim()
    .min(1, "type is required")
    .max(30)
    .transform((s) => s.toLowerCase());

export const NastoykiNameSchema= z 
    .string()
    .trim()
    .min(1, "name is required")
    .max(80, "name must be at most 80 characters")
    .regex(NAME_REGEX, "name contains invalid characters");

export const NastoykiDtoSchema= z
    .object({
        name: NastoykiNameSchema,
        type: NastoykiTypeSchema,
        isAvailable: z.coerce.boolean(),
    })    
    .strict();

export const NastoykiPricesDtoSchema= z
    .object({
        shotPrice: z.coerce.number().nonnegative(),
        doubleShotPrice: z.coerce.number().nonnegative(),
        setFourPrice: z.coerce.number().nonnegative(),
        setSixPrice: z.coerce.number().nonnegative()
    })
    .strict();

export const NastoykiUpdateSchema= NastoykiDtoSchema.partial().superRefine((data, ctx) => {
    if (Object.keys(data).length === 0) {
        ctx.addIssue({
            code: "custom",
            message: "At least one field must be provided for update",
            path: [],
        })
    }
}) ;   

export const NastoykiPricesUpdateSchema= NastoykiPricesDtoSchema.partial().superRefine((data, ctx) => {
    if (Object.keys(data).length === 0) {
        ctx.addIssue({
            code: "custom",
            message: "At least one price field must be provided for update",
            path: []
        })
    }
});

export function sanitizeNastoykiCreate(input: unknown) {
    return NastoykiDtoSchema.parse(input)
}    

export function sanitizeNastoykiUpdate(input: unknown) {
    return NastoykiUpdateSchema.parse(input)
}

export function sanitizeNastoykiPricesCreate(input: unknown) {
    return NastoykiPricesDtoSchema.parse(input)
}

export function sanitizeNastoykiPricesUpdate(input: unknown) {
    return NastoykiPricesUpdateSchema.parse(input)
}


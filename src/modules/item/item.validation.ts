
import { z } from "zod";

const itemIdSchema = z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid item ID");

export const createItemSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(2, "Name must be at least 2 characters")
            .max(100, "Name must be at most 100 characters"),

        description: z
            .string()
            .trim()
            .max(500, "Description must be at most 500 characters")
            .optional(),
    })
    .strict();

export const updateItemSchema = createItemSchema
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field is required to update an item",
    });

export const itemIdParamSchema = z
    .object({
        id: itemIdSchema,
    })
    .strict();

export type CreateItemInput = z.infer<typeof createItemSchema>;
export type UpdateItemInput = z.infer<typeof updateItemSchema>;
export type ItemIdParam = z.infer<typeof itemIdParamSchema>;

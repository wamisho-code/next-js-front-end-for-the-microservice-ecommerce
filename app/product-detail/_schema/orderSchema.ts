import { z } from "zod";

export const orderSchema = z.object({
    quantity: z.number()
        .int("Quantity must be an integer")
        .min(1, "Quantity must be at least 1"),
});
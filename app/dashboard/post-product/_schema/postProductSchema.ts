import { PostProductData } from "@/app/_dtos/PostProductDto";
import z from "zod";

export const postProductSchema=z.object({
    name:z.string()
    .trim()
    .min(2, "Full product name must be at least 2 characters")
    .max(100, "Full name is too long"),
    description:z.string()
    .trim()
    .min(2, "Description must be at least 3 characters")
    .max(10000, "Description is too long"),
    price: z.number({ error: "Price is required" })
        .positive("Price must be greater than zero"),
    stockQuantity: z.number({ error: "Quantity is required" })
        .int("Stock quantity must be a whole number")
        .min(1, "Quantity must be greater or equal to one"),
    imageUrl:z.string()
    .trim()
    .min(12, "Image must be at least 12 characters")
    .max(1000, "Url is too long")
    .url("Image URL must be a valid URL"),
    category: z
    .string()
    .min(1, "Category is required")
    .max(50, "Category cannot exceed 50 characters"),
})satisfies z.ZodType<PostProductData>
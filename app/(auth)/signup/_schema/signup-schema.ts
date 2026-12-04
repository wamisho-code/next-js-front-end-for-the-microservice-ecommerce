import { RegisterDto } from "@/app/_dtos/RegisterDto";
import z from "zod";

export const registerSchema=z.object({
    fullName: z
        .string()
        .trim()
        .min(3, "Full name must be at least 3 characters")
        .max(100, "Full name is too long"),
    email: z.string().trim().pipe(z.email("Enter a valid email address")),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Za-z]/, "Password must contain a letter")
        .regex(/[0-9]/, "Password must contain a number"),
    phone: z
        .string()
        .trim()
        .regex(/^(\+251|0)[79]\d{8}$/, "Use 09XXXXXXXX, 07XXXXXXXX or +251XXXXXXXXX"),
})satisfies z.ZodType<RegisterDto>;

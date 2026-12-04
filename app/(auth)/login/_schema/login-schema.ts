import { LoginRequestDto } from "@/app/_dtos/LoginRequestDto";
import z from "zod";

export const loginSchema=z.object({
    email: z.string().trim().pipe(z.email("Enter a valid email address")),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Za-z]/, "Password must contain a letter")
        .regex(/[0-9]/, "Password must contain a number")
})satisfies z.ZodType<LoginRequestDto>;

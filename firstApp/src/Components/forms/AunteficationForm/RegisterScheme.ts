import { z } from "zod";

export const RegisterScheme = z.object({
    username: z.string()
        .trim()
        .min(1, "Вкажіть ім’я користувача")
        .max(256, "Ім’я користувача задовге")
        .regex(/^[a-zA-Z0-9._@+-]+$/, "Ім’я містить недопустимі символи"),
    email: z.string().trim().email("Вкажіть коректний email"),
    address: z.string().trim().max(500, "Адреса задовга").optional(),
    password: z.string()
        .min(8, "Пароль має містити щонайменше 8 символів")
        .regex(/[a-z]/, "Додайте малу літеру")
        .regex(/[A-Z]/, "Додайте велику літеру")
        .regex(/[0-9]/, "Додайте цифру")
        .regex(/[^A-Za-z0-9]/, "Додайте спеціальний символ"),
    confirmPassword: z.string().min(1, "Підтвердьте пароль"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Паролі не збігаються",
    path: ["confirmPassword"],
});

export type RegisterSchemeInput = z.input<typeof RegisterScheme>;
export type RegisterSchemeOutput = z.output<typeof RegisterScheme>;

import { z } from "zod";

export const LoginScheme = z.object({
    email: z.string().trim().email("Вкажіть коректний email"),
    password: z.string().min(1, "Вкажіть пароль"),
});

export type LoginSchemeInput = z.input<typeof LoginScheme>;
export type LoginSchemeOutput = z.output<typeof LoginScheme>;

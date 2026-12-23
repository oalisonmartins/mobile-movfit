import z from "zod"
import { emailSchema } from "./email"
import { strongPasswordSchema } from "./strong-password"

export const signUpSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe um nome válido.")
    .max(50, "Use no máximo 50 caracteres."),
  email: emailSchema,
  password: strongPasswordSchema,
})

export type SignUpSchema = z.infer<typeof signUpSchema>

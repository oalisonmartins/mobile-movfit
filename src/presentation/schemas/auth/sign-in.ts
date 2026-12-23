import z from "zod"
import { emailSchema } from "./email"

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Informe sua senha."),
})

export type SignInSchema = z.infer<typeof signInSchema>

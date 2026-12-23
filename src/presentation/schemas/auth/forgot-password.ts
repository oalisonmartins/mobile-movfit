import z from "zod"
import { emailSchema } from "./email"

export const forgotPasswordSchema = z.object({
  email: emailSchema,
})

export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>

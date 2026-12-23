import z from "zod"
import { strongPasswordSchema } from "./strong-password"

export const resetPasswordSchema = z.object({
  newPassword: strongPasswordSchema,
})

export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>

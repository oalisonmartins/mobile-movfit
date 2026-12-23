import z from "zod"
import { strongPasswordSchema } from "./strong-password"

export function changePasswordSchema(hasPassword: boolean) {
  return z
    .object({
      currentPassword: hasPassword
        ? z.string().min(1, "Informe sua senha atual.")
        : z.string(),
      newPassword: strongPasswordSchema,
      confirmPassword: strongPasswordSchema,
    })
    .refine(
      ({ newPassword, confirmPassword }) => {
        return newPassword === confirmPassword
      },
      {
        message: "As senhas não coincidem.",
        path: ["confirmPassword"],
      },
    )
}

export type ChangePasswordSchema = z.infer<
  ReturnType<typeof changePasswordSchema>
>

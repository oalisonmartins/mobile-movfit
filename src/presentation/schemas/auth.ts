import { z } from "zod"
import { PASSWORD_RULES } from "@/constants/password-rules"

export const strongPassword = z.string().refine(value => {
  return PASSWORD_RULES.every(rule => rule.test(value))
}, "A senha ainda não atende aos requisitos")

export const signinSchema = z.object({
  email: z.email("Informe um e-mail válido"),
  password: z.string().min(1, "Informe sua senha"),
})

export const signupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome")
    .max(100, "Use no máximo 100 caracteres"),
  email: z.email("Informe um e-mail válido"),
  password: strongPassword,
})

export const forgotPasswordSchema = z.object({
  email: z.email("Informe um e-mail válido"),
})

export const resetPasswordSchema = z.object({
  newPassword: strongPassword,
})

export const changePasswordSchema = (hasPassword: boolean) =>
  z
    .object({
      currentPassword: hasPassword
        ? z.string().min(1, "Informe a senha atual")
        : z.string(),
      newPassword: strongPassword,
      confirmPassword: z.string().min(1, "Repita a nova senha"),
    })
    .refine(data => data.newPassword === data.confirmPassword, {
      message: "As senhas não são iguais",
      path: ["confirmPassword"],
    })

export type SigninSchema = z.infer<typeof signinSchema>
export type SignupSchema = z.infer<typeof signupSchema>
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>
export type ChangePasswordSchema = z.infer<
  ReturnType<typeof changePasswordSchema>
>

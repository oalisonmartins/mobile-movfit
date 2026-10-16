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
  name: z.string().trim().min(2, "Informe seu nome"),
  email: z.email("Informe um e-mail válido"),
  password: strongPassword,
})

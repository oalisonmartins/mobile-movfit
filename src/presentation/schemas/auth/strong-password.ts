import z from "zod"
import { PASSWORD_RULES } from "@/presentation/constants/password-rules"

export const strongPasswordSchema = z.string().refine(value => {
  return PASSWORD_RULES.every(rule => {
    return rule.test(value)
  })
}, "A senha não atende aos requisitos.")

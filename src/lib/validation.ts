import { z } from "zod"

export const PASSWORD_RULES = [
  { id: "length", label: "Mínimo de 8 caracteres", test: (v: string) => v.length >= 8 },
  { id: "upper", label: "Uma letra maiúscula", test: (v: string) => /[A-Z]/.test(v) },
  { id: "lower", label: "Uma letra minúscula", test: (v: string) => /[a-z]/.test(v) },
  { id: "number", label: "Um número", test: (v: string) => /[0-9]/.test(v) },
  { id: "symbol", label: "Um símbolo", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
] as const

export const strongPassword = z
  .string()
  .refine(v => PASSWORD_RULES.every(rule => rule.test(v)), "A senha ainda não atende aos requisitos")

export const signinSchema = z.object({
  email: z.email("Informe um e-mail válido"),
  password: z.string().min(1, "Informe sua senha"),
})

export const signupSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome"),
  email: z.email("Informe um e-mail válido"),
  password: strongPassword,
})

const hasAtMostTwoDecimals = (value: number) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-6

/** Campo numérico digitado como texto ("68,4") */
export const decimalText = (label: string, min: number, max: number, unit: string) =>
  z
    .string()
    .trim()
    .min(1, `Informe ${label}`)
    .transform(v => Number(v.replace(",", ".")))
    .refine(v => Number.isFinite(v), "Informe um número")
    .refine(v => v >= min, `Mínimo de ${min} ${unit}`)
    .refine(v => v <= max, `Máximo de ${max} ${unit}`)
    .refine(hasAtMostTwoDecimals, "Use no máximo 2 casas decimais")

export const weightText = decimalText("o peso", 20, 400, "kg")
export const heightText = decimalText("a altura", 100, 250, "cm").refine(Number.isInteger, "Use um valor inteiro em cm")
export const measureText = decimalText("a medida", 1, 300, "cm")

/** "DD/MM/AAAA" → "YYYY-MM-DD" (ou null se inválida) */
export const parseBrDate = (value: string) => {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim())
  if (!m) return null
  const [, d, mo, y] = m
  const iso = `${y}-${mo}-${d}`
  const date = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== iso) return null
  return iso
}

/** Máscara simples DD/MM/AAAA */
export const maskBrDate = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 8)
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean).join("/")
}

export const birthDateText = z
  .string()
  .refine(v => parseBrDate(v) !== null, "Informe uma data válida (DD/MM/AAAA)")
  .refine(v => {
    const iso = parseBrDate(v)
    if (!iso) return false
    const age = (Date.now() - new Date(iso).getTime()) / (365.25 * 24 * 3600 * 1000)
    return age >= 13 && age <= 100
  }, "Você precisa ter entre 13 e 100 anos")

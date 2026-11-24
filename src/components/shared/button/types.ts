import type { Theme } from "@/constants/theme"

export type ButtonVariant = keyof Theme["colors"]["button"]

export type ButtonSize = "sm" | "default" | "lg"

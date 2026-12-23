import type { Theme } from "@/shared/theme"

export type ButtonVariant = keyof Theme["colors"]["button"]

export type ButtonSize = "sm" | "default" | "lg"

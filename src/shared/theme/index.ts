import { colors } from "./colors"
import { brandGradient } from "./gradients"
import { radii, sizes, spacing, zIndex } from "./layout"
import { motion } from "./motion"
import { darkPalette, lightPalette } from "./palette"
import { shadows } from "./shadows"
import { fontSize, fonts, typography } from "./typography"

export type { ToneName } from "@/shared/theme/colors/semantic"
export type { Colors } from "./colors"
export { gradients } from "./gradients"
export type { Palette } from "./palette"
export {
  colors,
  fontSize,
  fonts,
  motion,
  radii,
  shadows,
  sizes,
  spacing,
  typography,
  zIndex,
}

const base = {
  fonts,
  fontSize,
  typography,
  radii,
  spacing,
  sizes,
  motion,
  zIndex,
}

export const lightTheme = {
  scheme: "light" as const,
  colors: colors.light,
  shadows: shadows.light,
  gradients: brandGradient(lightPalette),
  ...base,
}

export const darkTheme = {
  scheme: "dark" as const,
  colors: colors.dark,
  shadows: shadows.dark,
  gradients: brandGradient(darkPalette),
  ...base,
}

export type Theme = typeof lightTheme | typeof darkTheme
export type Scheme = Theme["scheme"]

export const theme = {
  light: lightTheme,
  dark: darkTheme,
}

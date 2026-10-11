import type { ComponentType } from "react"
import { Text as RNText, type TextProps } from "react-native"

import { useTheme } from "@/theme/ThemeProvider"
import type { typography } from "@/theme/theme"

export type TypographyVariant = keyof typeof typography

export type TextTone =
  | "primary"
  | "secondary"
  | "muted"
  | "placeholder"
  | "brand"
  | "onBrand"
  | "success"
  | "warning"
  | "info"
  | "danger"
  | "nightText"
  | "nightAccent"

export interface MTextProps extends TextProps {
  variant?: TypographyVariant
  tone?: TextTone
  color?: string
}

export function Text({ variant = "body", tone = "primary", color, style, ...rest }: MTextProps) {
  const { colors: c, typography } = useTheme()
  const p = c.palette
  const tones: Record<TextTone, string> = {
    primary: c.text.primary,
    secondary: c.text.secondary,
    muted: c.text.muted,
    placeholder: c.text.placeholder,
    brand: c.text.brand,
    onBrand: c.text.onBrand,
    success: p.successInk,
    warning: p.warningInk,
    info: p.infoInk,
    danger: c.text.danger,
    nightText: p.nightText,
    nightAccent: p.nightAccent,
  }
  return (
    <RNText
      maxFontSizeMultiplier={1.4}
      {...rest}
      style={[typography[variant], { color: color ?? tones[tone] }, style]}
    />
  )
}

/** Tipo de ícone compatível com lucide-react-native */
export type IconComponent = ComponentType<{ size?: number; color?: string; strokeWidth?: number }>

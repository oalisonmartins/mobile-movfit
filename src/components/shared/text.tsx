import { Text as RNText, type TextProps as RNTextProps } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { typography } from "@/constants/theme"

export type Tone =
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

export interface TextProps extends RNTextProps {
  variant?: keyof typeof typography
  tone?: Tone
  color?: string
}

export const Text = ({
  variant = "body",
  tone = "primary",
  color,
  style,
  ...props
}: TextProps) => {
  const {
    theme: { colors, typography },
  } = useUnistyles()

  const tones: Record<Tone, string> = {
    primary: colors.text.primary,
    secondary: colors.text.secondary,
    muted: colors.text.muted,
    placeholder: colors.text.placeholder,
    brand: colors.text.brand,
    onBrand: colors.text.onBrand,
    success: colors.palette.successInk,
    warning: colors.palette.warningInk,
    info: colors.palette.infoInk,
    danger: colors.text.danger,
  }

  return (
    <RNText
      maxFontSizeMultiplier={1.3}
      style={[typography[variant], { color: color ?? tones[tone] }, style]}
      {...props}
    />
  )
}

import { LinearGradient } from "expo-linear-gradient"
import { ActivityIndicator, Pressable, type StyleProp, View, type ViewStyle } from "react-native"

import { useTheme } from "@/theme/ThemeProvider"
import { type IconComponent, Text } from "./Text"

export type ButtonVariant = "primary" | "outline" | "ghost" | "destructive" | "glow" | "success"
export type ButtonSize = "sm" | "default" | "lg"

export interface ButtonProps {
  label: string
  onPress?: () => void
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: IconComponent
  iconRight?: IconComponent
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  style?: StyleProp<ViewStyle>
  accessibilityLabel?: string
}

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "default",
  icon: Icon,
  iconRight: IconRight,
  loading,
  disabled,
  fullWidth,
  style,
  accessibilityLabel,
}: ButtonProps) {
  const { colors, shadows, sizes, radii, spacing, gradients, motion, fontSize } = useTheme()
  const b = colors.button

  const v = {
    primary: {
      bg: b.primary.background,
      pressed: b.primary.backgroundPressed,
      fg: b.primary.text,
      border: b.primary.border,
      shadow: shadows.cta,
    },
    glow: { bg: "transparent", pressed: "transparent", fg: b.glow.text, border: "transparent", shadow: shadows.glow },
    outline: {
      bg: b.outline.background,
      pressed: b.outline.backgroundPressed,
      fg: b.outline.text,
      border: b.outline.border,
      shadow: shadows.none,
    },
    ghost: {
      bg: b.ghost.background,
      pressed: b.ghost.backgroundPressed,
      fg: b.ghost.text,
      border: b.ghost.border,
      shadow: shadows.none,
    },
    destructive: {
      bg: b.destructive.background,
      pressed: b.destructive.backgroundPressed,
      fg: b.destructive.text,
      border: b.destructive.border,
      shadow: shadows.none,
    },
    success: {
      bg: b.success.background,
      pressed: b.success.background,
      fg: b.success.text,
      border: "transparent",
      shadow: shadows.none,
    },
  }[variant]

  const iconSize = size === "sm" ? sizes.icon.sm : sizes.icon.md
  const isDisabled = !!(disabled || loading)
  const radius = size === "sm" ? radii.md : radii.lg

  const content = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing[2],
        height: "100%",
        paddingHorizontal: sizes.button.paddingX[size],
      }}
    >
      {loading ? (
        <ActivityIndicator color={v.fg} size="small" />
      ) : Icon ? (
        <Icon size={iconSize} color={v.fg} strokeWidth={2.2} />
      ) : null}
      <Text
        variant={size === "sm" ? "label" : "bodyStrong"}
        color={v.fg}
        style={size === "lg" ? { fontSize: fontSize.md } : undefined}
        numberOfLines={1}
      >
        {label}
      </Text>
      {IconRight ? <IconRight size={iconSize} color={v.fg} strokeWidth={2.2} /> : null}
    </View>
  )

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: !!loading }}
      hitSlop={size === "sm" ? spacing[1] : 0}
      style={({ pressed }) => [
        {
          height: sizes.button[size],
          borderRadius: radius,
          backgroundColor: pressed ? v.pressed : v.bg,
          borderWidth: v.border === "transparent" ? 0 : 1,
          borderColor: v.border,
          alignSelf: fullWidth ? "stretch" : "auto",
          opacity: isDisabled ? b.disabledOpacity : 1,
          transform: [{ scale: pressed ? motion.pressedScale : 1 }],
        },
        !isDisabled && v.shadow,
        style,
      ]}
    >
      {variant === "glow" ? (
        <LinearGradient
          colors={b.glow.gradient}
          start={gradients.brandAngle.start}
          end={gradients.brandAngle.end}
          style={{ flex: 1, borderRadius: radius }}
        >
          {content}
        </LinearGradient>
      ) : (
        content
      )}
    </Pressable>
  )
}

/** Botão circular de 44px (topbar: tema, sino, voltar) */
export function IconButton({
  icon: Icon,
  onPress,
  accessibilityLabel,
  badge,
  size,
  tone = "card",
  iconColor,
}: {
  icon: IconComponent
  onPress?: () => void
  accessibilityLabel: string
  badge?: number
  size?: number
  tone?: "card" | "track"
  iconColor?: string
}) {
  const { colors, sizes, spacing, fontSize } = useTheme()
  const s = size ?? sizes.iconButton
  const ib = colors.topbar.iconButton
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={Math.max(0, (sizes.minTouch - s) / 2)}
      style={({ pressed }) => ({
        width: s,
        height: s,
        borderRadius: s / 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: tone === "card" ? ib.background : colors.sheet.closeButton.background,
        borderWidth: tone === "card" ? 1 : 0,
        borderColor: ib.border,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Icon size={sizes.icon.md} color={iconColor ?? ib.icon} strokeWidth={2} />
      {badge ? (
        <View
          style={{
            position: "absolute",
            top: spacing[1],
            right: spacing[1],
            minWidth: sizes.icon.sm,
            height: sizes.icon.sm,
            paddingHorizontal: 3,
            borderRadius: sizes.icon.sm / 2,
            backgroundColor: colors.topbar.badge.background,
            borderWidth: 2,
            borderColor: colors.topbar.badge.border,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text
            variant="micro"
            color={colors.topbar.badge.text}
            style={{ fontSize: fontSize["2xs"] - 2, lineHeight: 11 }}
          >
            {badge > 9 ? "9+" : badge}
          </Text>
        </View>
      ) : null}
    </Pressable>
  )
}

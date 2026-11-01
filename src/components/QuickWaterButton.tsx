import { Droplet, type LucideIcon } from "lucide-react-native"
import { Pressable } from "react-native"

import { useTheme } from "@/contexts/theme"
import { Text } from "./Text"

export function QuickWaterButton({
  label,
  onPress,
  disabled,
  icon: Icon = Droplet,
  accessibilityLabel,
}: {
  label: string
  onPress: () => void
  disabled?: boolean
  icon?: LucideIcon
  accessibilityLabel?: string
}) {
  const { colors, radii, sizes, spacing } = useTheme()
  const quickButtonColors = colors.water.quickButton
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? `Adicionar ${label}`}
      style={({ pressed }) => ({
        flex: 1,
        height: sizes.button.sm,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing[1],
        paddingHorizontal: spacing[2],
        borderRadius: radii.control,
        borderWidth: 1,
        borderColor: quickButtonColors.border,
        backgroundColor: quickButtonColors.background,
        opacity: disabled ? 0.5 : pressed ? 0.8 : 1,
      })}
    >
      <Icon size={sizes.icon.xs} color={quickButtonColors.text} />
      <Text variant="label" color={quickButtonColors.text} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  )
}

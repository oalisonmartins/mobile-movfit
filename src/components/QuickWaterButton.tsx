import { Droplet } from "lucide-react-native"
import { Pressable } from "react-native"

import { useTheme } from "@/theme/ThemeProvider"
import { Text } from "./Text"

/** Botão rápido de água (+200 ml, +500 ml…) */
export function QuickWaterButton({
  label,
  onPress,
  disabled,
}: {
  label: string
  onPress: () => void
  disabled?: boolean
}) {
  const { colors, radii, sizes, spacing } = useTheme()
  const q = colors.water.quickButton
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={`Adicionar ${label}`}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: sizes.minTouch,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing[1],
        paddingHorizontal: spacing[2],
        borderRadius: radii.lg,
        borderWidth: 1,
        borderColor: q.border,
        backgroundColor: q.background,
        opacity: disabled ? 0.5 : pressed ? 0.8 : 1,
      })}
    >
      <Droplet size={sizes.icon.xs} color={q.text} />
      <Text variant="label" color={q.text} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  )
}

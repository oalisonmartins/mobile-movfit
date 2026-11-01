import { Droplet, type LucideIcon } from "lucide-react-native"
import { Pressable, PressableProps } from "react-native"
import { useTheme } from "@/contexts/theme"
import { Text } from "./Text"

type Props = PressableProps & {
  label: string
  disabled?: boolean
  icon?: LucideIcon
  accessibilityLabel?: string
}

export const WaterButton = ({ label, disabled, icon: Icon = Droplet, accessibilityLabel, ...props }: Props) => {
  const { colors, radii, sizes, spacing } = useTheme()

  const quickButtonColors = colors.water.quickButton

  return (
    <Pressable
      {...props}
      onPress={props.onPress}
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

import { Droplet, type LucideIcon } from "lucide-react-native"
import { Pressable, PressableProps } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = PressableProps & {
  label: string
  disabled?: boolean
  icon?: LucideIcon
  accessibilityLabel?: string
}

export const HydrationButton = ({
  label,
  disabled,
  icon: Icon = Droplet,
  accessibilityLabel,
  ...props
}: Props) => {
  const {
    theme: { colors, radii, sizes, spacing, motion },
  } = useUnistyles()

  const quickButtonColors = colors.hydration.quickButton
  const tone = disabled ? colors.disabled : quickButtonColors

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
        borderColor: tone.border,
        backgroundColor: tone.background,
        opacity: pressed ? motion.pressedOpacity : 1,
      })}
    >
      <Icon size={sizes.icon.xs} color={tone.text} />
      <Text variant="label" color={tone.text} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  )
}

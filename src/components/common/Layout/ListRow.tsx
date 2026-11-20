import { ChevronRight, type LucideIcon } from "lucide-react-native"
import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  label: string
  value?: string
  icon?: LucideIcon
  tone?: "default" | "danger"
  isFirst?: boolean
  isLoading?: boolean
  onPress: () => void
}

export const ListRow = ({
  label,
  value,
  icon: Icon,
  tone = "default",
  isFirst = false,
  isLoading = false,
  onPress,
}: Props) => {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()

  const labelColor =
    tone === "danger" ? colors.text.danger : colors.text.primary
  const iconColor = tone === "danger" ? colors.text.danger : colors.text.muted

  return (
    <Pressable
      onPress={onPress}
      disabled={isLoading}
      accessibilityRole="button"
      accessibilityLabel={value ? `${label}, ${value}` : label}
      accessibilityState={{ busy: isLoading }}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        minHeight: sizes.minTouch,
        paddingVertical: spacing[1.5],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: colors.surface.divider,
        opacity: pressed || isLoading ? 0.6 : 1,
      })}
    >
      {Icon ? <Icon size={sizes.icon.md} color={iconColor} /> : null}
      <Text variant="body" color={labelColor} style={{ flex: 1 }}>
        {label}
      </Text>
      {value ? (
        <Text
          variant="sm"
          tone="muted"
          numberOfLines={1}
          style={{ flexShrink: 1 }}
        >
          {value}
        </Text>
      ) : null}
      {tone === "danger" ? null : (
        <ChevronRight size={sizes.icon.sm} color={colors.text.muted} />
      )}
    </Pressable>
  )
}

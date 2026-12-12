import { type LucideIcon } from "lucide-react-native"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/presentation/components/shared/button"
import { Text } from "@/presentation/components/shared/text"
import type { Tone } from "./types"

interface EmptyStateProps {
  variant?: "hero" | "inline"
  icon: LucideIcon
  title: string
  description?: string
  actionLabel?: string
  tone?: Tone
  onAction?: () => void
}

export const EmptyState = ({
  variant = "hero",
  icon: Icon,
  title,
  description,
  actionLabel,
  tone = "brand",
  onAction,
}: EmptyStateProps) => {
  const {
    theme: { colors, shadows, radii, spacing, sizes },
  } = useUnistyles()
  const e = colors.emptyState
  if (variant === "inline") {
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacing[2.5],
          padding: spacing[3.5],
          borderRadius: radii.field,
          borderWidth: 1,
          borderStyle: "dashed",
          borderColor: e.inline.border,
        }}
      >
        <Icon size={sizes.icon.md} color={e.inline.icon} />

        <Text variant="sm" color={e.inline.text} style={{ flex: 1 }}>
          {title}
        </Text>
      </View>
    )
  }
  const t = e.iconBox[tone]
  return (
    <View
      style={[
        {
          backgroundColor: e.background,
          borderRadius: radii["2xl"],
          borderWidth: 1,
          borderColor: e.border,
          paddingVertical: spacing[8],
          paddingHorizontal: spacing[5.5],
          alignItems: "center",
          gap: spacing[3],
        },
        shadows.card,
      ]}
    >
      <View
        style={{
          width: sizes.emptyIcon.box,
          height: sizes.emptyIcon.box,
          borderRadius: sizes.emptyIcon.radius,
          backgroundColor: t.soft,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={sizes.emptyIcon.icon} color={t.dot} />
      </View>

      <Text
        variant="sectionTitle"
        color={e.title}
        style={{ textAlign: "center", marginTop: spacing[1] }}
      >
        {title}
      </Text>

      {!!description && (
        <Text color={e.description} style={{ textAlign: "center" }}>
          {description}
        </Text>
      )}

      {!!actionLabel && (
        <Button
          label={actionLabel}
          onPress={onAction}
          isFullWidth
          style={{ marginTop: spacing[1.5] }}
        />
      )}
    </View>
  )
}

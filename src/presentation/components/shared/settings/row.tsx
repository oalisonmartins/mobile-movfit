import { ChevronRight, type LucideIcon } from "lucide-react-native"
import type { ReactNode } from "react"
import { ActivityIndicator, Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import type { ToneName } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { IconTile } from "./icon-tile"

interface RowProps {
  icon?: LucideIcon
  iconStyle?: "plain" | "tile"
  tone?: ToneName
  label: string
  description?: string
  value?: string
  isFirst?: boolean
  isDestructive?: boolean
  isLoading?: boolean
  isValueStrong?: boolean
  trailing?: ReactNode
  accessibilityRole?: "button" | "switch" | "link"
  accessibilityState?: { checked?: boolean }
  onPress?: () => void
}

export const Row = ({
  icon: RowIcon,
  iconStyle = "plain",
  tone = "neutral",
  label,
  description,
  value,
  isFirst = false,
  isDestructive = false,
  isLoading = false,
  isValueStrong = false,
  trailing,
  accessibilityRole = "button",
  accessibilityState,
  onPress,
}: RowProps) => {
  const {
    theme: { colors, fonts, motion, sizes, spacing },
  } = useUnistyles()
  const iconTone = isDestructive ? "danger" : tone
  const plainIconColor = isDestructive
    ? colors.text.danger
    : iconTone === "neutral"
      ? colors.text.secondary
      : colors.tones[iconTone].dot
  const hasChevron = !trailing && !isDestructive && onPress !== undefined

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress || isLoading}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={[label, value, description]
        .filter(Boolean)
        .join(", ")}
      accessibilityState={{ ...accessibilityState, busy: isLoading }}
      style={({ pressed }) => [
        styles.container,
        {
          gap: spacing[3],
          minHeight: sizes.minTouch + spacing[2],
          paddingVertical: spacing[2],
          borderTopWidth: isFirst ? 0 : 1,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      {!!(RowIcon && iconStyle === "tile") && (
        <IconTile icon={RowIcon} tone={iconTone} />
      )}

      {!!(RowIcon && iconStyle === "plain") && (
        <RowIcon
          size={sizes.icon.md}
          color={plainIconColor}
          strokeWidth={1.8}
        />
      )}

      <View style={[styles.texts, value ? styles.textsWithValue : null]}>
        <Text
          variant="bodyLg"
          color={isDestructive ? colors.text.danger : colors.text.primary}
          numberOfLines={value ? 1 : undefined}
          style={{ fontFamily: fonts.semibold }}
        >
          {label}
        </Text>

        {!!description && (
          <Text variant="caption" tone="muted">
            {description}
          </Text>
        )}
      </View>

      {!!value && (
        <Text
          variant={isValueStrong ? "bodyStrong" : "sm"}
          tone={isValueStrong ? "primary" : "muted"}
          numberOfLines={1}
          style={styles.value}
        >
          {value}
        </Text>
      )}

      {isLoading && (
        <ActivityIndicator
          size="small"
          color={colors.status.activityIndicator}
        />
      )}

      {trailing}

      {hasChevron && (
        <ChevronRight size={sizes.icon.md} color={colors.palette.line2} />
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderTopColor: theme.colors.palette.track,
  },
  texts: {
    flex: 1,
  },
  textsWithValue: {
    flexBasis: "auto",
    flexShrink: 0,
  },
  value: {
    flexShrink: 1,
    textAlign: "right",
  },
}))

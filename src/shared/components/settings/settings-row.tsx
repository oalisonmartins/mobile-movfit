import { ChevronRight, type LucideIcon } from "lucide-react-native"
import {
  AccessibilityRole,
  AccessibilityState,
  ActivityIndicator,
  Pressable,
  View,
} from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import type { ToneName } from "@/shared/theme"
import { IconStyle } from "@/shared/types/settings"
import { IconTile } from "./icon-tile"

interface SettingsRowProps {
  icon?: LucideIcon
  iconStyle?: IconStyle
  tone?: ToneName
  label: string
  description?: string
  value?: string
  isFirst?: boolean
  isDestructive?: boolean
  isLoading?: boolean
  isValueStrong?: boolean
  trailing?: React.ReactNode
  accessibilityRole?: AccessibilityRole
  accessibilityState?: AccessibilityState
  onPress?: () => void
}

export function SettingsRow({
  icon: Icon,
  label,
  description,
  value,
  trailing,
  accessibilityState,
  onPress,
  isFirst = false,
  isDestructive = false,
  isLoading = false,
  isValueStrong = false,
  accessibilityRole = "button",
  iconStyle = "plain",
  tone = "neutral",
}: SettingsRowProps) {
  const {
    theme: { colors, motion, sizes, spacing },
  } = useUnistyles()

  const isTileIcon = Icon && iconStyle === "tile"
  const isPlainIcon = Icon && iconStyle === "plain"

  const iconTone = isDestructive ? "danger" : tone
  const plainIconColor = isDestructive
    ? colors.text.danger
    : iconTone === "neutral"
      ? colors.text.secondary
      : colors.tones[iconTone].dot
  const hasChevron = !trailing && !isDestructive && onPress !== undefined

  const accessibilityLabel = [label, value, description]
    .filter(Boolean)
    .join(", ")

  const textsStyle = value ? styles.textsWithValue : null
  const labelColor = isDestructive ? colors.text.danger : colors.text.primary

  const valueVariant = isValueStrong ? "bodyStrong" : "sm"
  const valueTone = isValueStrong ? "primary" : "muted"

  function getContainerStyle(pressed: boolean) {
    return {
      gap: spacing[3],
      minHeight: sizes.minTouch + spacing[2],
      paddingVertical: spacing[2],
      borderTopWidth: isFirst ? 0 : 1,
      opacity: pressed ? motion.pressedOpacity : 1,
    }
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress || isLoading}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ ...accessibilityState, busy: isLoading }}
      style={({ pressed }) => {
        return [styles.container, getContainerStyle(pressed)]
      }}
    >
      {isTileIcon ? (
        <IconTile icon={Icon} tone={iconTone} />
      ) : (
        isPlainIcon && (
          <Icon size={sizes.icon.md} color={plainIconColor} strokeWidth={1.8} />
        )
      )}

      <View style={[styles.texts, textsStyle]}>
        <Text
          variant="bodyLg"
          color={labelColor}
          numberOfLines={value ? 1 : undefined}
          style={styles.label}
        >
          {label}
        </Text>

        {Boolean(description) && (
          <Text variant="caption" tone="muted">
            {description}
          </Text>
        )}
      </View>

      {Boolean(value) && (
        <Text
          variant={valueVariant}
          tone={valueTone}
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

const styles = StyleSheet.create(theme => {
  return {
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
    label: {
      fontFamily: theme.fonts.semibold,
    },
  }
})

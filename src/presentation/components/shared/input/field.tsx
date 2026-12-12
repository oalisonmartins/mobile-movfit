import { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ERROR_ICON_STROKE_WIDTH } from "@/constants/input"
import { spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface FieldProps {
  children: ReactNode
  label?: string
  aside?: string
  hint?: string
  error?: string
}

export const Field = ({ children, label, aside, hint, error }: FieldProps) => {
  const {
    theme: {
      colors: { input },
      sizes,
    },
  } = useUnistyles()

  const hasLabelRow = Boolean(label || aside)

  return (
    <View style={styles.container}>
      {hasLabelRow && (
        <View style={styles.labelRow}>
          <Text variant="label" color={input.label} style={styles.label}>
            {label}
          </Text>

          {!!aside && (
            <Text variant="captionStrong" color={input.hint}>
              {aside}
            </Text>
          )}
        </View>
      )}

      {children}

      {!!error && (
        <View
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          style={styles.errorRow}
        >
          <Icon
            name="close"
            size={sizes.icon.xs}
            color={input.errorIcon}
            strokeWidth={ERROR_ICON_STROKE_WIDTH}
          />

          <Text variant="sm" color={input.error} style={styles.errorText}>
            {error}
          </Text>
        </View>
      )}

      {!!(!error && hint) && (
        <Text variant="caption" color={input.hint}>
          {hint}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing[2],
  },
  label: {
    flexShrink: 1,
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
  errorText: {
    flex: 1,
  },
})

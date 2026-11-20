import { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"

const ERROR_ICON_STROKE_WIDTH = 2.6

type Props = {
  label?: string
  aside?: string
  hint?: string
  error?: string
  children: ReactNode
}

export const Field = ({ label, aside, hint, error, children }: Props) => {
  const {
    theme: {
      colors: { input },
      sizes,
    },
  } = useUnistyles()

  const hasLabelRow = Boolean(label || aside)

  return (
    <View style={styles.container}>
      {hasLabelRow ? (
        <View style={styles.labelRow}>
          <Text variant="label" color={input.label} style={styles.label}>
            {label}
          </Text>
          {aside ? (
            <Text variant="captionStrong" color={input.hint}>
              {aside}
            </Text>
          ) : null}
        </View>
      ) : null}

      {children}

      {error ? (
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
      ) : null}

      {!error && hint ? (
        <Text variant="caption" color={input.hint}>
          {hint}
        </Text>
      ) : null}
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

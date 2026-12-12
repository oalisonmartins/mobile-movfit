import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ROW_MIN_HEIGHT } from "@/constants/plan-exercise/metric-list"
import { spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"

interface RowProps {
  children: ReactNode
  label: string
  hint: string
  error?: string
  isFirst?: boolean
}

export const Row = ({
  children,
  label,
  hint,
  error,
  isFirst = false,
}: RowProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      style={[
        styles.row,
        !isFirst && {
          borderTopWidth: 1,
          borderTopColor: colors.surface.divider,
        },
      ]}
    >
      <View style={styles.texts}>
        <Text variant="bodyStrong">{label}</Text>

        <Text variant="caption" tone={error ? "danger" : "muted"}>
          {error ?? hint}
        </Text>
      </View>

      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: ROW_MIN_HEIGHT,
    paddingVertical: spacing[2],
  },
  texts: {
    flex: 1,
  },
})

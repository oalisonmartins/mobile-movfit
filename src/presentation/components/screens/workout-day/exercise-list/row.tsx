import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fonts, spacing } from "@/constants/theme"
import {
  NUMBER_FONT_SIZE,
  NUMBER_WIDTH,
  ROW_MIN_HEIGHT,
} from "@/constants/workout-day/exercise-list"
import { Text } from "@/presentation/components/shared/text"

interface RowProps {
  number: number
  name: string
  meta: string
  accessibilityLabel: string
  isFirst: boolean
}

export const Row = ({
  number,
  name,
  meta,
  accessibilityLabel,
  isFirst,
}: RowProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      accessible
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.row,
        !isFirst && {
          borderTopWidth: 1,
          borderTopColor: colors.surface.divider,
        },
      ]}
    >
      <Text style={styles.number} color={colors.area.workout.accent}>
        {number}
      </Text>

      <View style={styles.texts}>
        <Text variant="bodyStrong" numberOfLines={2}>
          {name}
        </Text>

        <Text variant="caption" tone="muted">
          {meta}
        </Text>
      </View>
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
  number: {
    width: NUMBER_WIDTH,
    fontFamily: fonts.extrabold,
    fontSize: NUMBER_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  texts: {
    flex: 1,
  },
})

import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { REPS_IN_RESERVE_LEVELS } from "@/presentation/constants/reps-in-reserve"
import {
  CELL_HEIGHT,
  FIRST_IDEAL_INDEX,
  IDEAL_COUNT,
  LEVELS_COUNT,
  MARK_BORDER_WIDTH,
} from "@/presentation/constants/workout/workout-guide"
import { WORKOUT_GUIDE_COPY } from "@/presentation/copies/screens/workout-guide"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

const { repsInReserve: COPY } = WORKOUT_GUIDE_COPY

export function RirScale() {
  const {
    theme: { colors },
  } = useUnistyles()
  const guide = colors.workout.guide

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {REPS_IN_RESERVE_LEVELS.map(level => {
          return (
            <View
              key={level.value}
              accessible
              accessibilityLabel={`RIR ${level.shortLabel}: ${level.label}${level.isRecommended ? `, ${COPY.idealRange}` : ""}`}
              style={[
                styles.cell,
                {
                  backgroundColor: level.isRecommended
                    ? guide.idealCell
                    : guide.cell,
                },
              ]}
            >
              <Text
                variant="sm"
                color={level.isRecommended ? guide.idealText : guide.text}
                style={styles.value}
              >
                {level.shortLabel}
              </Text>
            </View>
          )
        })}
      </View>

      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[
          styles.mark,
          {
            marginLeft: `${(FIRST_IDEAL_INDEX / LEVELS_COUNT) * 100}%`,
            width: `${(IDEAL_COUNT / LEVELS_COUNT) * 100}%`,
          },
        ]}
      >
        <Text variant="micro" color={guide.text} style={styles.markText}>
          {COPY.idealRange}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: spacing[1.5],
    },
    row: {
      flexDirection: "row",
      gap: spacing[1.5],
    },
    cell: {
      flex: 1,
      height: CELL_HEIGHT,
      borderRadius: radii.lg,
      alignItems: "center",
      justifyContent: "center",
    },
    value: {
      fontFamily: fonts.extrabold,
      fontVariant: ["tabular-nums"],
    },
    mark: {
      borderTopWidth: MARK_BORDER_WIDTH,
      paddingTop: spacing[1],
      alignItems: "center",
      borderTopColor: theme.colors.workout.guide.idealMark,
    },
    markText: {
      fontFamily: fonts.bold,
    },
  }
})

import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { REPS_IN_RESERVE_LEVELS } from "@/constants/reps-in-reserve"
import { fonts, radii, spacing } from "@/constants/theme"
import { TRAINING_GUIDE_COPY } from "@/copies/screens/training-guide"

const { repsInReserve: COPY } = TRAINING_GUIDE_COPY

const CELL_HEIGHT = 40
const MARK_BORDER_WIDTH = 2
const LEVELS_COUNT = REPS_IN_RESERVE_LEVELS.length
const FIRST_IDEAL_INDEX = REPS_IN_RESERVE_LEVELS.findIndex(
  level => level.isRecommended,
)
const IDEAL_COUNT = REPS_IN_RESERVE_LEVELS.filter(
  level => level.isRecommended,
).length

export const RirScale = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const guide = colors.workout.guide

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {REPS_IN_RESERVE_LEVELS.map(level => (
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
        ))}
      </View>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[
          styles.mark,
          {
            borderTopColor: guide.idealMark,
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

const styles = StyleSheet.create({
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
  },
  markText: {
    fontFamily: fonts.bold,
  },
})

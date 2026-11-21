import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"
import { DEFAULT_WEIGHT_INCREMENT } from "@/constants/units"
import { TRAINING_GUIDE_COPY } from "@/copies/screens/training-guide"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { formatDecimal } from "@/utils/numbers/format-decimal"

const { progression: COPY } = TRAINING_GUIDE_COPY

const SAMPLE_BARS = [
  { reps: 8, height: 18 },
  { reps: 9, height: 26 },
  { reps: 10, height: 34 },
]
const BAR_RADIUS = 6
const INCREMENT_FLEX = 1.3
const INCREMENT_FONT_SIZE = 15

export const Progression = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { unitSystem, units } = useUnitSystem()
  const guide = colors.workout.guide
  const increment = `+${formatDecimal(DEFAULT_WEIGHT_INCREMENT[unitSystem])} ${units.weight}`
  const topReps = SAMPLE_BARS[SAMPLE_BARS.length - 1]?.reps

  return (
    <View
      accessible
      accessibilityLabel={COPY.describeLabel(increment)}
      style={[
        styles.container,
        { backgroundColor: guide.progressionBackground },
      ]}
    >
      {SAMPLE_BARS.map(bar => (
        <View key={bar.reps} style={styles.column}>
          <View
            style={[
              styles.bar,
              {
                height: bar.height,
                backgroundColor:
                  bar.reps === topReps ? guide.topBar : guide.bar,
              },
            ]}
          />
          <Text variant="micro" color={guide.text}>
            {COPY.describeReps(bar.reps)}
          </Text>
        </View>
      ))}
      <View style={styles.increment}>
        <Text color={guide.increment} style={styles.incrementValue}>
          {increment}
        </Text>
        <Text variant="micro" color={guide.text}>
          {COPY.next}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: spacing[2],
    paddingVertical: spacing[2.5],
    paddingHorizontal: spacing[3],
    borderRadius: radii.xl,
  },
  column: {
    flex: 1,
    alignItems: "center",
    gap: spacing[1],
  },
  bar: {
    alignSelf: "stretch",
    borderRadius: BAR_RADIUS,
  },
  increment: {
    flex: INCREMENT_FLEX,
    alignItems: "center",
    gap: spacing[0.5],
    paddingBottom: spacing[3.5],
  },
  incrementValue: {
    fontFamily: fonts.extrabold,
    fontSize: INCREMENT_FONT_SIZE,
  },
})

import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { DEFAULT_WEIGHT_INCREMENT } from "@/application/adapters/units"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import {
  BAR_RADIUS,
  INCREMENT_FLEX,
  INCREMENT_FONT_SIZE,
  SAMPLE_BARS,
} from "@/presentation/constants/workout/workout-guide"
import { WORKOUT_GUIDE_COPY } from "@/presentation/copies/screens/workout-guide"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

const { progression: COPY } = WORKOUT_GUIDE_COPY

export function Progression() {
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
      style={styles.container}
    >
      {SAMPLE_BARS.map(bar => {
        return (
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
        )
      })}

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

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: spacing[2],
      paddingVertical: spacing[2.5],
      paddingHorizontal: spacing[3],
      borderRadius: radii.xl,
      backgroundColor: theme.colors.workout.guide.progressionBackground,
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
  }
})

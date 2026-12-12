import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { MARKER_HEIGHT, MARKER_WIDTH } from "@/constants/workout/set-pips"
import { WEEKLY_SETS_RANGE } from "@/constants/workout-volume"
import { Text } from "@/presentation/components/shared/text"
import { Pip } from "./pip"

interface LegendProps {
  isPlannedOnly?: boolean
}

export const Legend = ({ isPlannedOnly = false }: LegendProps) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()

  return (
    <View
      accessible
      accessibilityLabel={`Legenda: ${isPlannedOnly ? "" : "violeta cheio, série feita; "}contorno, série no plano; traço, meta de ${WEEKLY_SETS_RANGE.min} séries`}
      style={[
        styles.container,
        { columnGap: spacing[3.5], rowGap: spacing[1] },
      ]}
    >
      {!isPlannedOnly && (
        <View style={[styles.item, { gap: spacing[1.5] }]}>
          <Pip state="done" isGoalMet={false} />

          <Text variant="caption" tone="muted">
            Feita
          </Text>
        </View>
      )}

      <View style={[styles.item, { gap: spacing[1.5] }]}>
        <Pip state="planned" isGoalMet={false} />

        <Text variant="caption" tone="muted">
          No plano
        </Text>
      </View>

      <View style={[styles.item, { gap: spacing[1.5] }]}>
        <View
          style={{
            width: MARKER_WIDTH,
            height: MARKER_HEIGHT,
            backgroundColor: colors.workout.pips.goalMarker,
          }}
        />

        <Text variant="caption" tone="muted">
          Meta: {WEEKLY_SETS_RANGE.min} séries
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
  },
})

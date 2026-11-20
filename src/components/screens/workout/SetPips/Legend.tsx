import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { WEEKLY_SETS_RANGE } from "@/constants/training-volume"
import { Pip } from "./Pip"

const MARKER_WIDTH = 1
const MARKER_HEIGHT = 14

type Props = {
  isPlannedOnly?: boolean
}

export const Legend = ({ isPlannedOnly = false }: Props) => {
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
      {isPlannedOnly ? null : (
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

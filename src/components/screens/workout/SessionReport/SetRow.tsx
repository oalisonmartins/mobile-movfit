import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { useUnitSystem } from "@/hooks/use-unit-system"
import type { WorkoutSessionSet } from "@/types/workout-session"
import { findSetTypeOption } from "@/utils/workouts/sessions/find-set-type-option"
import { formatSetPerformance } from "@/utils/workouts/sessions/format-set-performance"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"
import { useSessionReport } from "./context"

const LABEL_WIDTH = 28

type Props = {
  workoutSet: WorkoutSessionSet
  label: string
  isBodyweight: boolean
  isFirst: boolean
}

export const SetRow = ({ workoutSet, label, isBodyweight, isFirst }: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const { setTypeOptions } = useSessionReport()
  const { unitSystem } = useUnitSystem()

  const option = findSetTypeOption(setTypeOptions, workoutSet.typeId)
  const performance = formatSetPerformance({
    ...workoutSet,
    isBodyweight,
    unitSystem,
  })
  const details = [
    option && option.id !== DEFAULT_SET_TYPE_ID ? option.label : null,
    workoutSet.repsInReserve === null
      ? null
      : `RIR ${workoutSet.repsInReserve}`,
  ].filter(detail => detail !== null)

  return (
    <View
      accessible
      accessibilityLabel={`Série ${label}: ${performance}${details.length ? `, ${details.join(", ")}` : ""}${workoutSet.notes ? `. ${workoutSet.notes}` : ""}`}
      style={{
        gap: spacing[0.5],
        paddingVertical: spacing[2.5],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <View style={[styles.row, { gap: spacing[3] }]}>
        <Text
          variant="bodyStrong"
          color={getSetTypeColor(colors, workoutSet.typeId)}
          style={styles.label}
        >
          {label}
        </Text>
        <Text variant="bodyStrong" style={styles.performance}>
          {performance}
        </Text>
        {details.length > 0 ? (
          <Text variant="caption" tone="muted">
            {details.join(" · ")}
          </Text>
        ) : null}
      </View>
      {workoutSet.notes ? (
        <Text
          variant="caption"
          tone="muted"
          style={{ paddingLeft: LABEL_WIDTH + spacing[3] }}
        >
          {workoutSet.notes}
        </Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    width: LABEL_WIDTH,
    textAlign: "center",
  },
  performance: {
    flex: 1,
    fontVariant: ["tabular-nums"],
  },
})

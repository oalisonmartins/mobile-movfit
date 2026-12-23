import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  DEFAULT_SET_TYPE_ID,
  findSetTypeOption,
} from "@/application/adapters/workout"
import { formatSetPerformance } from "@/application/helpers/workouts/sessions/format-set-performance"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { LABEL_WIDTH } from "@/presentation/constants/workout/session-report"
import { getSetTypeColor } from "@/presentation/helpers/workouts/sessions/get-set-type-color"
import { useSessionReport } from "@/presentation/hooks/components/use-session-report"
import { Text } from "@/shared/components/text"
import type { WorkoutSessionSet } from "@/shared/contracts/workout"

interface SetRowProps {
  workoutSet: WorkoutSessionSet
  label: string
  isBodyweight: boolean
  isFirst: boolean
}

export function SetRow({
  workoutSet,
  label,
  isBodyweight,
  isFirst,
}: SetRowProps) {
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
  ].filter(detail => {
    return detail !== null
  })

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

        {details.length > 0 && (
          <Text variant="caption" tone="muted">
            {details.join(" · ")}
          </Text>
        )}
      </View>

      {!!workoutSet.notes && (
        <Text
          variant="caption"
          tone="muted"
          style={{ paddingLeft: LABEL_WIDTH + spacing[3] }}
        >
          {workoutSet.notes}
        </Text>
      )}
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

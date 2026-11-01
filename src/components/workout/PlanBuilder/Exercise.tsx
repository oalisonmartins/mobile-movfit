import { MessageSquareText, SlidersHorizontal } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { Badge } from "@/components/Feedback"
import { SortableList } from "@/components/SortableList"
import { Text } from "@/components/Text"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { useTheme } from "@/contexts/theme"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import type { ExerciseDraft } from "@/types/workout-draft"
import { MetricInput } from "./MetricInput"

interface ExerciseProps {
  exercise: ExerciseDraft
  isFirst: boolean
  onChange: (patch: Partial<ExerciseDraft>) => void
  onOpenDetails: () => void
}

export const Exercise = ({ exercise, isFirst, onChange, onOpenDetails }: ExerciseProps) => {
  const { colors, radii, spacing, sizes } = useTheme()
  const setTypeOptions = useSetTypeOptions()
  const setType =
    exercise.setTypeId && exercise.setTypeId !== DEFAULT_SET_TYPE_ID
      ? setTypeOptions.find(option => option.id === exercise.setTypeId)
      : undefined

  return (
    <View
      style={{
        gap: spacing[2],
        paddingVertical: spacing[3.5],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: colors.surface.divider,
        backgroundColor: colors.panel.background,
      }}
    >
      <View style={[styles.row, { gap: spacing[2] }]}>
        <SortableList.Handle accessibilityLabel={`Reordenar ${exercise.name}`} />

        <View style={[styles.texts, { gap: spacing[1] }]}>
          <Text variant="bodyStrong" numberOfLines={2}>
            {exercise.name}
          </Text>
          {(setType || exercise.notes) && (
            <View style={[styles.meta, { gap: spacing[1.5] }]}>
              {setType && <Badge label={setType.label} tone="brand" />}
              {exercise.notes && (
                <View style={[styles.meta, styles.notes, { gap: spacing[1] }]}>
                  <MessageSquareText size={sizes.icon.xs} color={colors.text.muted} />
                  <Text variant="caption" tone="muted" numberOfLines={1} style={styles.notesText}>
                    {exercise.notes}
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>

        <Pressable
          onPress={onOpenDetails}
          accessibilityRole="button"
          accessibilityLabel={`Ajustes de ${exercise.name}`}
          hitSlop={spacing[1.5]}
          style={({ pressed }) => [
            styles.action,
            { borderRadius: radii.full, backgroundColor: pressed ? colors.panel.link.pressed : "transparent" },
          ]}
        >
          <SlidersHorizontal size={sizes.icon.sm} color={colors.text.muted} />
        </Pressable>
      </View>

      <View style={[styles.row, { gap: spacing[2] }]}>
        <MetricInput
          value={exercise.sets}
          unit="séries"
          accessibilityLabel={`Séries de ${exercise.name}`}
          onChangeText={sets => onChange({ sets })}
        />
        <MetricInput
          value={exercise.reps}
          unit="reps"
          accessibilityLabel={`Repetições de ${exercise.name}`}
          onChangeText={reps => onChange({ reps })}
        />
        <MetricInput
          value={exercise.rest}
          unit="s"
          accessibilityLabel={`Pausa em segundos de ${exercise.name}`}
          onChangeText={rest => onChange({ rest })}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  texts: {
    flex: 1,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
  },
  notes: {
    flex: 1,
  },
  notesText: {
    flex: 1,
  },
  action: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
})

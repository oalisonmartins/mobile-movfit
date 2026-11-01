import { X } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { SortableList } from "@/components/SortableList"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import type { ExerciseDraft } from "@/types/workout-draft"
import { MetricInput } from "./MetricInput"

interface ExerciseProps {
  exercise: ExerciseDraft
  isFirst: boolean
  onChange: (patch: Partial<ExerciseDraft>) => void
  onRemove: () => void
}

export const Exercise = ({ exercise, isFirst, onChange, onRemove }: ExerciseProps) => {
  const { colors, radii, spacing, sizes } = useTheme()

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

        <Text variant="bodyStrong" numberOfLines={2} style={styles.name}>
          {exercise.name}
        </Text>

        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remover ${exercise.name}`}
          hitSlop={spacing[1.5]}
          style={({ pressed }) => [
            styles.action,
            { borderRadius: radii.full, backgroundColor: pressed ? colors.panel.link.pressed : "transparent" },
          ]}
        >
          <X size={sizes.icon.sm} color={colors.text.muted} />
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
          value={exercise.rest}
          unit="s descanso"
          accessibilityLabel={`Descanso em segundos de ${exercise.name}`}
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
  name: {
    flex: 1,
  },
  action: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
})

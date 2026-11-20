import { ChevronDown, X } from "lucide-react-native"
import { Fragment } from "react"
import { Pressable, View } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import type { ExerciseDraft } from "@/types/workout-draft"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"
import { styles } from "./styles"

const ROTATE_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "200ms",
} as const

type Props = {
  exercise: ExerciseDraft
  labels: string[]
  typeLabels: string[]
  isExpanded: boolean
  onToggleExpanded: () => void
  onRemove: () => void
}

export const Summary = ({
  exercise,
  labels,
  typeLabels,
  isExpanded,
  onToggleExpanded,
  onRemove,
}: Props) => {
  const {
    theme: { colors, radii, spacing, sizes },
  } = useUnistyles()

  const setsCount = exercise.setTypeIds.length
  const setsLabel = setsCount === 1 ? "1 série" : `${setsCount} séries`
  const restLabel = `${exercise.rest || "0"} s de descanso`
  const repsLabel = `${exercise.minReps}–${exercise.maxReps} reps`

  return (
    <View style={[styles.row, { gap: spacing[2] }]}>
      <SortableList.Handle accessibilityLabel={`Reordenar ${exercise.name}`} />

      <Pressable
        onPress={onToggleExpanded}
        accessibilityRole="button"
        accessibilityLabel={`${exercise.name}, ${setsLabel}: ${typeLabels.join(", ")}. ${repsLabel}, ${restLabel}`}
        accessibilityState={{ expanded: isExpanded }}
        accessibilityHint={
          isExpanded
            ? "Toque para recolher as séries"
            : "Toque para editar as séries"
        }
        style={({ pressed }) => [
          styles.row,
          styles.flex,
          { gap: spacing[2], opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <View style={[styles.flex, { gap: spacing[0.5] }]}>
          <Text variant="bodyStrong" numberOfLines={2}>
            {exercise.name}
          </Text>
          <Text variant="caption" tone="muted" numberOfLines={1}>
            {labels.map((label, setIndex) => (
              <Fragment key={`${label}-${String(setIndex)}`}>
                {setIndex > 0 ? " " : null}
                <Text
                  variant="captionStrong"
                  color={getSetTypeColor(
                    colors,
                    exercise.setTypeIds[setIndex] ?? "",
                  )}
                >
                  {label}
                </Text>
              </Fragment>
            ))}
            {`  ·  ${repsLabel}  ·  ${exercise.rest || "0"} s`}
          </Text>
        </View>

        <Animated.View
          style={[
            { transform: [{ rotate: isExpanded ? "180deg" : "0deg" }] },
            ROTATE_TRANSITION,
          ]}
        >
          <ChevronDown size={sizes.icon.md} color={colors.text.muted} />
        </Animated.View>
      </Pressable>

      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={`Remover ${exercise.name}`}
        hitSlop={spacing[1.5]}
        style={({ pressed }) => [
          styles.action,
          {
            borderRadius: radii.full,
            backgroundColor: pressed
              ? colors.panel.link.pressed
              : "transparent",
          },
        ]}
      >
        <X size={sizes.icon.sm} color={colors.text.muted} />
      </Pressable>
    </View>
  )
}

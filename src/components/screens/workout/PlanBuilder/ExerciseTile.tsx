import { Check, Dumbbell, PersonStanding, Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { MUSCLE_LABELS } from "@/constants/labels"
import { MUSCLE_TONES } from "@/constants/muscle-tones"
import type { Exercise } from "@/types/exercise"

const THUMB_SIZE = 44
const ACTION_SIZE = 32

type Props = {
  exercise: Exercise
  isSelected: boolean
  onPress: () => void
}

export const ExerciseTile = ({ exercise, isSelected, onPress }: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const tokens = colors.searchResult
  const tone =
    colors.tones[
      exercise.primaryMuscle ? MUSCLE_TONES[exercise.primaryMuscle] : "neutral"
    ]
  const success = colors.tones.success
  const Icon = exercise.isBodyweight ? PersonStanding : Dumbbell
  const muscle = exercise.primaryMuscle
    ? MUSCLE_LABELS[exercise.primaryMuscle]
    : "Corpo todo"
  const equipment = exercise.isBodyweight ? "Peso corporal" : "Com carga"

  return (
    <Pressable
      onPress={onPress}
      disabled={isSelected}
      accessibilityRole="button"
      accessibilityState={{ disabled: isSelected }}
      accessibilityLabel={`${exercise.name}, ${muscle}, ${equipment}${isSelected ? ", já adicionado" : ". Adicionar ao treino"}`}
      style={({ pressed }) => [
        styles.row,
        {
          gap: spacing[3],
          padding: spacing[3],
          borderRadius: radii.tile,
          borderWidth: 1,
          borderColor: isSelected ? success.dot : tokens.border,
          backgroundColor: pressed
            ? tokens.pressed
            : isSelected
              ? success.soft
              : tokens.background,
        },
      ]}
    >
      <View
        style={[
          styles.thumb,
          { borderRadius: radii.lg, backgroundColor: tone.soft },
        ]}
      >
        <Icon size={sizes.icon.lg} color={tone.ink} />
      </View>

      <View style={[styles.grow, { gap: spacing[0.5] }]}>
        <Text variant="bodyStrong" numberOfLines={2}>
          {exercise.name}
        </Text>
        <View style={[styles.row, { gap: spacing[1.5] }]}>
          <View style={[styles.dot, { backgroundColor: tone.dot }]} />
          <Text variant="caption" tone="muted" numberOfLines={1}>
            {muscle} · {equipment}
          </Text>
        </View>
      </View>

      {isSelected ? (
        <View style={[styles.row, { gap: spacing[1] }]}>
          <Check size={sizes.icon.sm} color={success.ink} strokeWidth={2.8} />
          <Text variant="label" color={success.ink}>
            Adicionado
          </Text>
        </View>
      ) : (
        <View
          style={[
            styles.action,
            { borderRadius: radii.full, backgroundColor: tokens.addBackground },
          ]}
        >
          <Plus size={sizes.icon.sm} color={tokens.addIcon} strokeWidth={2.8} />
        </View>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  grow: {
    flex: 1,
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  action: {
    width: ACTION_SIZE,
    height: ACTION_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})

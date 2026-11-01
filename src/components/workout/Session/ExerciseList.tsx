import { Check, Flag } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/BottomSheet"
import { Button } from "@/components/Button"
import { SortableList } from "@/components/SortableList"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { useWorkoutSessionStore } from "@/stores/workout"
import { useWorkoutSession } from "./context"

const INDEX_SIZE = 28

interface ExerciseListProps {
  onFinish: () => void
}

export const ExerciseList = ({ onFinish }: ExerciseListProps) => {
  const { colors, radii, sizes, spacing } = useTheme()
  const { session, exerciseIndex, isExerciseListOpen, closeExerciseList } = useWorkoutSession()
  const goToExercise = useWorkoutSessionStore(state => state.goToExercise)
  const moveExercise = useWorkoutSessionStore(state => state.moveExercise)

  const exerciseColors = colors.workout.exercise

  return (
    <BottomSheet
      visible={isExerciseListOpen}
      onClose={closeExerciseList}
      title="Exercícios do treino"
      description="Toque para ir até um exercício ou arraste para mudar a ordem"
    >
      <SortableList.Root onReorder={(from, to) => moveExercise({ from, to })}>
        {session.exercises.map((exercise, index) => {
          const completedSetsCount = exercise.sets.filter(workoutSet => workoutSet.completedAt !== null).length
          const isDone = exercise.sets.length > 0 && completedSetsCount === exercise.sets.length
          const isCurrent = index === exerciseIndex

          return (
            <SortableList.Item key={exercise.workoutExerciseId} index={index}>
              <View
                style={[
                  styles.row,
                  {
                    gap: spacing[2],
                    paddingVertical: spacing[2],
                    borderTopWidth: index === 0 ? 0 : 1,
                    borderTopColor: colors.surface.divider,
                    backgroundColor: colors.sheet.background,
                  },
                ]}
              >
                <SortableList.Handle accessibilityLabel={`Reordenar ${exercise.name}`} />
                <Pressable
                  onPress={() => {
                    goToExercise(index)
                    closeExerciseList()
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isCurrent }}
                  accessibilityLabel={`${exercise.name}, ${completedSetsCount} de ${exercise.sets.length} séries concluídas`}
                  style={({ pressed }) => [
                    styles.row,
                    styles.pressable,
                    { gap: spacing[3], opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <View
                    style={[
                      styles.index,
                      {
                        borderRadius: radii.md,
                        backgroundColor: isDone
                          ? colors.workout.run.setDone.checkBackground
                          : isCurrent
                            ? colors.workout.day.selectedBackground
                            : exerciseColors.indexBackground,
                      },
                    ]}
                  >
                    {isDone ? (
                      <Check size={sizes.icon.sm} color={colors.workout.run.setDone.check} strokeWidth={3} />
                    ) : (
                      <Text
                        variant="label"
                        color={isCurrent ? colors.workout.day.selectedText : exerciseColors.indexText}
                      >
                        {index + 1}
                      </Text>
                    )}
                  </View>
                  <View style={styles.texts}>
                    <Text variant="bodyStrong" color={exerciseColors.name} numberOfLines={1}>
                      {exercise.name}
                    </Text>
                    <Text variant="caption" color={exerciseColors.meta}>
                      {completedSetsCount}/{exercise.sets.length} séries
                      {isCurrent ? " · agora" : ""}
                    </Text>
                  </View>
                </Pressable>
              </View>
            </SortableList.Item>
          )
        })}
      </SortableList.Root>

      <Button
        label="Concluir treino"
        icon={Flag}
        variant="success"
        fullWidth
        onPress={() => {
          closeExerciseList()
          onFinish()
        }}
      />
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  pressable: {
    flex: 1,
  },
  index: {
    width: INDEX_SIZE,
    height: INDEX_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
})

import { Moon } from "lucide-react-native"
import { View } from "react-native"
import { AddButton } from "@/components/common/AddButton"
import { EmptyState } from "@/components/common/Feedback"
import { Input } from "@/components/common/Input"
import { Panel } from "@/components/common/Panel"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import { PlanBuilder } from "@/components/screens/workout/PlanBuilder"
import type { DayDraft, ExerciseDraft } from "@/types/workout-draft"
import { usePlanEditorStyles } from "./styles"

type Props = {
  day: DayDraft
  dayIndex: number
  errors: Record<string, string>
  expandedExerciseKeys: string[]
  onUpdateDay: (patch: Partial<DayDraft>) => void
  onToggleTraining: (isTraining: boolean) => void
  onMoveExercise: (from: number, to: number) => void
  onToggleExpanded: (exerciseKey: string) => void
  onChangeExercise: (
    exerciseIndex: number,
    patch: Partial<ExerciseDraft>,
  ) => void
  onRemoveExercise: (exerciseIndex: number) => void
  onEditSetType?: (exerciseIndex: number, setIndex: number) => void
  onAddExercise: () => void
}

export const DayPanel = ({
  day,
  dayIndex,
  errors,
  expandedExerciseKeys,
  onUpdateDay,
  onToggleTraining,
  onMoveExercise,
  onToggleExpanded,
  onChangeExercise,
  onRemoveExercise,
  onEditSetType,
  onAddExercise,
}: Props) => {
  const styles = usePlanEditorStyles()

  return (
    <Panel.Root>
      <PlanBuilder.DayHeader
        weekDay={day.weekDay}
        isRest={day.isRest}
        onToggleTraining={onToggleTraining}
      />

      {day.isRest ? (
        <EmptyState
          variant="inline"
          icon={Moon}
          title="Dia de descanso. Ative o treino para montar os exercícios."
        />
      ) : (
        <>
          <View style={styles.dayFields}>
            <View style={styles.nameField}>
              <Input
                label="Treino"
                placeholder="Ex.: Peito e tríceps"
                value={day.name}
                onChangeText={text => onUpdateDay({ name: text })}
                error={errors[`${dayIndex}.name`]}
              />
            </View>
            <View style={styles.minutesField}>
              <Input
                label="Duração (min)"
                keyboardType="number-pad"
                value={day.minutes}
                onChangeText={text => onUpdateDay({ minutes: text })}
                error={errors[`${dayIndex}.minutes`]}
              />
            </View>
          </View>

          <Text variant="label" tone="secondary">
            Exercícios · {day.exercises.length}
          </Text>

          <SortableList.Root onReorder={onMoveExercise}>
            {day.exercises.map((exercise, exerciseIndex) => (
              <SortableList.Item key={exercise.key} index={exerciseIndex}>
                <PlanBuilder.Exercise
                  exercise={exercise}
                  isFirst={exerciseIndex === 0}
                  isExpanded={expandedExerciseKeys.includes(exercise.key)}
                  error={errors[`${dayIndex}.${exercise.key}`]}
                  onToggleExpanded={() => onToggleExpanded(exercise.key)}
                  onChange={patch => onChangeExercise(exerciseIndex, patch)}
                  onRemove={() => onRemoveExercise(exerciseIndex)}
                  onEditSetType={
                    onEditSetType
                      ? setIndex => onEditSetType(exerciseIndex, setIndex)
                      : undefined
                  }
                />
              </SortableList.Item>
            ))}
          </SortableList.Root>

          {errors[`${dayIndex}.exercises`] ? (
            <Text variant="caption" tone="danger">
              {errors[`${dayIndex}.exercises`]}
            </Text>
          ) : null}

          <AddButton label="Adicionar exercício" onPress={onAddExercise} />
        </>
      )}
    </Panel.Root>
  )
}

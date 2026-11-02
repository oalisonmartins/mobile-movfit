import { secondsToMinutes } from "date-fns"
import { type NativeStackNavigationProp, useNavigation } from "expo-router"
import { Moon } from "lucide-react-native"
import { type ReactNode, useEffect, useState } from "react"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { toast } from "sonner-native"
import { AddButton } from "@/components/AddButton"
import { Button } from "@/components/Button"
import { EmptyState } from "@/components/Feedback"
import { Input } from "@/components/Input"
import { BackHeader, StickyFooter } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { SortableList } from "@/components/SortableList"
import { Text } from "@/components/Text"
import { PlanBuilder } from "@/components/workout/PlanBuilder"
import { TrainingGuide } from "@/components/workout/TrainingGuide"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { DEFAULT_REPS_RANGE_BY_EXPERIENCE, MAX_SUGGESTED_SESSION_MINUTES } from "@/constants/workout-templates"
import { useTheme } from "@/contexts/theme"
import { useWorkoutSetTypes } from "@/hooks/queries/workout/use-workout-set-types"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useTrainingGuideStore } from "@/stores/training-guide"
import type { Exercise } from "@/types/exercise"
import type { SetTypeOption } from "@/types/set-type"
import type { WorkoutPreference } from "@/types/workout"
import type { DayDraft, ExerciseDraft } from "@/types/workout-draft"
import type { WorkoutPlanSubmission } from "@/types/workout-plan-input"
import { moveItem } from "@/utils/move-item"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { buildWorkoutPlanInput } from "@/utils/workouts/build-workout-plan-input"
import { createExerciseDraftFromCatalog } from "@/utils/workouts/create-exercise-draft-from-catalog"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { hasSystemSetTypes } from "@/utils/workouts/set-types/has-system-set-types"
import { validateWorkoutPlanDraft } from "@/utils/workouts/validate-workout-plan-draft"

const GUIDE_AUTO_OPEN_DELAY_IN_MS = 400

interface PlanEditorProps {
  title: string
  initialName: string
  initialDays: DayDraft[]
  preference: WorkoutPreference
  submitLabel: string
  isSubmitting: boolean
  notice?: ReactNode
  onCancel: () => void
  onSubmit: (submission: WorkoutPlanSubmission) => void
}

interface SetTypeEditor {
  exerciseIndex: number
  setIndex: number
}

interface UpdateExerciseParams {
  dayIndex: number
  exerciseIndex: number
  patch: Partial<ExerciseDraft>
}

export const PlanEditor = ({
  title,
  initialName,
  initialDays,
  preference,
  submitLabel,
  isSubmitting,
  notice,
  onCancel,
  onSubmit,
}: PlanEditorProps) => {
  const { colors, sizes, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  const navigation = useNavigation<NativeStackNavigationProp<Record<string, undefined>>>()
  const [name, setName] = useState(initialName)
  const [days, setDays] = useState<DayDraft[]>(initialDays)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [selectedDayIndex, setSelectedDayIndex] = useState(0)
  const [isExerciseSheetOpen, setIsExerciseSheetOpen] = useState(false)
  const [isGuideOpen, setIsGuideOpen] = useState(false)
  const [expandedExerciseKeys, setExpandedExerciseKeys] = useState<string[]>([])
  const [setTypeEditor, setSetTypeEditor] = useState<SetTypeEditor | null>(null)
  const setTypeOptions = useSetTypeOptions()
  const workoutSetTypes = useWorkoutSetTypes()
  const [hasEnteredScreen, setHasEnteredScreen] = useState(false)
  const hasSeenGuide = useTrainingGuideStore(state => state.hasSeenGuide)
  const hasHydratedGuide = useTrainingGuideStore(state => state.hasHydrated)
  const markGuideAsSeen = useTrainingGuideStore(state => state.markGuideAsSeen)

  const maxMinutes = secondsToMinutes(preference.availableTimePerDayInSeconds)
  const maxDays = preference.availableDaysPerWeek
  const selectedDay = days[selectedDayIndex]
  const editedExercise = setTypeEditor ? selectedDay?.exercises[setTypeEditor.exerciseIndex] : undefined
  const editedSetTypeId = setTypeEditor ? editedExercise?.setTypeIds[setTypeEditor.setIndex] : undefined
  const editedSetLabel =
    editedExercise && setTypeEditor
      ? (getSetLabels(
          editedExercise.setTypeIds.map(typeId => ({ typeId })),
          setTypeOptions,
        )[setTypeEditor.setIndex] ?? "")
      : ""
  const invalidDayIndexes = days
    .map((_, dayIndex) => dayIndex)
    .filter(dayIndex => Object.keys(errors).some(key => key.startsWith(`${dayIndex}.`)))

  useEffect(() => {
    return navigation.addListener("transitionEnd", () => setHasEnteredScreen(true))
  }, [navigation])

  useEffect(() => {
    if (!hasEnteredScreen || !hasHydratedGuide || hasSeenGuide) return

    const timeout = setTimeout(() => setIsGuideOpen(true), GUIDE_AUTO_OPEN_DELAY_IN_MS)

    return () => clearTimeout(timeout)
  }, [hasEnteredScreen, hasHydratedGuide, hasSeenGuide])

  const closeGuide = () => {
    setIsGuideOpen(false)
    markGuideAsSeen()
  }

  const updateDay = (dayIndex: number, patch: Partial<DayDraft>) =>
    setDays(currentDays =>
      currentDays.map((day, currentIndex) => (currentIndex === dayIndex ? { ...day, ...patch } : day)),
    )

  const updateExercise = ({ dayIndex, exerciseIndex, patch }: UpdateExerciseParams) =>
    setDays(currentDays =>
      currentDays.map((day, currentIndex) =>
        currentIndex === dayIndex
          ? {
              ...day,
              exercises: day.exercises.map((exercise, currentExerciseIndex) =>
                currentExerciseIndex === exerciseIndex ? { ...exercise, ...patch } : exercise,
              ),
            }
          : day,
      ),
    )

  const toggleTraining = (dayIndex: number, isTraining: boolean) => {
    const day = days[dayIndex]

    updateDay(dayIndex, {
      isRest: !isTraining,
      minutes:
        isTraining && parseInteger(day.minutes) === 0
          ? String(Math.min(MAX_SUGGESTED_SESSION_MINUTES, maxMinutes))
          : day.minutes,
    })
  }

  const moveExercise = (dayIndex: number, from: number, to: number) => {
    updateDay(dayIndex, { exercises: moveItem({ items: days[dayIndex].exercises, from, to }) })
  }

  const removeExercise = (dayIndex: number, exerciseIndex: number) => {
    updateDay(dayIndex, {
      exercises: days[dayIndex].exercises.filter((_, currentIndex) => currentIndex !== exerciseIndex),
    })
  }

  const addExercise = (exercise: Exercise) => {
    if (!selectedDay) return

    const exerciseDraft = createExerciseDraftFromCatalog(
      exercise,
      DEFAULT_REPS_RANGE_BY_EXPERIENCE[preference.experienceLevel],
    )

    updateDay(selectedDayIndex, { exercises: [...selectedDay.exercises, exerciseDraft] })
    setExpandedExerciseKeys(currentKeys => [...currentKeys, exerciseDraft.key])
  }

  const toggleExpanded = (exerciseKey: string) =>
    setExpandedExerciseKeys(currentKeys =>
      currentKeys.includes(exerciseKey)
        ? currentKeys.filter(currentKey => currentKey !== exerciseKey)
        : [...currentKeys, exerciseKey],
    )

  const selectSetType = (typeId: string) => {
    if (setTypeEditor && editedExercise) {
      updateExercise({
        dayIndex: selectedDayIndex,
        exerciseIndex: setTypeEditor.exerciseIndex,
        patch: {
          setTypeIds: editedExercise.setTypeIds.map((currentTypeId, setIndex) =>
            setIndex === setTypeEditor.setIndex ? typeId : currentTypeId,
          ),
        },
      })
    }

    setSetTypeEditor(null)
  }

  const resetRemovedSetType = (option: SetTypeOption) =>
    setDays(currentDays =>
      currentDays.map(day => ({
        ...day,
        exercises: day.exercises.map(exercise => ({
          ...exercise,
          setTypeIds: exercise.setTypeIds.map(typeId => (typeId === option.id ? DEFAULT_SET_TYPE_ID : typeId)),
        })),
      })),
    )

  const loadWorkoutSetTypes = async () => {
    if (workoutSetTypes.data && hasSystemSetTypes(workoutSetTypes.data)) return workoutSetTypes.data

    const { data } = await workoutSetTypes.refetch()

    return data && hasSystemSetTypes(data) ? data : undefined
  }

  const submit = async () => {
    const nextErrors = validateWorkoutPlanDraft({ name, days, maxDays, maxMinutes })

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error("Revise os campos destacados")
      return
    }

    const loadedWorkoutSetTypes = await loadWorkoutSetTypes()

    if (!loadedWorkoutSetTypes) {
      toast.error("Não foi possível carregar os tipos de série. Tente de novo.")
      return
    }

    onSubmit({
      input: buildWorkoutPlanInput({ name, days, workoutSetTypes: loadedWorkoutSetTypes }),
      days,
    })
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader title={title} onBack={onCancel} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          gap: sizes.screen.sectionGap,
          paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
        }}
      >
        {notice}

        <TrainingGuide.Card onPress={() => setIsGuideOpen(true)} />

        <Input label="Nome do plano" value={name} onChangeText={setName} error={errors.name} maxLength={60} />

        <View style={{ gap: spacing[2] }}>
          <View style={{ gap: spacing[0.5] }}>
            <Text variant="label" tone="secondary">
              Semana
            </Text>
            <Text variant="caption" tone="muted">
              Até {maxDays} dias de treino de até {maxMinutes} min, pela sua preferência. Toque em um dia para editar.
            </Text>
          </View>
          <PlanBuilder.WeekPicker
            days={days}
            selectedIndex={selectedDayIndex}
            invalidIndexes={invalidDayIndexes}
            onSelect={setSelectedDayIndex}
          />
          {errors.days ? (
            <Text variant="caption" tone="danger">
              {errors.days}
            </Text>
          ) : invalidDayIndexes.length > 0 ? (
            <Text variant="caption" tone="danger">
              Revise os dias marcados em vermelho
            </Text>
          ) : null}
        </View>

        {selectedDay && (
          <Panel.Root>
            <PlanBuilder.DayHeader
              weekDay={selectedDay.weekDay}
              isRest={selectedDay.isRest}
              onToggleTraining={isTraining => toggleTraining(selectedDayIndex, isTraining)}
            />

            {selectedDay.isRest ? (
              <EmptyState
                variant="inline"
                icon={Moon}
                title="Dia de descanso. Ative o treino para montar os exercícios."
              />
            ) : (
              <>
                <View style={{ flexDirection: "row", gap: spacing[3] }}>
                  <View style={{ flex: 3 }}>
                    <Input
                      label="Treino"
                      placeholder="Ex.: Peito e tríceps"
                      value={selectedDay.name}
                      onChangeText={text => updateDay(selectedDayIndex, { name: text })}
                      error={errors[`${selectedDayIndex}.name`]}
                    />
                  </View>
                  <View style={{ flex: 2 }}>
                    <Input
                      label="Duração (min)"
                      keyboardType="number-pad"
                      value={selectedDay.minutes}
                      onChangeText={text => updateDay(selectedDayIndex, { minutes: text })}
                      error={errors[`${selectedDayIndex}.minutes`]}
                    />
                  </View>
                </View>

                <Text variant="label" tone="secondary">
                  Exercícios · {selectedDay.exercises.length}
                </Text>

                <SortableList.Root onReorder={(from, to) => moveExercise(selectedDayIndex, from, to)}>
                  {selectedDay.exercises.map((exercise, exerciseIndex) => (
                    <SortableList.Item key={exercise.key} index={exerciseIndex}>
                      <PlanBuilder.Exercise
                        exercise={exercise}
                        isFirst={exerciseIndex === 0}
                        isExpanded={expandedExerciseKeys.includes(exercise.key)}
                        error={errors[`${selectedDayIndex}.${exercise.key}`]}
                        onToggleExpanded={() => toggleExpanded(exercise.key)}
                        onChange={patch => updateExercise({ dayIndex: selectedDayIndex, exerciseIndex, patch })}
                        onRemove={() => removeExercise(selectedDayIndex, exerciseIndex)}
                        onEditSetType={setIndex => setSetTypeEditor({ exerciseIndex, setIndex })}
                      />
                    </SortableList.Item>
                  ))}
                </SortableList.Root>

                {errors[`${selectedDayIndex}.exercises`] ? (
                  <Text variant="caption" tone="danger">
                    {errors[`${selectedDayIndex}.exercises`]}
                  </Text>
                ) : null}

                <AddButton label="Adicionar exercício" onPress={() => setIsExerciseSheetOpen(true)} />
              </>
            )}
          </Panel.Root>
        )}
      </ScrollView>

      <StickyFooter>
        <Button label="Cancelar" variant="outline" onPress={onCancel} />
        <Button label={submitLabel} onPress={submit} loading={isSubmitting} style={{ flex: 1 }} />
      </StickyFooter>

      <PlanBuilder.ExerciseSheet
        visible={isExerciseSheetOpen}
        selectedIds={
          selectedDay?.exercises.map(exercise => exercise.exerciseId).filter(exerciseId => exerciseId !== undefined) ??
          []
        }
        onClose={() => setIsExerciseSheetOpen(false)}
        onSelect={addExercise}
      />

      <PlanBuilder.SetTypeSheet
        visible={editedSetTypeId !== undefined}
        setLabel={editedSetLabel}
        exerciseName={editedExercise?.name ?? ""}
        selectedId={editedSetTypeId ?? DEFAULT_SET_TYPE_ID}
        onClose={() => setSetTypeEditor(null)}
        onSelect={selectSetType}
        onRemoveCustom={resetRemovedSetType}
      />

      <TrainingGuide.Sheet visible={isGuideOpen} onClose={closeGuide} />
    </View>
  )
}

import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { MUSCLE_LABELS } from "@/constants/labels"
import { DEFAULT_REPS_RANGE_BY_EXPERIENCE } from "@/constants/workout-templates"
import {
  EMPHASIZED_MUSCLES,
  type EmphasizedMuscle,
  type WeekDay,
} from "@/domain/enums/workout"
import type { Exercise } from "@/domain/types/exercise"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import { useExerciseSearch } from "@/presentation/hooks/data/exercise/use-exercise-search"
import { useWorkoutPreference } from "@/presentation/hooks/data/workout/use-workout-preference"
import { useDebouncedValue } from "@/presentation/hooks/use-debounced-value"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useDraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan"
import { createExerciseDraftFromCatalog } from "@/utils/workouts/create-exercise-draft-from-catalog"

const { picker: COPY } = WORKOUT_PLAN_EDITOR_COPY

const useExercisePicker = () => {
  const { weekDay } = useLocalSearchParams<{ weekDay: WeekDay }>()
  const day = useDraftWorkoutPlan(({ state }) =>
    state.days.find(currentDay => currentDay.weekDay === weekDay),
  )
  const addExercises = useDraftWorkoutPlan(
    ({ actions }) => actions.addExercises,
  )
  const preference = useWorkoutPreference()
  const { unitSystem } = useUnitSystem()
  const [term, setTerm] = useState("")
  const [muscle, setMuscle] = useState<EmphasizedMuscle>()
  const [selectedExercises, setSelectedExercises] = useState<Exercise[]>([])
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useExerciseSearch({ term: debouncedTerm, muscle })
  const results = search.data ?? []
  const dayExercises = day?.exercises ?? []
  const inPlanIds = new Set(dayExercises.map(exercise => exercise.exerciseId))
  const inPlanNames = new Set(
    dayExercises.map(exercise => exercise.name.trim().toLowerCase()),
  )
  const selectedIds = new Set(selectedExercises.map(exercise => exercise.id))
  const selectedCount = selectedExercises.length

  const describeResultsTitle = () => {
    if (debouncedTerm) return COPY.describeSearchResults(debouncedTerm)
    if (muscle)
      return COPY.describeMuscleResults(MUSCLE_LABELS[muscle], results.length)

    return COPY.popular
  }

  const toggleExercise = (exercise: Exercise) =>
    setSelectedExercises(currentExercises =>
      currentExercises.some(current => current.id === exercise.id)
        ? currentExercises.filter(current => current.id !== exercise.id)
        : [...currentExercises, exercise],
    )

  const submit = () => {
    if (!day || !preference.data || selectedCount === 0) return

    const repsRange =
      DEFAULT_REPS_RANGE_BY_EXPERIENCE[preference.data.experienceLevel]

    addExercises(
      day.weekDay,
      selectedExercises.map(exercise =>
        createExerciseDraftFromCatalog(exercise, repsRange, unitSystem),
      ),
    )
    router.back()
  }

  return {
    onClose: router.back,
    search: {
      value: term,
      onChangeText: setTerm,
    },
    muscleFilters: [
      {
        key: "all",
        label: COPY.allMuscles,
        isSelected: !muscle,
        onPress: () => setMuscle(undefined),
      },
      ...EMPHASIZED_MUSCLES.map(item => ({
        key: item,
        label: MUSCLE_LABELS[item],
        isSelected: muscle === item,
        onPress: () => setMuscle(item),
      })),
    ],
    resultsTitle: describeResultsTitle(),
    isFetching: search.isFetching,
    errorMessage: search.isError ? search.error.message : null,
    hasNoResults: !search.isPending && results.length === 0,
    results: results.map(exercise => {
      const isInPlan =
        inPlanIds.has(exercise.id) ||
        inPlanNames.has(exercise.name.trim().toLowerCase())

      return {
        key: exercise.id,
        name: exercise.name,
        meta: COPY.describeMeta(
          exercise.primaryMuscle
            ? MUSCLE_LABELS[exercise.primaryMuscle]
            : COPY.wholeBody,
          exercise.isBodyweight,
        ),
        isInPlan,
        isChecked: !isInPlan && selectedIds.has(exercise.id),
        onPress: () => toggleExercise(exercise),
      }
    }),
    submit: {
      label:
        selectedCount > 0
          ? COPY.describeSubmit(selectedCount)
          : COPY.selectExercises,
      isDisabled: selectedCount === 0 || !day || !preference.data,
      onPress: submit,
    },
  }
}

export type ExercisePickerState = ReturnType<typeof useExercisePicker>

export default useExercisePicker

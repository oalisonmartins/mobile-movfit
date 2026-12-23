import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import {
  DEFAULT_REPS_RANGE_BY_EXPERIENCE,
  EMPHASIZED_MUSCLES,
  type EmphasizedMuscle,
} from "@/application/adapters/workout"
import { createDraftExerciseFromCatalog } from "@/application/helpers/workouts/create-draft-exercise-from-catalog"
import { useGetExerciseSearch } from "@/application/hooks/data/exercise/use-get-exercise-search"
import { useGetWorkoutPreference } from "@/application/hooks/data/workout/use-get-workout-preference"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { MUSCLE_LABELS } from "@/presentation/constants/labels"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import { useDraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan"
import type { Exercise } from "@/shared/contracts/workout"
import { type WeekDay } from "@/shared/enums/week-day"
import { useDebouncedValue } from "@/shared/hooks/use-debounced-value"

const { picker: COPY } = WORKOUT_PLAN_EDITOR_COPY

export function useExercisePicker() {
  const { weekDay } = useLocalSearchParams<{ weekDay: WeekDay }>()
  const day = useDraftWorkoutPlan(({ state }) => {
    return state.days.find(currentDay => {
      return currentDay.weekDay === weekDay
    })
  })
  const addExercises = useDraftWorkoutPlan(({ actions }) => {
    return actions.addExercises
  })
  const preference = useGetWorkoutPreference()
  const { unitSystem } = useUnitSystem()
  const [term, setTerm] = useState("")
  const [muscle, setMuscle] = useState<EmphasizedMuscle>()
  const [selectedExercises, setSelectedExercises] = useState<Exercise[]>([])
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useGetExerciseSearch({ term: debouncedTerm, muscle })
  const results = search.data ?? []
  const dayExercises = day?.exercises ?? []
  const inPlanIds = new Set(
    dayExercises.map(exercise => {
      return exercise.exerciseId
    }),
  )
  const inPlanNames = new Set(
    dayExercises.map(exercise => {
      return exercise.name.trim().toLowerCase()
    }),
  )
  const selectedIds = new Set(
    selectedExercises.map(exercise => {
      return exercise.id
    }),
  )
  const selectedCount = selectedExercises.length

  function describeResultsTitle() {
    if (debouncedTerm) {
      return COPY.describeSearchResults(debouncedTerm)
    }
    if (muscle) {
      return COPY.describeMuscleResults(MUSCLE_LABELS[muscle], results.length)
    }

    return COPY.popular
  }

  function toggleExercise(exercise: Exercise) {
    setSelectedExercises(currentExercises => {
      return currentExercises.some(current => {
        return current.id === exercise.id
      })
        ? currentExercises.filter(current => {
            return current.id !== exercise.id
          })
        : [...currentExercises, exercise]
    })
  }

  function submit() {
    if (!day || !preference.data || selectedCount === 0) {
      return
    }

    const repsRange =
      DEFAULT_REPS_RANGE_BY_EXPERIENCE[preference.data.experienceLevel]

    addExercises(
      day.weekDay,
      selectedExercises.map(exercise => {
        return createDraftExerciseFromCatalog(exercise, repsRange, unitSystem)
      }),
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
        onPress: () => {
          setMuscle(undefined)
        },
      },
      ...EMPHASIZED_MUSCLES.map(item => {
        return {
          key: item,
          label: MUSCLE_LABELS[item],
          isSelected: muscle === item,
          onPress: () => {
            setMuscle(item)
          },
        }
      }),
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
        onPress: () => {
          toggleExercise(exercise)
        },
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

export type UseExercisePickerReturn = ReturnType<typeof useExercisePicker>

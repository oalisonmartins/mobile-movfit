import { router, useLocalSearchParams } from "expo-router"
import {
  countWorkingSets,
  DEFAULT_REPS_RANGE_BY_EXPERIENCE,
  MAX_SUGGESTED_SESSION_MINUTES,
  REPS_IN_RESERVE_BY_EXPERIENCE,
  suggestPlanExercises,
} from "@/application/adapters/workout"
import { exerciseCatalog } from "@/application/constants/exercise-catalog"
import { createDraftExerciseFromCatalog } from "@/application/helpers/workouts/create-draft-exercise-from-catalog"
import { useGetRejectedExercises } from "@/application/hooks/data/workout/use-get-rejected-exercises"
import { useGetWorkoutPreference } from "@/application/hooks/data/workout/use-get-workout-preference"
import { useRejectExercise } from "@/application/hooks/data/workout/use-reject-exercise"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { MUSCLE_LABELS } from "@/presentation/constants/labels"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import { useDraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan"
import { getWeekDayLetters } from "@/shared/components/week-day-picker"
import { WEEK_DAY_LABELS } from "@/shared/constants/week-day-labels"
import type { WeekDay } from "@/shared/enums/week-day"
import { parseInteger } from "@/shared/helpers/numbers/parse-integer"
import { toast } from "@/shared/lib/toast"

const { day: COPY } = WORKOUT_PLAN_EDITOR_COPY

type DayType = "workout" | "rest"

const DAY_TYPE_OPTIONS: { value: DayType; label: string }[] = [
  { value: "workout", label: COPY.workout },
  { value: "rest", label: COPY.rest },
]

export function useWorkoutPlanDay() {
  const { weekDay } = useLocalSearchParams<{ weekDay: WeekDay }>()
  const days = useDraftWorkoutPlan(({ state }) => {
    return state.days
  })
  const updateDay = useDraftWorkoutPlan(({ actions }) => {
    return actions.updateWorkoutDay
  })
  const moveExercise = useDraftWorkoutPlan(({ actions }) => {
    return actions.moveExercise
  })
  const addExercises = useDraftWorkoutPlan(({ actions }) => {
    return actions.addExercises
  })
  const rejectedExercises = useGetRejectedExercises()
  const rejectExercise = useRejectExercise()
  const preference = useGetWorkoutPreference()
  const { unitSystem } = useUnitSystem()
  const day = days.find(currentDay => {
    return currentDay.weekDay === weekDay
  })
  const workoutWeekDays = days
    .filter(currentDay => {
      return !currentDay.isRest
    })
    .map(currentDay => {
      return currentDay.weekDay
    })
  const letter = weekDay
    ? getWeekDayLetters(workoutWeekDays).get(weekDay)
    : undefined
  const exercises = day?.exercises ?? []
  const setsCount = exercises.reduce((total, exercise) => {
    return total + countWorkingSets(exercise.setTypeIds)
  }, 0)

  const dayType: DayType = day?.isRest ? "rest" : "workout"

  const suggestions =
    day && weekDay && preference.data && rejectedExercises.data
      ? suggestPlanExercises({
          days,
          weekDay,
          preference: preference.data,
          rejectedExerciseIds: rejectedExercises.data.map(rejectedExercise => {
            return rejectedExercise.exerciseId
          }),
          catalog: exerciseCatalog,
        })
      : []

  function changeType(type: DayType) {
    if (!day) {
      return
    }

    updateDay(day.weekDay, {
      isRest: type === "rest",
      minutes:
        type === "workout" && parseInteger(day.minutes) === 0
          ? String(MAX_SUGGESTED_SESSION_MINUTES)
          : day.minutes,
    })
  }

  return {
    errorMessage: day ? null : COPY.missingDraft,
    title:
      day && letter
        ? COPY.describeTitle(
            letter,
            WEEK_DAY_LABELS[day.weekDay].split("-")[0] ?? "",
          )
        : COPY.restTitle,
    onBack: router.back,
    isRest: day?.isRest ?? true,
    name: {
      value: day?.name ?? "",
      onChangeText: (name: string) => {
        if (day) {
          updateDay(day.weekDay, { name })
        }
      },
    },
    type: {
      options: DAY_TYPE_OPTIONS,
      value: dayType,
      onChange: changeType,
    },
    summary: COPY.describeSummary(setsCount, parseInteger(day?.minutes ?? "0")),
    exercises: exercises.map((exercise, exerciseIndex) => {
      return {
        key: exercise.key,
        index: exerciseIndex,
        name: exercise.name,
        meta: COPY.describeExerciseMeta(
          countWorkingSets(exercise.setTypeIds),
          exercise.minReps,
          exercise.maxReps,
          exercise.repsInReserve,
        ),
        reorderLabel: COPY.describeReorder(exercise.name),
        isSortable: exercises.length > 1,
        onPress: () => {
          router.navigate({
            pathname: "/workout/editor/exercise/[exerciseKey]",
            params: { exerciseKey: exercise.key, weekDay: weekDay ?? "" },
          })
        },
      }
    }),
    suggestions: {
      title: COPY.suggestionsTitle,
      description: COPY.suggestionsDescription,
      items: suggestions.map(({ exercise, muscle, weeklySets, targetSets }) => {
        return {
          key: exercise.id,
          name: exercise.name,
          description: COPY.describeSuggestionReason(
            MUSCLE_LABELS[muscle],
            weeklySets,
            targetSets,
          ),
          addLabel: COPY.describeAddSuggestion(exercise.name),
          rejectLabel: COPY.describeRejectSuggestion(exercise.name),
          onAdd: () => {
            if (!day || !preference.data) {
              return
            }

            addExercises(day.weekDay, [
              {
                ...createDraftExerciseFromCatalog(
                  exercise,
                  DEFAULT_REPS_RANGE_BY_EXPERIENCE[
                    preference.data.experienceLevel
                  ],
                  unitSystem,
                ),
                repsInReserve: String(
                  REPS_IN_RESERVE_BY_EXPERIENCE[
                    preference.data.experienceLevel
                  ],
                ),
              },
            ])
          },
          onReject: () => {
            rejectExercise.mutate(
              { exerciseId: exercise.id, name: exercise.name },
              {
                onSuccess: () => {
                  return toast.success(COPY.describeRejected(exercise.name))
                },
                onError: error => {
                  return toast.error(error.message)
                },
              },
            )
          },
        }
      }),
    },
    onReorder: (from: number, to: number) => {
      if (day) {
        moveExercise({ weekDay: day.weekDay, from, to })
      }
    },
    onAddExercise: () => {
      router.navigate({
        pathname: "/workout/editor/exercises",
        params: { weekDay: weekDay ?? "" },
      })
    },
  }
}

export type UseWorkoutPlanDayReturn = ReturnType<typeof useWorkoutPlanDay>

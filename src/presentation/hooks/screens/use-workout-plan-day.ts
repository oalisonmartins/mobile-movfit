import { router, useLocalSearchParams } from "expo-router"
import { MUSCLE_LABELS, WEEK_DAY_LABELS } from "@/constants/labels"
import { REPS_IN_RESERVE_BY_EXPERIENCE } from "@/constants/workout-generator"
import {
  DEFAULT_REPS_RANGE_BY_EXPERIENCE,
  MAX_SUGGESTED_SESSION_MINUTES,
} from "@/constants/workout-templates"
import type { WeekDay } from "@/domain/enums/workout"
import { exercisesMock } from "@/infrastructure/http/api/mocks/exercises"
import { toast } from "@/infrastructure/lib/toast"
import { getWeekDayLetters } from "@/presentation/components/shared/week-day-picker"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import { useRejectExercise } from "@/presentation/hooks/data/workout/use-reject-exercise"
import { useRejectedExercises } from "@/presentation/hooks/data/workout/use-rejected-exercises"
import { useWorkoutPreference } from "@/presentation/hooks/data/workout/use-workout-preference"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useDraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { countWorkingSets } from "@/utils/workouts/count-working-sets"
import { createExerciseDraftFromCatalog } from "@/utils/workouts/create-exercise-draft-from-catalog"
import { suggestPlanExercises } from "@/utils/workouts/suggest-plan-exercises"

const { day: COPY } = WORKOUT_PLAN_EDITOR_COPY

type DayType = "workout" | "rest"

const DAY_TYPE_OPTIONS: { value: DayType; label: string }[] = [
  { value: "workout", label: COPY.workout },
  { value: "rest", label: COPY.rest },
]

const useWorkoutPlanDay = () => {
  const { weekDay } = useLocalSearchParams<{ weekDay: WeekDay }>()
  const days = useDraftWorkoutPlan(({ state }) => state.days)
  const updateDay = useDraftWorkoutPlan(
    ({ actions }) => actions.updateWorkoutDay,
  )
  const moveExercise = useDraftWorkoutPlan(
    ({ actions }) => actions.moveExercise,
  )
  const addExercises = useDraftWorkoutPlan(
    ({ actions }) => actions.addExercises,
  )
  const rejectedExercises = useRejectedExercises()
  const rejectExercise = useRejectExercise()
  const preference = useWorkoutPreference()
  const { unitSystem } = useUnitSystem()
  const day = days.find(currentDay => currentDay.weekDay === weekDay)
  const workoutWeekDays = days
    .filter(currentDay => !currentDay.isRest)
    .map(currentDay => currentDay.weekDay)
  const letter = weekDay
    ? getWeekDayLetters(workoutWeekDays).get(weekDay)
    : undefined
  const exercises = day?.exercises ?? []
  const setsCount = exercises.reduce(
    (total, exercise) => total + countWorkingSets(exercise.setTypeIds),
    0,
  )

  const dayType: DayType = day?.isRest ? "rest" : "workout"

  const suggestions =
    day && weekDay && preference.data && rejectedExercises.data
      ? suggestPlanExercises({
          days,
          weekDay,
          preference: preference.data,
          rejectedExerciseIds: rejectedExercises.data.map(
            rejectedExercise => rejectedExercise.exerciseId,
          ),
          catalog: exercisesMock,
        })
      : []

  const changeType = (type: DayType) => {
    if (!day) return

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
        if (day) updateDay(day.weekDay, { name })
      },
    },
    type: {
      options: DAY_TYPE_OPTIONS,
      value: dayType,
      onChange: changeType,
    },
    summary: COPY.describeSummary(setsCount, parseInteger(day?.minutes ?? "0")),
    exercises: exercises.map((exercise, exerciseIndex) => ({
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
      onPress: () =>
        router.navigate({
          pathname: "/workout/editor/exercise/[exerciseKey]",
          params: { exerciseKey: exercise.key, weekDay: weekDay ?? "" },
        }),
    })),
    suggestions: {
      title: COPY.suggestionsTitle,
      description: COPY.suggestionsDescription,
      items: suggestions.map(
        ({ exercise, muscle, weeklySets, targetSets }) => ({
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
            if (!day || !preference.data) return

            addExercises(day.weekDay, [
              {
                ...createExerciseDraftFromCatalog(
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
          onReject: () =>
            rejectExercise.mutate(
              { exerciseId: exercise.id, name: exercise.name },
              {
                onSuccess: () =>
                  toast.success(COPY.describeRejected(exercise.name)),
                onError: error => toast.error(error.message),
              },
            ),
        }),
      ),
    },
    onReorder: (from: number, to: number) => {
      if (day) moveExercise({ weekDay: day.weekDay, from, to })
    },
    onAddExercise: () =>
      router.navigate({
        pathname: "/workout/editor/exercises",
        params: { weekDay: weekDay ?? "" },
      }),
  }
}

export type WorkoutPlanDayState = ReturnType<typeof useWorkoutPlanDay>

export default useWorkoutPlanDay

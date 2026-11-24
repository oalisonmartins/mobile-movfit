import { router, useLocalSearchParams } from "expo-router"
import { getWeekDayLetters } from "@/components/common/WeekDayPicker"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import { MAX_SUGGESTED_SESSION_MINUTES } from "@/constants/workout-templates"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/copies/screens/workout-plan-editor"
import type { WeekDay } from "@/enums/workout"
import { useDraftWorkoutPlan } from "@/stores/draft-workout-plan"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { countWorkingSets } from "@/utils/workouts/count-working-sets"

const { day: COPY } = WORKOUT_PLAN_EDITOR_COPY

type DayType = "training" | "rest"

const DAY_TYPE_OPTIONS: { value: DayType; label: string }[] = [
  { value: "training", label: COPY.training },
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
  const day = days.find(currentDay => currentDay.weekDay === weekDay)
  const trainingWeekDays = days
    .filter(currentDay => !currentDay.isRest)
    .map(currentDay => currentDay.weekDay)
  const letter = weekDay
    ? getWeekDayLetters(trainingWeekDays).get(weekDay)
    : undefined
  const exercises = day?.exercises ?? []
  const setsCount = exercises.reduce(
    (total, exercise) => total + countWorkingSets(exercise.setTypeIds),
    0,
  )

  const dayType: DayType = day?.isRest ? "rest" : "training"

  const changeType = (type: DayType) => {
    if (!day) return

    updateDay(day.weekDay, {
      isRest: type === "rest",
      minutes:
        type === "training" && parseInteger(day.minutes) === 0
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

import { router, useLocalSearchParams } from "expo-router"
import {
  buildWeekSplit,
  findWeekSplitDay,
  getDoneSetsByMuscle,
  getGoalsReachedBySession,
  groupSetsByRadar,
} from "@/application/adapters/workout"
import { getWeeklyGoalProgress } from "@/application/helpers/workouts/get-weekly-goal-progress"
import { filterSessionsInWeek } from "@/application/helpers/workouts/sessions/filter-sessions-in-week"
import { useGetWorkoutPlan } from "@/application/hooks/data/workout/use-get-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { refetchEnabledQueries } from "@/application/lib/query/refetch-enabled-queries"
import { useWorkoutSession } from "@/application/stores/workout-session"
import { WORKOUT_DAY_COPY } from "@/presentation/copies/screens/workout-day"
import { describeGoalsReached } from "@/presentation/helpers/workouts/describe-goals-reached"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { WEEK_DAY_LABELS } from "@/shared/constants/week-day-labels"
import { formatDurationFromSeconds } from "@/shared/helpers/dates/format-duration-from-seconds"

function startWorkout(workoutDayId: string) {
  router.navigate({
    pathname: "/workout/execute",
    params: { day: workoutDayId },
  })
}

export function useWorkoutDay() {
  const { id: workoutDayId = "", planId = "" } = useLocalSearchParams<{
    id: string
    planId: string
  }>()
  const plan = useGetWorkoutPlan(planId)
  const planDays = useGetWorkoutPlanDays(planId)
  const history = useWorkoutHistory()
  const setTypeOptions = useSetTypeOptions()
  const activeSession = useWorkoutSession(({ state }) => {
    return state.session
  })

  const workoutDays = planDays.data ?? []
  const weekSplit = buildWeekSplit(workoutDays)
  const splitDay = findWeekSplitDay(weekSplit, workoutDayId)
  const workoutDay = splitDay?.workoutDay ?? null
  const isPending = plan.isPending || planDays.isPending
  const errorMessage =
    (plan.error ?? planDays.error)?.message ??
    (!isPending && !workoutDay ? WORKOUT_DAY_COPY.notFound : null)

  const exercises = (workoutDay?.exercises ?? [])
    .slice()
    .sort((first, second) => {
      return first.order - second.order
    })
  const axes = splitDay
    ? groupSetsByRadar(
        splitDay.setsByMuscle,
        exercises.map(exercise => {
          return {
            name: exercise.name,
            sets: exercise.targetSets,
            muscle: exercise.primaryMuscle,
          }
        }),
      )
    : []
  const hasTrainedAxes = axes.some(axis => {
    return axis.value > 0
  })

  const isPlanActive = plan.data?.isActive ?? false
  const isDoneThisWeek = filterSessionsInWeek(history).some(session => {
    return session.workoutDayId === workoutDayId
  })
  const goalsNotice =
    splitDay && isPlanActive && !isDoneThisWeek
      ? describeGoalsReached(
          getGoalsReachedBySession({
            doneBefore: getDoneSetsByMuscle(
              getWeeklyGoalProgress({
                sessions: history,
                workoutDays,
                setTypeOptions,
              }),
            ),
            added: splitDay.setsByMuscle,
          }),
        )
      : null

  const meta =
    workoutDay && splitDay
      ? [
          WEEK_DAY_LABELS[workoutDay.weekDay].split("-")[0],
          WORKOUT_DAY_COPY.describeExercises(exercises.length),
          formatDurationFromSeconds(workoutDay.estimatedDurationInSeconds),
          WORKOUT_DAY_COPY.describeSets(splitDay.totalSets),
        ].join(" · ")
      : ""

  function describeExerciseMeta(exerciseIndex: number) {
    const exercise = exercises[exerciseIndex]

    if (!exercise) {
      return ""
    }

    return [
      WORKOUT_DAY_COPY.describeSets(exercise.targetSets),
      WORKOUT_DAY_COPY.describeReps(exercise.minReps, exercise.maxReps),
      WORKOUT_DAY_COPY.describeRest(exercise.restTimeInSeconds),
    ].join(" · ")
  }

  return {
    isPending,
    errorMessage,
    refresh: () => {
      return refetchEnabledQueries([plan, planDays])
    },
    onBack: router.back,
    onEdit: () => {
      router.navigate({
        pathname: "/workout/editor",
        params: { planId },
      })
    },
    title: {
      letter: splitDay?.letter ?? "",
      title: workoutDay?.name ?? WORKOUT_DAY_COPY.fallbackTitle,
      meta,
    },
    radar: hasTrainedAxes
      ? {
          axes,
          accessibilityLabel: WORKOUT_DAY_COPY.describeRadar(
            axes
              .map(axis => {
                return `${axis.label} ${axis.value}`
              })
              .join(", "),
          ),
        }
      : null,
    goalsNotice,
    exercises: exercises.map((exercise, exerciseIndex) => {
      const exerciseMeta = describeExerciseMeta(exerciseIndex)

      return {
        key: exercise.id,
        number: exerciseIndex + 1,
        name: exercise.name,
        meta: exerciseMeta,
        accessibilityLabel: WORKOUT_DAY_COPY.describeExerciseLabel(
          exerciseIndex + 1,
          exercise.name,
          exerciseMeta,
        ),
        isFirst: exerciseIndex === 0,
      }
    }),
    footer:
      isPlanActive && workoutDay
        ? activeSession
          ? {
              label: WORKOUT_DAY_COPY.resume,
              isResume: true,
              onPress: () => {
                startWorkout(activeSession.workoutDayId)
              },
            }
          : {
              label: WORKOUT_DAY_COPY.start,
              isResume: false,
              onPress: () => {
                startWorkout(workoutDay.id)
              },
            }
        : null,
  }
}

export type UseWorkoutDayReturn = ReturnType<typeof useWorkoutDay>

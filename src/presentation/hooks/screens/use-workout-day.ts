import { router, useLocalSearchParams } from "expo-router"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import { refetchEnabledQueries } from "@/infrastructure/lib/query/refetch-enabled-queries"
import { WORKOUT_DAY_COPY } from "@/presentation/copies/screens/workout-day"
import { useWorkoutPlan } from "@/presentation/hooks/data/workout/use-workout-plan"
import { useWorkoutPlanDays } from "@/presentation/hooks/data/workout/use-workout-plan-days"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { useWorkoutSession } from "@/presentation/stores/workout-session"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { describeGoalsReached } from "@/utils/workouts/describe-goals-reached"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"
import { getDoneSetsByMuscle } from "@/utils/workouts/get-done-sets-by-muscle"
import { getGoalsReachedBySession } from "@/utils/workouts/get-goals-reached-by-session"
import { getWeeklyGoalProgress } from "@/utils/workouts/get-weekly-goal-progress"
import { groupSetsByRadar } from "@/utils/workouts/group-sets-by-radar"
import { filterSessionsInWeek } from "@/utils/workouts/sessions/filter-sessions-in-week"

const startWorkout = (workoutDayId: string) =>
  router.navigate({
    pathname: "/workout/execute",
    params: { day: workoutDayId },
  })

const useWorkoutDay = () => {
  const { id: workoutDayId = "", planId = "" } = useLocalSearchParams<{
    id: string
    planId: string
  }>()
  const plan = useWorkoutPlan(planId)
  const planDays = useWorkoutPlanDays(planId)
  const history = useWorkoutHistory()
  const setTypeOptions = useSetTypeOptions()
  const activeSession = useWorkoutSession(({ state }) => state.session)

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
    .sort((first, second) => first.order - second.order)
  const axes = splitDay
    ? groupSetsByRadar(
        splitDay.setsByMuscle,
        exercises.map(exercise => ({
          name: exercise.name,
          sets: exercise.targetSets,
          muscle: exercise.primaryMuscle,
        })),
      )
    : []
  const hasTrainedAxes = axes.some(axis => axis.value > 0)

  const isPlanActive = plan.data?.isActive ?? false
  const isDoneThisWeek = filterSessionsInWeek(history).some(
    session => session.workoutDayId === workoutDayId,
  )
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

  const describeExerciseMeta = (exerciseIndex: number) => {
    const exercise = exercises[exerciseIndex]

    if (!exercise) return ""

    return [
      WORKOUT_DAY_COPY.describeSets(exercise.targetSets),
      WORKOUT_DAY_COPY.describeReps(exercise.minReps, exercise.maxReps),
      WORKOUT_DAY_COPY.describeRest(exercise.restTimeInSeconds),
    ].join(" · ")
  }

  return {
    isPending,
    errorMessage,
    refresh: () => refetchEnabledQueries([plan, planDays]),
    onBack: router.back,
    onEdit: () =>
      router.navigate({ pathname: "/workout/editor", params: { planId } }),
    title: {
      letter: splitDay?.letter ?? "",
      title: workoutDay?.name ?? WORKOUT_DAY_COPY.fallbackTitle,
      meta,
    },
    radar: hasTrainedAxes
      ? {
          axes,
          accessibilityLabel: WORKOUT_DAY_COPY.describeRadar(
            axes.map(axis => `${axis.label} ${axis.value}`).join(", "),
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
              onPress: () => startWorkout(activeSession.workoutDayId),
            }
          : {
              label: WORKOUT_DAY_COPY.start,
              isResume: false,
              onPress: () => startWorkout(workoutDay.id),
            }
        : null,
  }
}

export type WorkoutDayState = ReturnType<typeof useWorkoutDay>

export default useWorkoutDay

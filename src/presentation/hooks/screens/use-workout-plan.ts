import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import {
  GOAL_LABELS,
  MUSCLE_LABELS,
  WEEK_DAY_SHORT_LABELS,
} from "@/constants/labels"
import { WEEKLY_SETS_RANGE } from "@/constants/workout-volume"
import type { EmphasizedMuscle } from "@/domain/enums/workout"
import { WEEK_DAYS } from "@/domain/enums/workout"
import { refetchEnabledQueries } from "@/infrastructure/lib/query/refetch-enabled-queries"
import { toast } from "@/infrastructure/lib/toast"
import { WORKOUT_PLAN_COPY } from "@/presentation/copies/screens/workout-plan"
import { useActivateWorkoutPlan } from "@/presentation/hooks/data/workout/use-activate-workout-plan"
import { useWorkoutPlan as useWorkoutPlanQuery } from "@/presentation/hooks/data/workout/use-workout-plan"
import { useWorkoutPlanDays } from "@/presentation/hooks/data/workout/use-workout-plan-days"
import { useWorkoutStreak } from "@/presentation/hooks/use-workout-streak"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { isUuid } from "@/utils/is-uuid"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"
import { getWeeklySetsByMuscle } from "@/utils/workouts/get-weekly-sets-by-muscle"

const CREATED_AT_FORMAT = "MMMM 'de' yyyy"

const useWorkoutPlan = () => {
  const { id = "" } = useLocalSearchParams<{ id: string }>()
  const plan = useWorkoutPlanQuery(id)
  const planDays = useWorkoutPlanDays(id)
  const activatePlan = useActivateWorkoutPlan()
  const streak = useWorkoutStreak()
  const [expandedMuscle, setExpandedMuscle] = useState<EmphasizedMuscle | null>(
    null,
  )

  const hasPlan = isUuid(id)
  const workoutPlan = plan.data
  const isActive = workoutPlan?.isActive ?? false
  const weekSplit = buildWeekSplit(planDays.data ?? [])
  const workoutDays = weekSplit.days.filter(day => day.workoutDay !== null)
  const todayIndex = WEEK_DAYS.indexOf(getTodayWeekDay())
  const doneCount = workoutDays.filter(
    day => streak.week[WEEK_DAYS.indexOf(day.weekDay)],
  ).length
  const weeklyMuscles = getWeeklySetsByMuscle(weekSplit)
  const inRangeCount = weeklyMuscles.filter(
    item =>
      item.sets >= WEEKLY_SETS_RANGE.min && item.sets <= WEEKLY_SETS_RANGE.max,
  ).length
  const belowCount = weeklyMuscles.filter(
    item => item.sets < WEEKLY_SETS_RANGE.min,
  ).length

  const describeStatus = (dayIndex: number, isWorkoutDay: boolean) => {
    if (!isActive || !isWorkoutDay) return null

    const isDone = streak.week[dayIndex] ?? false

    if (isDone)
      return dayIndex === todayIndex
        ? WORKOUT_PLAN_COPY.doneToday
        : WORKOUT_PLAN_COPY.done
    if (dayIndex < todayIndex) return WORKOUT_PLAN_COPY.missed

    return null
  }

  // Optimistic: the workout screen already shows it as active, so leave now and only report failures.
  const activate = () => {
    activatePlan
      .mutateAsync(id)
      .then(() => toast.success(WORKOUT_PLAN_COPY.activated))
      .catch((error: Error) => toast.error(error.message))
    router.dismissTo("/workout")
  }

  return {
    hasPlan,
    isPending: hasPlan && (plan.isPending || planDays.isPending),
    errorMessage: (plan.error ?? planDays.error)?.message ?? null,
    refresh: () => refetchEnabledQueries([plan, planDays]),
    onBack: router.back,
    onCreate: () => router.navigate("/workout/generate"),
    onEdit: () =>
      router.navigate({ pathname: "/workout/editor", params: { planId: id } }),
    name: workoutPlan?.name || WORKOUT_PLAN_COPY.defaultName,
    meta: workoutPlan
      ? WORKOUT_PLAN_COPY.describeMeta(
          workoutDays.length,
          GOAL_LABELS[workoutPlan.goal],
          isActive
            ? null
            : formatInTimezone(workoutPlan.createdAt, CREATED_AT_FORMAT),
        )
      : "",
    hasWorkoutDays: workoutDays.length > 0,
    week: {
      title: isActive
        ? WORKOUT_PLAN_COPY.thisWeek
        : WORKOUT_PLAN_COPY.previewWeek,
      countLabel: isActive
        ? WORKOUT_PLAN_COPY.describeDone(doneCount, workoutDays.length)
        : WORKOUT_PLAN_COPY.describeWorkouts(workoutDays.length),
      isCountHighlighted: isActive,
    },
    days: weekSplit.days.map((day, dayIndex) => {
      const workoutDay = day.workoutDay
      const statusLabel = describeStatus(dayIndex, workoutDay !== null)
      const name = workoutDay?.name ?? WORKOUT_PLAN_COPY.rest
      const dayLabel = WEEK_DAY_SHORT_LABELS[day.weekDay]

      return {
        key: day.weekDay,
        dayLabel,
        letter: day.letter,
        name,
        statusLabel,
        isDone:
          statusLabel === WORKOUT_PLAN_COPY.doneToday ||
          statusLabel === WORKOUT_PLAN_COPY.done,
        isToday: isActive && dayIndex === todayIndex,
        isFirst: dayIndex === 0,
        accessibilityLabel: WORKOUT_PLAN_COPY.describeDayLabel(
          dayLabel,
          day.letter,
          name,
          statusLabel,
        ),
        onPress: workoutDay
          ? () =>
              router.navigate({
                pathname: "/workout/day/[id]",
                params: { id: workoutDay.id, planId: id },
              })
          : undefined,
      }
    }),
    muscles: {
      summary: WORKOUT_PLAN_COPY.describeMusclesSummary(
        inRangeCount,
        weeklyMuscles.length,
        belowCount,
      ),
      rangeLabel: WORKOUT_PLAN_COPY.describeRangeLabel(
        WEEKLY_SETS_RANGE.min,
        WEEKLY_SETS_RANGE.max,
      ),
      rows: weeklyMuscles.map(item => ({
        key: item.muscle,
        label: MUSCLE_LABELS[item.muscle],
        sets: item.sets,
        isExpanded: expandedMuscle === item.muscle,
        detail:
          item.sources.length > 0
            ? WORKOUT_PLAN_COPY.describeSources(
                item.sources
                  .map(source =>
                    WORKOUT_PLAN_COPY.describeSource(
                      source.letter,
                      source.sets,
                    ),
                  )
                  .join(" · "),
              )
            : WORKOUT_PLAN_COPY.noSources,
      })),
      onRowPress: (row: { key: string }) => {
        const muscle = weeklyMuscles.find(
          item => item.muscle === row.key,
        )?.muscle

        if (!muscle) return

        setExpandedMuscle(current => (current === muscle ? null : muscle))
      },
    },
    footer: isActive
      ? null
      : {
          isLoading: activatePlan.isPending,
          onUse: activate,
        },
  }
}

export type WorkoutPlanState = ReturnType<typeof useWorkoutPlan>

export default useWorkoutPlan

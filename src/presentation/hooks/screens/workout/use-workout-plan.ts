import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import type { EmphasizedMuscle } from "@/application/adapters/workout"
import {
  buildWeekSplit,
  getWeeklySetsByMuscle,
  WEEKLY_SETS_RANGE,
} from "@/application/adapters/workout"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { getTodayWeekDay } from "@/application/helpers/workouts/get-today-week-day"
import { useActivateWorkoutPlan } from "@/application/hooks/data/workout/use-activate-workout-plan"
import { useGetWorkoutPlan } from "@/application/hooks/data/workout/use-get-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { refetchEnabledQueries } from "@/application/lib/query/refetch-enabled-queries"
import { GOAL_LABELS, MUSCLE_LABELS } from "@/presentation/constants/labels"
import { WORKOUT_PLAN_COPY } from "@/presentation/copies/screens/workout-plan"
import { useWorkoutStreak } from "@/presentation/hooks/use-workout-streak"
import { WEEK_DAY_SHORT_LABELS } from "@/shared/constants/week-day-labels"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import { isUuid } from "@/shared/helpers/is-uuid"
import { toast } from "@/shared/lib/toast"

const CREATED_AT_FORMAT = "MMMM 'de' yyyy"

export function useWorkoutPlan() {
  const { id = "" } = useLocalSearchParams<{ id: string }>()
  const plan = useGetWorkoutPlan(id)
  const planDays = useGetWorkoutPlanDays(id)
  const activatePlan = useActivateWorkoutPlan()
  const streak = useWorkoutStreak()
  const [expandedMuscle, setExpandedMuscle] = useState<EmphasizedMuscle | null>(
    null,
  )

  const hasPlan = isUuid(id)
  const workoutPlan = plan.data
  const isActive = workoutPlan?.isActive ?? false
  const weekSplit = buildWeekSplit(planDays.data ?? [])
  const workoutDays = weekSplit.days.filter(day => {
    return day.workoutDay !== null
  })
  const todayIndex = WEEK_DAYS.indexOf(getTodayWeekDay())
  const doneCount = workoutDays.filter(day => {
    return streak.week[WEEK_DAYS.indexOf(day.weekDay)]
  }).length
  const weeklyMuscles = getWeeklySetsByMuscle(weekSplit)
  const inRangeCount = weeklyMuscles.filter(item => {
    return (
      item.sets >= WEEKLY_SETS_RANGE.min && item.sets <= WEEKLY_SETS_RANGE.max
    )
  }).length
  const belowCount = weeklyMuscles.filter(item => {
    return item.sets < WEEKLY_SETS_RANGE.min
  }).length

  function describeStatus(dayIndex: number, isWorkoutDay: boolean) {
    if (!isActive || !isWorkoutDay) {
      return null
    }

    const isDone = streak.week[dayIndex] ?? false

    if (isDone) {
      return dayIndex === todayIndex
        ? WORKOUT_PLAN_COPY.doneToday
        : WORKOUT_PLAN_COPY.done
    }
    if (dayIndex < todayIndex) {
      return WORKOUT_PLAN_COPY.missed
    }

    return null
  }

  // Optimistic: the workout screen already shows it as active, so leave now and only report failures.
  function activate() {
    activatePlan
      .mutateAsync(id)
      .then(() => {
        return toast.success(WORKOUT_PLAN_COPY.activated)
      })
      .catch((error: Error) => {
        return toast.error(error.message)
      })
    router.dismissTo("/workout-plan")
  }

  return {
    hasPlan,
    isPending: hasPlan && (plan.isPending || planDays.isPending),
    errorMessage: (plan.error ?? planDays.error)?.message ?? null,
    refresh: () => {
      return refetchEnabledQueries([plan, planDays])
    },
    onBack: router.back,
    onCreate: () => {
      router.navigate("/workout/generate")
    },
    onEdit: () => {
      router.navigate({
        pathname: "/workout/editor",
        params: { planId: id },
      })
    },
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
          ? () => {
              router.navigate({
                pathname: "/workout/day/[id]",
                params: { id: workoutDay.id, planId: id },
              })
            }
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
      rows: weeklyMuscles.map(item => {
        return {
          key: item.muscle,
          label: MUSCLE_LABELS[item.muscle],
          sets: item.sets,
          isExpanded: expandedMuscle === item.muscle,
          detail:
            item.sources.length > 0
              ? WORKOUT_PLAN_COPY.describeSources(
                  item.sources
                    .map(source => {
                      return WORKOUT_PLAN_COPY.describeSource(
                        source.letter,
                        source.sets,
                      )
                    })
                    .join(" · "),
                )
              : WORKOUT_PLAN_COPY.noSources,
        }
      }),
      onRowPress: (row: { key: string }) => {
        const muscle = weeklyMuscles.find(item => {
          return item.muscle === row.key
        })?.muscle

        if (!muscle) {
          return
        }

        setExpandedMuscle(current => {
          return current === muscle ? null : muscle
        })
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

export type UseWorkoutPlanReturn = ReturnType<typeof useWorkoutPlan>

import type { UseQueryResult } from "@tanstack/react-query"
import { router } from "expo-router"
import { buildWeekSplit } from "@/application/adapters/workout"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { useGetDaysByWorkoutPlan } from "@/application/hooks/data/workout/use-get-days-by-workout-plan"
import { useGetWorkoutPlans } from "@/application/hooks/data/workout/use-get-workout-plans"
import { GOAL_LABELS } from "@/presentation/constants/labels"
import { WORKOUT_PLANS_COPY } from "@/presentation/copies/screens/workout-plans"
import type { PlanFolderSheet } from "@/shared/components/plan-folder"
import type { WorkoutDay, WorkoutPlan } from "@/shared/contracts/workout"

const SHORT_DATE_FORMAT = "d MMM"

function toSheets(workoutDays: WorkoutDay[]): PlanFolderSheet[] {
  return buildWeekSplit(workoutDays).days.flatMap(day => {
    return day.letter && day.workoutDay
      ? [{ id: day.workoutDay.id, kind: "letter" as const, value: day.letter }]
      : []
  })
}

function toSheetsByPlan(results: UseQueryResult<WorkoutDay[]>[]) {
  return results.map(result => {
    return toSheets(result.data ?? [])
  })
}

function sortByNewest(plans: WorkoutPlan[]) {
  return [...plans].sort((first, second) => {
    return second.createdAt.getTime() - first.createdAt.getTime()
  })
}

function openPlan(workoutPlanId: string) {
  router.navigate({
    pathname: "/workout/plans/[id]",
    params: { id: workoutPlanId },
  })
}

export function useWorkoutPlans() {
  const plans = useGetWorkoutPlans()
  const allPlans = plans.data ?? []
  const sheetsByPlan = useGetDaysByWorkoutPlan(allPlans, toSheetsByPlan)
  const sheetsByPlanId = new Map(
    allPlans.map((plan, planIndex) => {
      return [plan.id, sheetsByPlan[planIndex] ?? []]
    }),
  )

  function toFolder(plan: WorkoutPlan) {
    const sheets = sheetsByPlanId.get(plan.id) ?? []

    return {
      id: plan.id,
      name: plan.name || WORKOUT_PLANS_COPY.defaultPlanName,
      sheets,
      workoutDaysCount: sheets.length,
      onPress: () => {
        openPlan(plan.id)
      },
    }
  }

  const activePlan = allPlans.find(plan => {
    return plan.isActive
  })
  const currentFolder = activePlan ? toFolder(activePlan) : null

  return {
    isPending: plans.isPending,
    error: plans.error,
    isEmpty: !plans.isPending && allPlans.length === 0,
    onBack: router.back,
    onNewPlan: () => {
      router.navigate("/workout/generate")
    },
    current:
      activePlan && currentFolder
        ? {
            id: currentFolder.id,
            name: currentFolder.name,
            sheets: currentFolder.sheets,
            meta: WORKOUT_PLANS_COPY.describeCurrentMeta(
              currentFolder.workoutDaysCount,
              GOAL_LABELS[activePlan.goal],
              formatInTimezone(activePlan.createdAt, SHORT_DATE_FORMAT),
            ),
            activeLabel: WORKOUT_PLANS_COPY.activeLabel,
            onPress: currentFolder.onPress,
          }
        : null,
    previous: sortByNewest(
      allPlans.filter(plan => {
        return !plan.isActive
      }),
    ).map(plan => {
      const folder = toFolder(plan)

      return {
        id: folder.id,
        name: folder.name,
        sheets: folder.sheets,
        meta: WORKOUT_PLANS_COPY.describePreviousMeta(
          folder.workoutDaysCount,
          formatInTimezone(plan.createdAt, SHORT_DATE_FORMAT),
        ),
        onPress: folder.onPress,
      }
    }),
    refresh: () => {
      return plans.refetch()
    },
  }
}

export type UseWorkoutPlansReturn = ReturnType<typeof useWorkoutPlans>

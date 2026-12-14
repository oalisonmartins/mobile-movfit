import { type UseQueryResult, useQueries } from "@tanstack/react-query"
import { router } from "expo-router"
import { GOAL_LABELS } from "@/constants/labels"
import type { WorkoutDay, WorkoutPlan } from "@/domain/types/workout"
import { GetWorkoutPlanDaysService } from "@/infrastructure/http/services/workout/get-workout-plan-days-service"
import { keys } from "@/infrastructure/lib/query/keys"
import type { PlanFolderSheet } from "@/presentation/components/shared/plan-folder"
import { WORKOUT_PLANS_COPY } from "@/presentation/copies/screens/workout-plans"
import { useWorkoutPlans as useWorkoutPlansQuery } from "@/presentation/hooks/data/workout/use-workout-plans"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"

const SHORT_DATE_FORMAT = "d MMM"

const toSheets = (workoutDays: WorkoutDay[]): PlanFolderSheet[] =>
  buildWeekSplit(workoutDays).days.flatMap(day =>
    day.letter && day.workoutDay
      ? [{ id: day.workoutDay.id, kind: "letter" as const, value: day.letter }]
      : [],
  )

const toSheetsByPlan = (results: UseQueryResult<WorkoutDay[]>[]) =>
  results.map(result => toSheets(result.data ?? []))

const sortByNewest = (plans: WorkoutPlan[]) =>
  [...plans].sort(
    (first, second) => second.createdAt.getTime() - first.createdAt.getTime(),
  )

const openPlan = (workoutPlanId: string) =>
  router.navigate({
    pathname: "/workout/plans/[id]",
    params: { id: workoutPlanId },
  })

const useWorkoutPlans = () => {
  const plans = useWorkoutPlansQuery()
  const allPlans = plans.data ?? []
  const sheetsByPlan = useQueries({
    queries: allPlans.map(plan => ({
      queryKey: keys.workouts.planDays(plan.id),
      queryFn: () => new GetWorkoutPlanDaysService().execute(plan.id),
    })),
    combine: toSheetsByPlan,
  })
  const sheetsByPlanId = new Map(
    allPlans.map((plan, planIndex) => [plan.id, sheetsByPlan[planIndex] ?? []]),
  )

  const toFolder = (plan: WorkoutPlan) => {
    const sheets = sheetsByPlanId.get(plan.id) ?? []

    return {
      id: plan.id,
      name: plan.name || WORKOUT_PLANS_COPY.defaultPlanName,
      sheets,
      workoutDaysCount: sheets.length,
      onPress: () => openPlan(plan.id),
    }
  }

  const activePlan = allPlans.find(plan => plan.isActive)
  const currentFolder = activePlan ? toFolder(activePlan) : null

  return {
    isPending: plans.isPending,
    error: plans.error,
    isEmpty: !plans.isPending && allPlans.length === 0,
    onBack: router.back,
    onNewPlan: () => router.navigate("/workout/generate"),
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
    previous: sortByNewest(allPlans.filter(plan => !plan.isActive)).map(
      plan => {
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
      },
    ),
    refresh: () => plans.refetch(),
  }
}

export type WorkoutPlansState = ReturnType<typeof useWorkoutPlans>

export default useWorkoutPlans

import { router } from "expo-router"
import { useState } from "react"
import { DASHBOARD_QUICK_HYDRATION_AMOUNTS } from "@/constants/hydration"
import { toast } from "@/infrastructure/lib/toast"
import { QUICK_ACTIONS_COPY } from "@/presentation/copies/screens/quick-actions"
import { useCreateHydrationEntry } from "@/presentation/hooks/data/hydration/use-create-hydration-entry"
import { useHydrationProgress } from "@/presentation/hooks/data/hydration/use-hydration-progress"
import { useActiveWorkoutPlan } from "@/presentation/hooks/data/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/presentation/hooks/data/workout/use-workout-plan-days"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatVolume } from "@/utils/units/format-volume"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { findNextWorkoutDay } from "@/utils/workouts/find-next-workout-day"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"
import { getYesterdayWeekDay } from "@/utils/workouts/get-yesterday-week-day"

const useQuickActions = () => {
  const [isOpen, setIsOpen] = useState(false)

  const { unitSystem } = useUnitSystem()
  const today = toApiDate(nowInTimezone())
  const hydrationProgress = useHydrationProgress(today)
  const { mutate: createHydrationEntry } = useCreateHydrationEntry()
  const activeWorkoutPlan = useActiveWorkoutPlan()
  const workoutPlanDays = useWorkoutPlanDays(activeWorkoutPlan.data?.id ?? "")

  const nextWorkoutDay = findNextWorkoutDay(
    workoutPlanDays.data,
    getYesterdayWeekDay(),
  )
  const nextWorkoutLetter =
    workoutPlanDays.data && nextWorkoutDay
      ? (findWeekSplitDay(
          buildWeekSplit(workoutPlanDays.data),
          nextWorkoutDay.id,
        )?.letter ?? null)
      : null

  const hydrationSummary = hydrationProgress.data
    ? QUICK_ACTIONS_COPY.hydration.summary(
        formatVolume(hydrationProgress.data.totalConsumed.amount, unitSystem),
        formatVolume(hydrationProgress.data.targetConsumption, unitSystem),
      )
    : ""

  const hydrationAmountOptions = DASHBOARD_QUICK_HYDRATION_AMOUNTS[
    unitSystem
  ].map(amount => ({ amount, label: `+${formatVolume(amount, unitSystem)}` }))

  const close = () => setIsOpen(false)

  const navigateAfterClosing = (navigate: () => void) => {
    close()
    navigate()
  }

  const openFood = () =>
    navigateAfterClosing(() => router.navigate("/diet/add-food"))

  const openWeight = () =>
    navigateAfterClosing(() => router.navigate("/progress"))

  const openCustomHydration = () =>
    navigateAfterClosing(() => router.push("/hydration"))

  const openNextWorkout = () =>
    navigateAfterClosing(() => {
      if (!nextWorkoutDay) {
        router.navigate("/workout")
        return
      }

      router.push({
        pathname: "/workout/day/[id]",
        params: {
          id: nextWorkoutDay.id,
          planId: activeWorkoutPlan.data?.id ?? "",
        },
      })
    })

  const addHydration = (amount: number) => {
    createHydrationEntry(
      { amount },
      {
        onSuccess: () =>
          toast.success(
            QUICK_ACTIONS_COPY.hydration.added(
              formatVolume(amount, unitSystem),
            ),
          ),
        onError: error => toast.error(error.message),
      },
    )
  }

  return {
    isOpen,
    open: () => setIsOpen(true),
    close,
    nextWorkoutLetter,
    hydrationSummary,
    hydrationAmountOptions,
    onFoodPress: openFood,
    onWorkoutPress: openNextWorkout,
    onWeightPress: openWeight,
    onAddHydration: addHydration,
    onCustomHydrationPress: openCustomHydration,
  }
}

export default useQuickActions

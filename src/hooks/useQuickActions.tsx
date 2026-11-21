import { router } from "expo-router"
import { useState } from "react"
import { toast } from "sonner-native"
import { DASHBOARD_QUICK_WATER_AMOUNTS } from "@/constants/hydration"
import { QUICK_ACTIONS_COPY } from "@/copies/screens/quick-actions"
import { WEEK_DAYS } from "@/enums/workout"
import { useCreateHydrationEntry } from "@/hooks/mutations/hydration/use-create-hydration-entry"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatVolume } from "@/utils/units/format-volume"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { findNextWorkoutDay } from "@/utils/workouts/find-next-workout-day"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"

const getYesterdayWeekDay = () => {
  const todayPosition = WEEK_DAYS.indexOf(getTodayWeekDay())

  return WEEK_DAYS[(todayPosition - 1 + WEEK_DAYS.length) % WEEK_DAYS.length]
}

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

  const waterSummary = hydrationProgress.data
    ? QUICK_ACTIONS_COPY.water.summary(
        formatVolume(hydrationProgress.data.totalConsumed.amount, unitSystem),
        formatVolume(hydrationProgress.data.targetConsumption, unitSystem),
      )
    : ""

  const waterAmountOptions = DASHBOARD_QUICK_WATER_AMOUNTS[unitSystem].map(
    amount => ({ amount, label: `+${formatVolume(amount, unitSystem)}` }),
  )

  const close = () => setIsOpen(false)

  const navigateAfterClosing = (navigate: () => void) => {
    close()
    navigate()
  }

  const openFood = () => navigateAfterClosing(() => router.navigate("/diet"))

  const openWeight = () =>
    navigateAfterClosing(() => router.navigate("/progress"))

  const openCustomWater = () =>
    navigateAfterClosing(() => router.push("/hydration"))

  const openNextWorkout = () =>
    navigateAfterClosing(() => {
      if (!nextWorkoutDay) {
        router.navigate("/workout")
        return
      }

      router.push({
        pathname: "/workout/day/[id]",
        params: { id: nextWorkoutDay.id },
      })
    })

  const addWater = (amount: number) => {
    createHydrationEntry(
      { amount },
      {
        onSuccess: () =>
          toast.success(
            QUICK_ACTIONS_COPY.water.added(formatVolume(amount, unitSystem)),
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
    waterSummary,
    waterAmountOptions,
    onFoodPress: openFood,
    onWorkoutPress: openNextWorkout,
    onWeightPress: openWeight,
    onAddWater: addWater,
    onCustomWaterPress: openCustomWater,
  }
}

export default useQuickActions

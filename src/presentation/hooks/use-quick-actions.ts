import { router } from "expo-router"
import { useState } from "react"
import {
  buildWeekSplit,
  findWeekSplitDay,
} from "@/application/adapters/workout"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatVolume } from "@/application/helpers/units/format-volume"
import { findNextWorkoutDay } from "@/application/helpers/workouts/find-next-workout-day"
import { getYesterdayWeekDay } from "@/application/helpers/workouts/get-yesterday-week-day"
import { useCreateHydrationEntry } from "@/application/hooks/data/hydration/use-create-hydration-entry"
import { useGetHydrationProgress } from "@/application/hooks/data/hydration/use-get-hydration-progress"
import { useGetActiveWorkoutPlan } from "@/application/hooks/data/workout/use-get-active-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { DASHBOARD_QUICK_HYDRATION_AMOUNTS } from "@/presentation/constants/hydration"
import { QUICK_ACTIONS_COPY } from "@/presentation/copies/screens/quick-actions"
import { toast } from "@/shared/lib/toast"

export function useQuickActions() {
  const [isOpen, setIsOpen] = useState(false)

  const { unitSystem } = useUnitSystem()
  const today = toApiDate(nowInTimezone())
  const hydrationProgress = useGetHydrationProgress(today)
  const { mutate: createHydrationEntry } = useCreateHydrationEntry()
  const activeWorkoutPlan = useGetActiveWorkoutPlan()
  const workoutPlanDays = useGetWorkoutPlanDays(
    activeWorkoutPlan.data?.id ?? "",
  )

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
  ].map(amount => {
    return { amount, label: `+${formatVolume(amount, unitSystem)}` }
  })

  function close() {
    setIsOpen(false)
  }

  function navigateAfterClosing(navigate: () => void) {
    close()
    navigate()
  }

  function openFood() {
    navigateAfterClosing(() => {
      router.navigate("/diets/add-food")
    })
  }

  function openWeight() {
    navigateAfterClosing(() => {
      router.navigate("/progress")
    })
  }

  function openCustomHydration() {
    navigateAfterClosing(() => {
      router.push("/hydration")
    })
  }

  function openNextWorkout() {
    navigateAfterClosing(() => {
      if (!nextWorkoutDay) {
        router.navigate("/workout-plan")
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
  }

  function addHydration(amount: number) {
    createHydrationEntry(
      { amount },
      {
        onSuccess: () => {
          return toast.success(
            QUICK_ACTIONS_COPY.hydration.added(
              formatVolume(amount, unitSystem),
            ),
          )
        },
        onError: error => {
          return toast.error(error.message)
        },
      },
    )
  }

  return {
    isOpen,
    open: () => {
      setIsOpen(true)
    },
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

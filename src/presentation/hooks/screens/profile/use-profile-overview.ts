import { subDays } from "date-fns"
import { router } from "expo-router"
import { pickProgress } from "@/application/adapters/nutrition"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { useGetNutritionLoggedDays } from "@/application/hooks/data/nutrition/use-get-nutrition-logged-days"
import { useGetNutritionProgress } from "@/application/hooks/data/nutrition/use-get-nutrition-progress"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useGetSubscription } from "@/application/hooks/data/subscription/use-get-subscription"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { GOAL_LABELS } from "@/presentation/constants/labels"
import { DIET_DAYS_LOOKBACK } from "@/presentation/constants/profile-overview"
import { PROFILE_COPY } from "@/presentation/copies/screens/profile"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { useWorkoutStreak } from "@/presentation/hooks/use-workout-streak"
import { getInitials } from "@/shared/helpers/user/get-initials"

export type UseProfileOverviewReturn = ReturnType<typeof useProfileOverview>

export function useProfileOverview() {
  const today = nowInTimezone()
  const todayDate = toApiDate(today)
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const subscription = useGetSubscription()
  const streak = useWorkoutStreak()
  const history = useWorkoutHistory()
  const nutritionProgress = useGetNutritionProgress(todayDate)
  const loggedDays = useGetNutritionLoggedDays(
    toApiDate(subDays(today, DIET_DAYS_LOOKBACK - 1)),
    todayDate,
  )

  const currentPlan = subscription.data?.plans.find(plan => {
    return plan.id === subscription.data?.currentPlanId
  })
  const calories = pickProgress(nutritionProgress.data, "calories")?.target
  const workoutsCount = history.length
  const dietDaysCount = loggedDays.data?.length ?? 0
  function describeSummary() {
    if (!profile.data || !currentPlan) {
      return null
    }

    return PROFILE_COPY.describeSummary(
      GOAL_LABELS[profile.data.goal],
      currentPlan.name,
    )
  }

  return {
    onBack: router.back,
    hero: {
      initials: getInitials(me.name ?? "") || "·",
      name: me.name ?? "",
      summary: describeSummary(),
    },
    stats: [
      {
        key: "streak",
        value: formatNumber(streak.currentStreakInDays),
        label: PROFILE_COPY.stats.streak(streak.currentStreakInDays),
      },
      {
        key: "workouts",
        value: formatNumber(workoutsCount),
        label: PROFILE_COPY.stats.workouts(workoutsCount),
      },
      {
        key: "diet",
        value: formatNumber(dietDaysCount),
        label: PROFILE_COPY.stats.dietDays(dietDaysCount),
      },
    ],
    onOpenSubscription: () => {
      router.push("/profile/subscription")
    },
    rows: {
      calories:
        calories === undefined
          ? undefined
          : PROFILE_COPY.describeCalories(formatNumber(calories)),
      planName: currentPlan?.name,
      onOpenPreferences: () => {
        router.push("/profile/preferences")
      },
      onOpenSettings: () => {
        router.push("/profile/settings")
      },
      onOpenChangePassword: () => {
        router.push("/profile/change-password")
      },
    },
  }
}

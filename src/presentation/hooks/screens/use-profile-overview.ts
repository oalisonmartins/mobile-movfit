import { subDays } from "date-fns"
import { router } from "expo-router"
import { GOAL_LABELS } from "@/constants/labels"
import { PROFILE_COPY } from "@/presentation/copies/screens/profile"
import { useNutritionLoggedDays } from "@/presentation/hooks/data/nutrition/use-nutrition-logged-days"
import { useNutritionProgress } from "@/presentation/hooks/data/nutrition/use-nutrition-progress"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useSubscription } from "@/presentation/hooks/data/subscription/use-subscription"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { useWorkoutStreak } from "@/presentation/hooks/use-workout-streak"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatNumber } from "@/utils/numbers/format-number"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { getInitials } from "@/utils/user/get-initials"

const DIET_DAYS_LOOKBACK = 365

const useProfileOverview = () => {
  const today = nowInTimezone()
  const todayDate = toApiDate(today)
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const subscription = useSubscription()
  const streak = useWorkoutStreak()
  const history = useWorkoutHistory()
  const nutritionProgress = useNutritionProgress(todayDate)
  const loggedDays = useNutritionLoggedDays(
    toApiDate(subDays(today, DIET_DAYS_LOOKBACK - 1)),
    todayDate,
  )

  const currentPlan = subscription.data?.plans.find(
    plan => plan.id === subscription.data?.currentPlanId,
  )
  const isFreePlan = subscription.data?.currentPlanId === "free"
  const calories = pickProgress(nutritionProgress.data, "calories")?.target
  const workoutsCount = history.length
  const dietDaysCount = loggedDays.data?.length ?? 0
  const describeSummary = () => {
    if (!profile.data || !currentPlan) return null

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
    showProCard: isFreePlan,
    onOpenSubscription: () => router.push("/profile/subscription"),
    rows: {
      calories:
        calories === undefined
          ? undefined
          : PROFILE_COPY.describeCalories(formatNumber(calories)),
      planName: currentPlan?.name,
      onOpenPreferences: () => router.push("/profile/preferences"),
      onOpenSettings: () => router.push("/profile/settings"),
      onOpenChangePassword: () => router.push("/profile/change-password"),
    },
  }
}

export type ProfileOverviewState = ReturnType<typeof useProfileOverview>

export default useProfileOverview

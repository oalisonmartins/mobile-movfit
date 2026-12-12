import { router, useLocalSearchParams } from "expo-router"
import { useWorkoutPlanDays } from "@/presentation/hooks/data/workout/use-workout-plan-days"
import { useWorkoutSessionDetail } from "@/presentation/hooks/use-workout-session-detail"
import { useWorkoutStreak } from "@/presentation/hooks/use-workout-streak"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"

const useWorkoutSessionSummary = () => {
  const { id: sessionId, isNew } = useLocalSearchParams<{
    id: string
    isNew?: string
  }>()
  const session = useWorkoutSessionDetail(sessionId)
  const planDays = useWorkoutPlanDays(session?.workoutPlanId ?? "")
  const streak = useWorkoutStreak()
  const workoutDays = planDays.data ?? []

  return {
    session,
    isNewSession: isNew === "true",
    workoutDays,
    letter:
      findWeekSplitDay(buildWeekSplit(workoutDays), session?.workoutDayId)
        ?.letter ?? null,
    streakDays: streak.currentStreakInDays,
    onBack: router.back,
    onShare: () => {
      if (!session) return

      router.navigate({
        pathname: "/workout/session/[id]/share",
        params: { id: session.id },
      })
    },
  }
}

export type WorkoutSessionSummaryState = ReturnType<
  typeof useWorkoutSessionSummary
>

export default useWorkoutSessionSummary

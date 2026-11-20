import { router } from "expo-router"
import { StatCard } from "@/components/common/StatCard"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useWorkoutStreak } from "@/hooks/use-workout-streak"
import { formatNumber } from "@/utils/numbers/format-number"

export const WorkoutStatCard = () => {
  const { week } = useWorkoutStreak()
  const { data: workoutPlan } = useActiveWorkoutPlan()
  const { data: workoutDays } = useWorkoutPlanDays(workoutPlan?.id ?? "")

  const completedWorkoutsThisWeek = week.filter(Boolean).length
  const plannedWorkoutsPerWeek =
    workoutDays?.filter(workoutDay => !workoutDay.isRest).length ?? 0

  const goToWorkoutScreen = () => {
    router.navigate("/workout")
  }

  return (
    <StatCard.Root onPress={goToWorkoutScreen}>
      <StatCard.Header label="Treinos" />

      <StatCard.Value
        value={formatNumber(completedWorkoutsThisWeek)}
        unit={
          plannedWorkoutsPerWeek ? `/ ${plannedWorkoutsPerWeek}` : undefined
        }
      />

      <StatCard.Footer>
        <StatCard.Description>Nesta semana</StatCard.Description>
      </StatCard.Footer>
    </StatCard.Root>
  )
}

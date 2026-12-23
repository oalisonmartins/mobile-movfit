import { useWorkoutPlanDay } from "@/presentation/hooks/screens/workout"
import { WorkoutPlanDayScreen } from "@/presentation/screens/workout/workout-plan-day"

export default function WorkoutPlanDayContainer() {
  const workoutPlanDay = useWorkoutPlanDay()
  return <WorkoutPlanDayScreen {...workoutPlanDay} />
}

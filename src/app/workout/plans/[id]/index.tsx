import { useWorkoutPlan } from "@/presentation/hooks/screens/workout"
import { WorkoutPlanScreen } from "@/presentation/screens/workout/workout-plan"

export default function WorkoutPlanContainer() {
  const workoutPlan = useWorkoutPlan()
  return <WorkoutPlanScreen {...workoutPlan} />
}

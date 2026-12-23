import { useWorkoutPlans } from "@/presentation/hooks/screens/workout"
import { WorkoutPlansScreen } from "@/presentation/screens/workout/workout-plans"

export default function WorkoutPlansContainer() {
  const workoutPlans = useWorkoutPlans()
  return <WorkoutPlansScreen {...workoutPlans} />
}

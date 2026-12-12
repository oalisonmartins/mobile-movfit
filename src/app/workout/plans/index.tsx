import useWorkoutPlans from "@/presentation/hooks/screens/use-workout-plans"
import { WorkoutPlansScreen } from "@/presentation/screens/workout-plans"

const WorkoutPlansContainer = () => {
  const workoutPlans = useWorkoutPlans()

  return <WorkoutPlansScreen {...workoutPlans} />
}

export default WorkoutPlansContainer

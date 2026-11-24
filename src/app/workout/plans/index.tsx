import useWorkoutPlans from "@/hooks/screens/use-workout-plans"
import { WorkoutPlansScreen } from "@/screens/workout-plans"

const WorkoutPlansContainer = () => {
  const workoutPlans = useWorkoutPlans()

  return <WorkoutPlansScreen {...workoutPlans} />
}

export default WorkoutPlansContainer

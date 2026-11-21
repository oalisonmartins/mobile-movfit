import useWorkoutPlans from "@/hooks/useWorkoutPlans"
import { WorkoutPlansScreen } from "@/screens/workout-plans"

const WorkoutPlansContainer = () => {
  const workoutPlans = useWorkoutPlans()

  return <WorkoutPlansScreen {...workoutPlans} />
}

export default WorkoutPlansContainer

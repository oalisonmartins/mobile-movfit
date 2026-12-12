import useWorkoutPlan from "@/presentation/hooks/screens/use-workout-plan"
import { WorkoutPlanScreen } from "@/presentation/screens/workout-plan"

const WorkoutPlanContainer = () => {
  const workoutPlan = useWorkoutPlan()

  return <WorkoutPlanScreen {...workoutPlan} />
}

export default WorkoutPlanContainer

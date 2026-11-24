import useWorkoutPlan from "@/hooks/screens/use-workout-plan"
import { WorkoutPlanScreen } from "@/screens/workout-plan"

const WorkoutPlanContainer = () => {
  const workoutPlan = useWorkoutPlan()

  return <WorkoutPlanScreen {...workoutPlan} />
}

export default WorkoutPlanContainer

import useWorkoutPlan from "@/hooks/useWorkoutPlan"
import { WorkoutPlanScreen } from "@/screens/workout-plan"

const WorkoutPlanContainer = () => {
  const workoutPlan = useWorkoutPlan()

  return <WorkoutPlanScreen {...workoutPlan} />
}

export default WorkoutPlanContainer

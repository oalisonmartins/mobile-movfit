import useWorkoutPlanDay from "@/hooks/screens/use-workout-plan-day"
import { WorkoutPlanDayScreen } from "@/screens/workout-plan-day"

const WorkoutPlanDayContainer = () => {
  const workoutPlanDay = useWorkoutPlanDay()

  return <WorkoutPlanDayScreen {...workoutPlanDay} />
}

export default WorkoutPlanDayContainer

import useWorkoutPlanDay from "@/hooks/useWorkoutPlanDay"
import { WorkoutPlanDayScreen } from "@/screens/workout-plan-day"

const WorkoutPlanDayContainer = () => {
  const workoutPlanDay = useWorkoutPlanDay()

  return <WorkoutPlanDayScreen {...workoutPlanDay} />
}

export default WorkoutPlanDayContainer

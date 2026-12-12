import useWorkoutPlanDay from "@/presentation/hooks/screens/use-workout-plan-day"
import { WorkoutPlanDayScreen } from "@/presentation/screens/workout-plan-day"

const WorkoutPlanDayContainer = () => {
  const workoutPlanDay = useWorkoutPlanDay()

  return <WorkoutPlanDayScreen {...workoutPlanDay} />
}

export default WorkoutPlanDayContainer

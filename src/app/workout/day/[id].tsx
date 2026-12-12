import useWorkoutDay from "@/presentation/hooks/screens/use-workout-day"
import { WorkoutDayScreen } from "@/presentation/screens/workout-day"

const WorkoutDayContainer = () => {
  const workoutDay = useWorkoutDay()

  return <WorkoutDayScreen {...workoutDay} />
}

export default WorkoutDayContainer

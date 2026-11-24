import useWorkoutDay from "@/hooks/screens/use-workout-day"
import { WorkoutDayScreen } from "@/screens/workout-day"

const WorkoutDayContainer = () => {
  const workoutDay = useWorkoutDay()

  return <WorkoutDayScreen {...workoutDay} />
}

export default WorkoutDayContainer

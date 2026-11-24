import useWorkoutHistory from "@/hooks/screens/use-workout-history"
import { WorkoutHistoryScreen } from "@/screens/workout-history"

const WorkoutHistoryContainer = () => {
  const workoutHistory = useWorkoutHistory()

  return <WorkoutHistoryScreen {...workoutHistory} />
}

export default WorkoutHistoryContainer

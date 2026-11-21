import useWorkoutHistory from "@/hooks/useWorkoutHistory"
import { WorkoutHistoryScreen } from "@/screens/workout-history"

const WorkoutHistoryContainer = () => {
  const workoutHistory = useWorkoutHistory()

  return <WorkoutHistoryScreen {...workoutHistory} />
}

export default WorkoutHistoryContainer

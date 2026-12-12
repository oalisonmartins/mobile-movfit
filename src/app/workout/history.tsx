import useWorkoutHistory from "@/presentation/hooks/screens/use-workout-history"
import { WorkoutHistoryScreen } from "@/presentation/screens/workout-history"

const WorkoutHistoryContainer = () => {
  const workoutHistory = useWorkoutHistory()

  return <WorkoutHistoryScreen {...workoutHistory} />
}

export default WorkoutHistoryContainer

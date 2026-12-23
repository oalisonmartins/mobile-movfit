import { useWorkoutHistory } from "@/presentation/hooks/screens/workout"
import { WorkoutHistoryScreen } from "@/presentation/screens/workout/workout-history"

export default function WorkoutHistoryContainer() {
  const workoutHistory = useWorkoutHistory()
  return <WorkoutHistoryScreen {...workoutHistory} />
}

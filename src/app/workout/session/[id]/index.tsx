import { useWorkoutSessionSummary } from "@/presentation/hooks/screens/workout"
import { WorkoutSessionSummaryScreen } from "@/presentation/screens/workout/workout-session-summary"

export default function WorkoutSessionSummaryContainer() {
  const workoutSessionSummary = useWorkoutSessionSummary()
  return <WorkoutSessionSummaryScreen {...workoutSessionSummary} />
}

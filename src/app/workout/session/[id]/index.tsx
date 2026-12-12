import useWorkoutSessionSummary from "@/presentation/hooks/screens/use-workout-session-summary"
import { WorkoutSessionSummaryScreen } from "@/presentation/screens/workout-session-summary"

const WorkoutSessionSummaryContainer = () => {
  const workoutSessionSummary = useWorkoutSessionSummary()

  return <WorkoutSessionSummaryScreen {...workoutSessionSummary} />
}

export default WorkoutSessionSummaryContainer

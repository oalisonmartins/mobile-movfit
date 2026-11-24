import useWorkoutSessionSummary from "@/hooks/screens/use-workout-session-summary"
import { WorkoutSessionSummaryScreen } from "@/screens/workout-session-summary"

const WorkoutSessionSummaryContainer = () => {
  const workoutSessionSummary = useWorkoutSessionSummary()

  return <WorkoutSessionSummaryScreen {...workoutSessionSummary} />
}

export default WorkoutSessionSummaryContainer

import useWorkoutSessionSummary from "@/hooks/useWorkoutSessionSummary"
import { WorkoutSessionSummaryScreen } from "@/screens/workout-session-summary"

const WorkoutSessionSummaryContainer = () => {
  const workoutSessionSummary = useWorkoutSessionSummary()

  return <WorkoutSessionSummaryScreen {...workoutSessionSummary} />
}

export default WorkoutSessionSummaryContainer

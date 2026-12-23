import { useWorkoutExecution } from "@/presentation/hooks/screens/workout"
import { WorkoutExecutionScreen } from "@/presentation/screens/workout/workout-execution"

export default function WorkoutExecutionContainer() {
  const workoutExecution = useWorkoutExecution()
  return <WorkoutExecutionScreen {...workoutExecution} />
}

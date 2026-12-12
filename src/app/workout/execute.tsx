import useWorkoutExecution from "@/presentation/hooks/screens/use-workout-execution"
import { WorkoutExecutionScreen } from "@/presentation/screens/workout-execution"

const WorkoutExecutionContainer = () => {
  const workoutExecution = useWorkoutExecution()

  return <WorkoutExecutionScreen {...workoutExecution} />
}

export default WorkoutExecutionContainer

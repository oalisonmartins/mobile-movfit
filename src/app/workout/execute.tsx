import useWorkoutExecution from "@/hooks/screens/use-workout-execution"
import { WorkoutExecutionScreen } from "@/screens/workout-execution"

const WorkoutExecutionContainer = () => {
  const workoutExecution = useWorkoutExecution()

  return <WorkoutExecutionScreen {...workoutExecution} />
}

export default WorkoutExecutionContainer

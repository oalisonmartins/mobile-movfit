import useWorkoutExecution from "@/hooks/useWorkoutExecution"
import { WorkoutExecutionScreen } from "@/screens/workout-execution"

const WorkoutExecutionContainer = () => {
  const workoutExecution = useWorkoutExecution()

  return <WorkoutExecutionScreen {...workoutExecution} />
}

export default WorkoutExecutionContainer

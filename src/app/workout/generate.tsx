import useWorkoutGeneration from "@/presentation/hooks/screens/use-workout-generation"
import { WorkoutGenerationScreen } from "@/presentation/screens/workout-generation"

const WorkoutGenerationContainer = () => {
  const workoutGeneration = useWorkoutGeneration()

  return <WorkoutGenerationScreen {...workoutGeneration} />
}

export default WorkoutGenerationContainer

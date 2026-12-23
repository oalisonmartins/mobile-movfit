import { useWorkoutGeneration } from "@/presentation/hooks/screens/workout"
import { WorkoutGenerationScreen } from "@/presentation/screens/workout/workout-generation"

export default function WorkoutGenerationContainer() {
  const workoutGeneration = useWorkoutGeneration()
  return <WorkoutGenerationScreen {...workoutGeneration} />
}

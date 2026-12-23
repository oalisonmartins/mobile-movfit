import { useWorkoutShare } from "@/presentation/hooks/screens/workout"
import { WorkoutShareScreen } from "@/presentation/screens/workout/workout-share"

export default function WorkoutShareContainer() {
  const workoutShare = useWorkoutShare()
  return <WorkoutShareScreen {...workoutShare} />
}

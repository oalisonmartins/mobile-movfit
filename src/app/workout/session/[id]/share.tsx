import useWorkoutShare from "@/presentation/hooks/screens/use-workout-share"
import { WorkoutShareScreen } from "@/presentation/screens/workout-share"

const WorkoutShareContainer = () => {
  const workoutShare = useWorkoutShare()

  return <WorkoutShareScreen {...workoutShare} />
}

export default WorkoutShareContainer

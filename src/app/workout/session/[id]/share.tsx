import useWorkoutShare from "@/hooks/screens/use-workout-share"
import { WorkoutShareScreen } from "@/screens/workout-share"

const WorkoutShareContainer = () => {
  const workoutShare = useWorkoutShare()

  return <WorkoutShareScreen {...workoutShare} />
}

export default WorkoutShareContainer

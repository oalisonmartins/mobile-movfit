import useWorkoutShare from "@/hooks/useWorkoutShare"
import { WorkoutShareScreen } from "@/screens/workout-share"

const WorkoutShareContainer = () => {
  const workoutShare = useWorkoutShare()

  return <WorkoutShareScreen {...workoutShare} />
}

export default WorkoutShareContainer

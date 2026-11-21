import useWorkout from "@/hooks/useWorkout"
import { WorkoutScreen } from "@/screens/workout"

const WorkoutContainer = () => {
  const workout = useWorkout()

  return <WorkoutScreen {...workout} />
}

export default WorkoutContainer

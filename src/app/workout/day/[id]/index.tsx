import { useWorkoutDay } from "@/presentation/hooks/screens/workout"
import { WorkoutDayScreen } from "@/presentation/screens/workout/workout-day"

export default function WorkoutDayContainer() {
  const workoutDay = useWorkoutDay()
  return <WorkoutDayScreen {...workoutDay} />
}

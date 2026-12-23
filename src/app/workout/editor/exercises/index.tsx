import { useExercisePicker } from "@/presentation/hooks/screens/workout"
import { ExercisePickerScreen } from "@/presentation/screens/workout/exercise-picker"

export default function ExercisePickerContainer() {
  const exercisePicker = useExercisePicker()
  return <ExercisePickerScreen {...exercisePicker} />
}

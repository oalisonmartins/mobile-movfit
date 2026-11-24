import useExercisePicker from "@/hooks/screens/use-exercise-picker"
import { ExercisePickerScreen } from "@/screens/exercise-picker"

const ExercisePickerContainer = () => {
  const exercisePicker = useExercisePicker()

  return <ExercisePickerScreen {...exercisePicker} />
}

export default ExercisePickerContainer

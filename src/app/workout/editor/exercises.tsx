import useExercisePicker from "@/hooks/useExercisePicker"
import { ExercisePickerScreen } from "@/screens/exercise-picker"

const ExercisePickerContainer = () => {
  const exercisePicker = useExercisePicker()

  return <ExercisePickerScreen {...exercisePicker} />
}

export default ExercisePickerContainer

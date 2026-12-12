import useExercisePicker from "@/presentation/hooks/screens/use-exercise-picker"
import { ExercisePickerScreen } from "@/presentation/screens/exercise-picker"

const ExercisePickerContainer = () => {
  const exercisePicker = useExercisePicker()

  return <ExercisePickerScreen {...exercisePicker} />
}

export default ExercisePickerContainer

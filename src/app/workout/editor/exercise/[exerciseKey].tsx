import usePlanExercise from "@/presentation/hooks/screens/use-plan-exercise"
import { PlanExerciseScreen } from "@/presentation/screens/plan-exercise"

const PlanExerciseContainer = () => {
  const planExercise = usePlanExercise()

  return <PlanExerciseScreen {...planExercise} />
}

export default PlanExerciseContainer

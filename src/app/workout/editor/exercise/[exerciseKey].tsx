import usePlanExercise from "@/hooks/usePlanExercise"
import { PlanExerciseScreen } from "@/screens/plan-exercise"

const PlanExerciseContainer = () => {
  const planExercise = usePlanExercise()

  return <PlanExerciseScreen {...planExercise} />
}

export default PlanExerciseContainer

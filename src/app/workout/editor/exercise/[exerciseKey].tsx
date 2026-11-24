import usePlanExercise from "@/hooks/screens/use-plan-exercise"
import { PlanExerciseScreen } from "@/screens/plan-exercise"

const PlanExerciseContainer = () => {
  const planExercise = usePlanExercise()

  return <PlanExerciseScreen {...planExercise} />
}

export default PlanExerciseContainer

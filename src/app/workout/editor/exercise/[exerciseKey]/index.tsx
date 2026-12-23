import { usePlanExercise } from "@/presentation/hooks/screens/workout"
import { PlanExerciseScreen } from "@/presentation/screens/workout/plan-exercise"

export default function PlanExerciseContainer() {
  const planExercise = usePlanExercise()
  return <PlanExerciseScreen {...planExercise} />
}

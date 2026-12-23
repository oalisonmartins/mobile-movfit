import { useWorkoutPlanEditor } from "@/presentation/hooks/screens/workout"
import { WorkoutPlanEditorScreen } from "@/presentation/screens/workout/workout-plan-editor"

export default function WorkoutPlanEditorContainer() {
  const workoutPlanEditor = useWorkoutPlanEditor()
  return <WorkoutPlanEditorScreen {...workoutPlanEditor} />
}

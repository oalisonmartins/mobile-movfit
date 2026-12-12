import useWorkoutPlanEditor from "@/presentation/hooks/screens/use-workout-plan-editor"
import { WorkoutPlanEditorScreen } from "@/presentation/screens/workout-plan-editor"

const WorkoutPlanEditorContainer = () => {
  const workoutPlanEditor = useWorkoutPlanEditor()

  return <WorkoutPlanEditorScreen {...workoutPlanEditor} />
}

export default WorkoutPlanEditorContainer

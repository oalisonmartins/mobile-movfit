import useWorkoutPlanEditor from "@/hooks/useWorkoutPlanEditor"
import { WorkoutPlanEditorScreen } from "@/screens/workout-plan-editor"

const WorkoutPlanEditorContainer = () => {
  const workoutPlanEditor = useWorkoutPlanEditor()

  return <WorkoutPlanEditorScreen {...workoutPlanEditor} />
}

export default WorkoutPlanEditorContainer

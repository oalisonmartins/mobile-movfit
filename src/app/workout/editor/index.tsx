import useWorkoutPlanEditor from "@/hooks/screens/use-workout-plan-editor"
import { WorkoutPlanEditorScreen } from "@/screens/workout-plan-editor"

const WorkoutPlanEditorContainer = () => {
  const workoutPlanEditor = useWorkoutPlanEditor()

  return <WorkoutPlanEditorScreen {...workoutPlanEditor} />
}

export default WorkoutPlanEditorContainer

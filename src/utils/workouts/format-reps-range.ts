import { WorkoutExercise } from "@/types/workout"

export const formatRepsRange = ({ minReps, maxReps }: Pick<WorkoutExercise, "minReps" | "maxReps">) =>
  minReps === maxReps ? String(minReps) : `${minReps}–${maxReps}`

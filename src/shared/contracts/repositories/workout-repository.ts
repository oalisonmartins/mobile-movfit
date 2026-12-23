import type {
  GetWorkoutPlanStreakInput,
  UpdateWorkoutPlanRequest,
  UpdateWorkoutPreferenceInput,
} from "@/shared/contracts/inputs/workout"
import type {
  WorkoutDay,
  WorkoutPlan,
  WorkoutPlanStreak,
  WorkoutPreference,
} from "@/shared/types/workout"
import type { WorkoutPlanInput } from "@/shared/types/workout-plan-input"

export interface WorkoutRepository {
  activateWorkoutPlan(workoutPlanId: string): Promise<void>
  createWorkoutPlan(input: WorkoutPlanInput): Promise<WorkoutPlan>
  getActiveWorkoutPlan(): Promise<WorkoutPlan | null>
  getWorkoutPlanDays(workoutPlanId: string): Promise<WorkoutDay[]>
  getWorkoutPlan(workoutPlanId: string): Promise<WorkoutPlan>
  getWorkoutPlanStreak(
    input: GetWorkoutPlanStreakInput,
  ): Promise<WorkoutPlanStreak>
  getWorkoutPlans(): Promise<WorkoutPlan[]>
  getWorkoutPreference(): Promise<WorkoutPreference>
  updateWorkoutPlan(input: UpdateWorkoutPlanRequest): Promise<WorkoutPlan>
  updateWorkoutPreference(
    input: UpdateWorkoutPreferenceInput,
  ): Promise<WorkoutPreference>
}

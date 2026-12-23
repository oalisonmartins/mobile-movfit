import { UnitSystem } from "@/shared/enums/profile"
import { WorkoutSetType } from "@/shared/types/set-type"
import { WorkoutDay } from "@/shared/types/workout"

export type CreateSessionFromDayInput = {
  workoutPlanId: string
  workoutDay: WorkoutDay
  workoutSetTypes: WorkoutSetType[]
  unitSystem: UnitSystem
}

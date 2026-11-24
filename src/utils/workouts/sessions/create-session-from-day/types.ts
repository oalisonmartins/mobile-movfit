import { UnitSystem } from "@/enums/profile"
import { WorkoutSetType } from "@/types/set-type"
import { WorkoutDay } from "@/types/workout"

export type CreateSessionFromDayInput = {
  workoutPlanId: string
  workoutDay: WorkoutDay
  workoutSetTypes: WorkoutSetType[]
  unitSystem: UnitSystem
}

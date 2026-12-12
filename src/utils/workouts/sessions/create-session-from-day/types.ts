import { UnitSystem } from "@/domain/enums/profile"
import { WorkoutSetType } from "@/domain/types/set-type"
import { WorkoutDay } from "@/domain/types/workout"

export type CreateSessionFromDayInput = {
  workoutPlanId: string
  workoutDay: WorkoutDay
  workoutSetTypes: WorkoutSetType[]
  unitSystem: UnitSystem
}

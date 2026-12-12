import { UnitSystem } from "@/domain/enums/profile"
import { SetTypeOption } from "@/domain/types/set-type"
import { WorkoutSession } from "@/domain/types/workout-session"

export type DetectSessionRecordsInput = {
  session: WorkoutSession
  sessions: WorkoutSession[]
  setTypeOptions: SetTypeOption[]
  unitSystem: UnitSystem
}

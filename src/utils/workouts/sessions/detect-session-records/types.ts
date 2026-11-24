import { UnitSystem } from "@/enums/profile"
import { SetTypeOption } from "@/types/set-type"
import { WorkoutSession } from "@/types/workout-session"

export type DetectSessionRecordsInput = {
  session: WorkoutSession
  sessions: WorkoutSession[]
  setTypeOptions: SetTypeOption[]
  unitSystem: UnitSystem
}

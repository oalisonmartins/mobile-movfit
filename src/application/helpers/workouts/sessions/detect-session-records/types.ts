import { UnitSystem } from "@/shared/enums/profile"
import { SetTypeOption } from "@/shared/types/set-type"
import { WorkoutSession } from "@/shared/types/workout-session"

export type DetectSessionRecordsInput = {
  session: WorkoutSession
  sessions: WorkoutSession[]
  setTypeOptions: SetTypeOption[]
  unitSystem: UnitSystem
}

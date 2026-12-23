import type { UnitSystem } from "@/shared/enums/profile"
import type { WorkoutSession } from "@/shared/types/workout-session"

export interface WorkoutSessionWithUnitSystem {
  session: WorkoutSession
  unitSystem: UnitSystem
}
export interface WorkoutSessionRepository {
  getSessions(): Promise<WorkoutSession[]>
  sendSession(input: WorkoutSessionWithUnitSystem): Promise<void>
}

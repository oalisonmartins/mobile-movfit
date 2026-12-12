import type { ReproductiveStatus } from "@/domain/enums/health"
import type { UnitSystem } from "@/domain/enums/profile"

export interface HealthProfile {
  unitSystem: UnitSystem
  reproductiveStatus: ReproductiveStatus
  pregnancyDueDate: string | null
  hasDiabetes: boolean
  hasKidneyDisease: boolean
  fluidRestriction: number | null
  consentedAt: string
}

export interface UpsertHealthProfileInput {
  hasConsented: true
  reproductiveStatus: ReproductiveStatus
  pregnancyDueDate: string | null
  hasDiabetes: boolean
  hasKidneyDisease: boolean
  fluidRestriction: number | null
}

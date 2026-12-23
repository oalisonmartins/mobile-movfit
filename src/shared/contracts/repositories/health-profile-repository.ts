import type {
  HealthProfile,
  UpsertHealthProfileInput,
} from "@/shared/types/health-profile"

export interface HealthProfileRepository {
  deleteHealthProfile(): Promise<void>
  getHealthProfile(): Promise<HealthProfile | null>
  upsertHealthProfile(input: UpsertHealthProfileInput): Promise<HealthProfile>
}

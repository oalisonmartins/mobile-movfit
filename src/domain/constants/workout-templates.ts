import type { ExperienceLevel } from "@/shared/enums/workout"

export const MAX_SUGGESTED_SESSION_MINUTES = 60

export const DEFAULT_REPS_RANGE_BY_EXPERIENCE: Record<
  ExperienceLevel,
  { minReps: number; maxReps: number }
> = {
  BEGINNER: { minReps: 10, maxReps: 15 },
  INTERMEDIATE: { minReps: 8, maxReps: 12 },
  ADVANCED: { minReps: 6, maxReps: 10 },
}

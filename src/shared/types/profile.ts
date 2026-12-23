import {
  ActivityLevel,
  BiologicalSex,
  Goal,
  SweatLevel,
  UnitSystem,
  WeightChangePace,
} from "@/shared/enums/profile"

export interface Profile {
  id: string
  goal: Goal
  activityLevel: ActivityLevel
  biologicalSex: BiologicalSex
  birthDate: string
  currentWeight: number
  height: number
  targetWeight: number | null
  unitSystem: UnitSystem
  timezone: string
  language: string
  locale: string
  bodyFatPercentage?: number | null
  sweatLevel?: SweatLevel | null
  weightChangePace?: WeightChangePace | null
  targetDate?: string | null
  locationUpdatedAt?: string | null
}

export interface PrecisionProfileInput {
  bodyFatPercentage?: number | null
  sweatLevel?: SweatLevel | null
  weightChangePace?: WeightChangePace | null
  targetDate?: string | null
}

export interface CreateProfileInput {
  goal: Goal
  activityLevel: ActivityLevel
  biologicalSex: BiologicalSex
  birthDate: string
  currentWeight: number
  height: number
  targetWeight?: number
  timezone: string
  language: string
  locale: string
  unitSystem: UnitSystem
}

export type UpdateProfileInput = Partial<CreateProfileInput> &
  PrecisionProfileInput

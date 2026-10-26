import { ActivityLevel, BiologicalSex, Goal, UnitSystem } from "@/enums/profile"

export interface Profile {
  id: string
  goal: Goal
  activityLevel: ActivityLevel
  biologicalSex: BiologicalSex
  birthDate: string
  currentWeightInKg: number
  heightInCm: number
  targetWeightInKg: number | null
  unitSystem: UnitSystem
  timezone: string
  language: string
  locale: string
}

export interface CreateProfileInput {
  goal: Goal
  activityLevel: ActivityLevel
  biologicalSex: BiologicalSex
  birthDate: string
  currentWeightInKg: number
  heightInCm: number
  targetWeightInKg?: number
  timezone: string
  language: string
  locale: string
  unitSystem: UnitSystem
}

export type UpdateProfileInput = Partial<CreateProfileInput>

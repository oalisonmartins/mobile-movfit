import type { BodyMeasurementSite } from "@/shared/enums/body-measurement"
import type { UnitSystem } from "@/shared/enums/profile"
import type { EmphasizedMuscle } from "@/shared/enums/workout"

export interface BodyMeasurement {
  id: string
  site: BodyMeasurementSite
  value: number
}

export interface BodyMeasurementLog {
  id: string
  userId: string
  date: string
  unitSystem: UnitSystem
  totalMeasurements: number
  measurements: BodyMeasurement[]
}

export interface CreateBodyMeasurementLogInput {
  date?: string
  measurements?: {
    site: BodyMeasurementSite
    value: number
  }[]
}

export interface SuggestedMuscles {
  suggestedMuscles: EmphasizedMuscle[]
  availableSites: BodyMeasurementSite[]
}

export interface BodyMeasurementSiteEvolution {
  site: BodyMeasurementSite
  totalMeasurements: number
  summary: {
    initialValue: number
    currentValue: number
    difference: number
    differenceInPercentage: number
  } | null
  history: {
    id: string
    date: string
    value: number
  }[]
}

export interface BodyMeasurementsEvolution {
  unitSystem: UnitSystem
  totalSites: number
  sites: BodyMeasurementSiteEvolution[]
}

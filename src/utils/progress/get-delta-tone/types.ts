import { BodyMeasurementSite } from "@/domain/enums/body-measurement"
import { Goal } from "@/domain/enums/profile"

export type DeltaTone = "success" | "neutral"

export type GetDeltaToneInput =
  | { goal?: Goal; difference: number; kind: "weight" }
  | {
      goal?: Goal
      difference: number
      kind: "measurement"
      site: BodyMeasurementSite
    }

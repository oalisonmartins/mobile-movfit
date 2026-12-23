import z from "zod"
import {
  BODY_MEASUREMENT_SITES,
  BodyMeasurementSite,
} from "@/application/adapters/body-measurement"
import { UnitSystem } from "@/application/adapters/profile"
import { describeRange } from "@/presentation/helpers/describe-range"
import { bodyMeasurementTextSchema } from "../body-measurement-text"

export function bodyMeasurementsSchema(unitSystem: UnitSystem) {
  return z
    .partialRecord(
      z.enum(BODY_MEASUREMENT_SITES),
      z.string().refine(
        value => {
          return (
            !value.trim() ||
            bodyMeasurementTextSchema(unitSystem).safeParse(value).success
          )
        },
        `Medida ${describeRange(unitSystem, "measure")}`,
      ),
    )
    .optional()
}

export type DraftBodyMeasurementsSchema = Partial<
  Record<BodyMeasurementSite, string>
>

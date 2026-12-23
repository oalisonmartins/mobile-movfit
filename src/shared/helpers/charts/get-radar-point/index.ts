import {
  FULL_TURN_IN_DEGREES,
  START_ANGLE_IN_DEGREES,
} from "@/shared/constants/charts/layout"
import { GetRadarPointInput } from "./types"

export function getRadarPoint({
  index,
  count,
  radius,
  center,
}: GetRadarPointInput) {
  "worklet"

  const angle =
    ((START_ANGLE_IN_DEGREES + (index * FULL_TURN_IN_DEGREES) / count) *
      Math.PI) /
    180

  return {
    x: center.x + radius * Math.cos(angle),
    y: center.y + radius * Math.sin(angle),
  }
}

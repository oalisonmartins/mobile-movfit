interface GetRadarPointInput {
  index: number
  count: number
  radius: number
  center: { x: number; y: number }
}

const START_ANGLE_IN_DEGREES = -90
const FULL_TURN_IN_DEGREES = 360

export const getRadarPoint = ({
  index,
  count,
  radius,
  center,
}: GetRadarPointInput) => {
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

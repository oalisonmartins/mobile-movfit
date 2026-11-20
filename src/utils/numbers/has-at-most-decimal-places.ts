const FLOATING_POINT_TOLERANCE = 1e-6

export const hasAtMostDecimalPlaces = (
  value: number,
  decimalPlaces: number,
) => {
  const factor = 10 ** decimalPlaces

  return (
    Math.abs(value * factor - Math.round(value * factor)) <
    FLOATING_POINT_TOLERANCE
  )
}

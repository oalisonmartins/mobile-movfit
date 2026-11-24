export const buildTicks = (minimum: number, maximum: number, step: number) => {
  const ticks: number[] = []
  const precision = 1e-9 * step

  for (let tick = minimum; tick <= maximum + precision; tick += step) {
    ticks.push(Number(tick.toFixed(10)))
  }

  return ticks
}

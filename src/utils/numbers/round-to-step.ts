export const roundToStep = (value: number, step: number) => {
  return Math.max(step, Math.round(value / step) * step)
}

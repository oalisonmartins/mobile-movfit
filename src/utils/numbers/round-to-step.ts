export const roundToStep = (value: number, step: number) =>
  Math.max(step, Math.round(value / step) * step)

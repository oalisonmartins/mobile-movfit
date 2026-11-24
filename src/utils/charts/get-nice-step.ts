export const getNiceStep = (roughStep: number) => {
  if (roughStep <= 0 || !Number.isFinite(roughStep)) {
    return 1
  }

  const magnitude = 10 ** Math.floor(Math.log10(roughStep))
  const normalizedStep = roughStep / magnitude

  if (normalizedStep < 1.5) {
    return magnitude
  }

  if (normalizedStep < 2.5) {
    return 2 * magnitude
  }

  if (normalizedStep < 4) {
    return 3 * magnitude
  }

  if (normalizedStep < 7) {
    return 5 * magnitude
  }

  return 10 * magnitude
}

export const pickPositive = (value: number | null, fallback: number) => {
  if (value !== null && value > 0) {
    return value
  }

  return fallback
}

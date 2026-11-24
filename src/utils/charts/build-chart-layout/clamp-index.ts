export const clampIndex = (index: number, count: number): number => {
  return Math.min(Math.max(index, 0), count - 1)
}

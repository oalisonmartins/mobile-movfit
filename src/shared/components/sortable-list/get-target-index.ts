interface GetTargetIndexInput {
  heights: number[]
  activeIndex: number
  translation: number
}

export function getTargetIndex({
  heights,
  activeIndex,
  translation,
}: GetTargetIndexInput) {
  "worklet"

  const activeTop = heights.slice(0, activeIndex).reduce((total, height) => {
    return total + height
  }, 0)
  const activeCenter = activeTop + translation + (heights[activeIndex] ?? 0) / 2

  let accumulated = 0

  for (let index = 0; index < heights.length; index++) {
    accumulated += heights[index] ?? 0

    if (activeCenter < accumulated) {
      return index
    }
  }

  return Math.max(heights.length - 1, 0)
}

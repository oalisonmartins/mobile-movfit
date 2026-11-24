import { RANDOM_SEGMENT_LENGTH } from "@/constants/random-segment-length"

export const createLocalId = (prefix: string) => {
  const randomSegment = Math.random()
    .toString(36)
    .slice(2, 2 + RANDOM_SEGMENT_LENGTH)

  return `${prefix}-${Date.now().toString(36)}-${randomSegment}`
}

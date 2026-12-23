import { clamp } from "./clamp"

export function clampProgress(value: number) {
  if (!Number.isFinite(value)) {
    return 0
  }

  return clamp(value, 0, 1)
}

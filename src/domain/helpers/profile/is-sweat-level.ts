import { SWEAT_LEVELS, SweatLevel } from "@/shared/enums/profile"

export function isSweatLevel(value: string | null): value is SweatLevel {
  return SWEAT_LEVELS.some(level => {
    return level === value
  })
}

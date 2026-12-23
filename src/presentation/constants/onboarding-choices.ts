import type { Goal } from "@/application/adapters/profile"
import type { ToneName } from "@/shared/theme"
import type { IconName } from "@/shared/types/icon"

interface GoalChoice {
  goal: Goal
  icon: IconName
  tone: ToneName
}

export const GOAL_CHOICES: GoalChoice[] = [
  { goal: "LOSE_FAT", icon: "flame", tone: "warning" },
  { goal: "GAIN_MUSCLE", icon: "dumbbell", tone: "brand" },
  { goal: "RECOMPOSITION", icon: "sparkle", tone: "pink" },
  { goal: "MAINTENANCE", icon: "target", tone: "info" },
]

import type { ToneName } from "@/constants/theme"
import type { Goal } from "@/domain/enums/profile"
import type { IconName } from "@/presentation/components/shared/icon"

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

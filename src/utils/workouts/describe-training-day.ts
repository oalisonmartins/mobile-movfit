import { WEEK_DAY_LABELS } from "@/constants/labels"
import type { WeekSplitDay } from "@/types/training-volume"
import { describeMuscles } from "./describe-muscles"

export const describeTrainingDay = (day: WeekSplitDay) =>
  [
    WEEK_DAY_LABELS[day.weekDay],
    `${day.totalSets} ${day.totalSets === 1 ? "série" : "séries"}`,
    day.focus.length > 0 ? `foco em ${describeMuscles(day.focus)}` : null,
  ]
    .filter(part => part !== null)
    .join(", ")
